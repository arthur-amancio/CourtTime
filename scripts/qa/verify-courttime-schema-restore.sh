#!/usr/bin/env bash
set -euo pipefail

for tool in createdb dropdb psql pg_dump pg_restore sed; do
  command -v "$tool" >/dev/null || { echo "Ferramenta ausente: $tool" >&2; exit 2; }
done

SRC=courttime_demo
DST=courttime_restore_demo
RUN_DIR="${RUNNER_TEMP:-${TMPDIR:-/tmp}}/courttime-schema-restore"
DUMP_FILE="$RUN_DIR/courttime-schema.dump"
SEED_FILE="$RUN_DIR/popular-demo-ci.sql"
mkdir -p "$RUN_DIR"
chmod 700 "$RUN_DIR"
cleanup() {
  dropdb --if-exists --maintenance-db=postgres "$DST" >/dev/null 2>&1 || true
  dropdb --if-exists --maintenance-db=postgres "$SRC" >/dev/null 2>&1 || true
  rm -f "$DUMP_FILE" "$SEED_FILE"
}
trap cleanup EXIT

# The workflow creates this database first and initializes its schema via JPA.
test "$(psql -X -d "$SRC" -Atc 'select current_database()')" = "$SRC"
psql -X -v ON_ERROR_STOP=1 -d "$SRC" -c \
  "update quadras set nome='Quadra fictícia de ensaio', descricao='Amostra sintética CI; sem vínculo institucional real' where id=(select min(id) from quadras);"
test "$(psql -X -d "$SRC" -Atc "select count(*) from quadras where nome='Quadra fictícia de ensaio'")" = 1

# Reuse the repository's synthetic demo seed. The placeholder is replaced only
# in a private temporary copy because popular-demo.sql guards its demo password.
test "$(grep -Fc "SET LOCAL courttime.demo_password = 'TROQUE_A_SENHA_DEMO_AQUI';" scripts/popular-demo.sql)" = 1
test "$(grep -Fc "current_database() <> 'courttime_demo'" scripts/popular-demo.sql)" = 1
sed "s/SET LOCAL courttime.demo_password = 'TROQUE_A_SENHA_DEMO_AQUI';/SET LOCAL courttime.demo_password = 'senha-sintetica-ci-apenas';/" \
  scripts/popular-demo.sql > "$SEED_FILE"
psql -X -v ON_ERROR_STOP=1 -d "$SRC" -f "$SEED_FILE" >/dev/null

snapshot_query="WITH candidato AS (
  SELECT r.id, r.data_utilizacao
  FROM reservas r JOIN participantes_reserva p ON p.reserva_id = r.id
  WHERE r.finalidade LIKE '[DEMO]%' AND p.rm_ou_rg LIKE 'RM-DEMO-%'
  GROUP BY r.id, r.data_utilizacao
  HAVING count(*) = 10
  ORDER BY r.data_utilizacao, r.id
  LIMIT 1
)
SELECT r.id::text || '|' || r.data_utilizacao::text || '|' ||
       string_agg(p.nome_completo, ',' ORDER BY p.nome_completo)
FROM candidato c
JOIN reservas r ON r.id = c.id
JOIN participantes_reserva p ON p.reserva_id = r.id
WHERE p.rm_ou_rg LIKE 'RM-DEMO-%'
GROUP BY r.id, r.data_utilizacao"
source_snapshot="$(psql -X -d "$SRC" -Atc "$snapshot_query")"
test -n "$source_snapshot"
test "$(printf '%s\n' "$source_snapshot" | awk -F '|' '{print NF}')" = 3

test "$(psql -X -d "$SRC" -Atc 'select current_database()')" = "$SRC"
pg_dump --format=custom --file="$DUMP_FILE" "$SRC"
test -s "$DUMP_FILE"
createdb "$DST"
test "$(psql -X -d "$DST" -Atc 'select current_database()')" = "$DST"
pg_restore --exit-on-error --no-owner --dbname="$DST" "$DUMP_FILE"
destination_snapshot="$(psql -X -d "$DST" -Atc "$snapshot_query")"
test "$source_snapshot" = "$destination_snapshot"

participant_count="$(printf '%s\n' "$destination_snapshot" | awk -F '|' '{ n=split($3, names, ","); print n }')"
test "$participant_count" = 10
echo "OK: schema CourtTime gerado pela aplicação; origem=$SRC destino=$DST; reserva sintética restaurada com $participant_count participantes."
