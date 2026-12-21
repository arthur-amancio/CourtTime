#!/usr/bin/env bash
set -euo pipefail

for tool in createdb dropdb psql pg_dump pg_restore; do
  command -v "$tool" >/dev/null || { echo "Ferramenta ausente: $tool" >&2; exit 2; }
done

SRC=courttime_backup_demo
DST=courttime_restore_demo
DUMP_FILE="${RUNNER_TEMP:-${TMPDIR:-/tmp}}/courttime-backup-restore.dump"
cleanup() {
  dropdb --if-exists --maintenance-db=postgres "$DST" >/dev/null 2>&1 || true
  dropdb --if-exists --maintenance-db=postgres "$SRC" >/dev/null 2>&1 || true
  rm -f "$DUMP_FILE"
}
trap cleanup EXIT

createdb "$SRC"
createdb "$DST"
test "$(psql -X -d "$SRC" -Atc 'select current_database()')" = "$SRC"
test "$(psql -X -d "$DST" -Atc 'select current_database()')" = "$DST"
psql -X -v ON_ERROR_STOP=1 -d "$SRC" -f scripts/qa/backup-restore-fixture.sql

pg_dump --format=custom --file="$DUMP_FILE" "$SRC"
test -s "$DUMP_FILE"
pg_restore --exit-on-error --no-owner --dbname="$DST" "$DUMP_FILE"
test "$(psql -X -d "$DST" -Atc "select count(*) from reservas where id=41001 and codigo='ENSAIO-REST-001' and titulo='Reserva fictícia de ensaio'")" = 1
test "$(psql -X -d "$DST" -Atc "select count(*) from participantes_reserva where reserva_id=41001 and nome in ('Participante Fictício Um','Participante Fictício Dois')")" = 2

echo "OK: origem=$SRC destino=$DST; reserva e 2 participantes fictícios restaurados."
