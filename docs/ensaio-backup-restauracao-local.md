# Ensaio local de backup e restauração

Roteiro reproduzível para PostgreSQL **local e descartável**, sem conexão com
Neon, Render ou qualquer banco existente. Os dois clusters e seus diretórios
são criados exclusivamente para o ensaio. Use uma máquina com PostgreSQL 16+
(`initdb`, `pg_ctl`, `createdb`, `psql`, `pg_dump`, `pg_restore`) e OpenSSL. Não reutilize um
diretório de dados nem um dump anterior.

## Execução

Salve o bloco abaixo como `run-backup-restore.sh` fora do repositório, revise-o
e execute com Bash como usuário sem privilégios administrativos. O script usa
sockets Unix em um diretório temporário privado, sem escutar rede TCP. Os
clusters não ficam na máquina após a execução normal.

```bash
#!/usr/bin/env bash
set -euo pipefail
for tool in initdb pg_ctl createdb psql pg_dump pg_restore openssl; do
  command -v "$tool" >/dev/null || { echo "Ferramenta ausente: $tool" >&2; exit 2; }
done

RUN_DIR="$(mktemp -d "${TMPDIR:-/tmp}/courttime-restore.XXXXXX")"
chmod 700 "$RUN_DIR"
PGPORT=55439
PGUSER=courttime_rehearsal
PGPASSWORD="$(openssl rand -hex 24)"
unset PGSERVICE PGSERVICEFILE PGHOSTADDR PGDATABASE PGOPTIONS
export PGPORT PGUSER PGPASSWORD PGHOST="$RUN_DIR"
SRC=courttime_backup_demo
DST=courttime_restore_demo
cleanup() {
  pg_ctl -D "$RUN_DIR/src" -m immediate stop >/dev/null 2>&1 || true
  pg_ctl -D "$RUN_DIR/dst" -m immediate stop >/dev/null 2>&1 || true
  rm -rf "$RUN_DIR"
}
trap cleanup EXIT

initdb -D "$RUN_DIR/src" -U "$PGUSER" --pwfile=<(printf '%s\n' "$PGPASSWORD") --auth=scram-sha-256 --encoding=UTF8
initdb -D "$RUN_DIR/dst" -U "$PGUSER" --pwfile=<(printf '%s\n' "$PGPASSWORD") --auth=scram-sha-256 --encoding=UTF8
pg_ctl -D "$RUN_DIR/src" -l "$RUN_DIR/src.log" -o "-c listen_addresses='' -k '$RUN_DIR' -p $PGPORT" start
createdb --host="$PGHOST" --port="$PGPORT" --username="$PGUSER" "$SRC"
psql -X -v ON_ERROR_STOP=1 -d "$SRC" <<'SQL'
CREATE TABLE reservas (id bigint PRIMARY KEY, codigo text NOT NULL UNIQUE, titulo text NOT NULL);
CREATE TABLE participantes_reserva (id bigint PRIMARY KEY, reserva_id bigint NOT NULL REFERENCES reservas(id), nome text NOT NULL);
INSERT INTO reservas VALUES (41001, 'ENSAIO-REST-001', 'Reserva fictícia de ensaio');
INSERT INTO participantes_reserva VALUES
  (51001, 41001, 'Participante Fictício Um'),
  (51002, 41001, 'Participante Fictício Dois');
SQL

test "$(psql -X -d "$SRC" -Atc 'select current_database()')" = "$SRC"
pg_dump --format=custom --file="$RUN_DIR/backup.dump" "$SRC"
test -s "$RUN_DIR/backup.dump"
pg_ctl -D "$RUN_DIR/src" -m fast stop

pg_ctl -D "$RUN_DIR/dst" -l "$RUN_DIR/dst.log" -o "-c listen_addresses='' -k '$RUN_DIR' -p $PGPORT" start
createdb --host="$PGHOST" --port="$PGPORT" --username="$PGUSER" "$DST"
test "$(psql -X -d "$DST" -Atc 'select current_database()')" = "$DST"
pg_restore --exit-on-error --no-owner --dbname="$DST" "$RUN_DIR/backup.dump"
test "$(psql -X -d "$DST" -Atc "select count(*) from reservas where id=41001 and codigo='ENSAIO-REST-001' and titulo='Reserva fictícia de ensaio'")" = 1
test "$(psql -X -d "$DST" -Atc "select count(*) from participantes_reserva where reserva_id=41001 and nome in ('Participante Fictício Um','Participante Fictício Dois')")" = 2
echo "OK: origem=$SRC destino=$DST; reserva e 2 participantes fictícios restaurados."
```

## Critérios e limites

**Estado atual: roteiro não executado.** O ambiente de preparação não tinha os
utilitários PostgreSQL e não concluiu o download da imagem de teste.

- O ensaio só passa se o banco de origem e o de destino forem confirmados por
  `current_database()` antes da cópia/restauração, e os três `test` finais
  concluírem com código zero.
- O dump é criado do zero no diretório temporário desta execução. A fixture
  contém somente uma reserva e dois participantes sintéticos, não dados do app.
- Quando executado com sucesso, isso comprova `pg_dump`/`pg_restore` de um esquema mínimo, não a restauração
  integral do schema CourtTime. Para um ensaio integral, gere o schema vazio
  pela aplicação local com `ddl-auto=create` e dados inteiramente sintéticos,
  então faça backup/restore sem sobrescrever os guardas de identificação.
- Não foram testados documentos/PDFs: o storage de objetos e o conteúdo binário
  não são simulados neste roteiro. Backup do PostgreSQL não inclui arquivos
  armazenados fora do banco.
- Não aponta para Neon/Render nem aceita URLs JDBC; não configure variáveis
  `COURTTIME_DB_*` para este roteiro.