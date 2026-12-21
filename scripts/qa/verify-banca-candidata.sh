#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
old=$(realpath "${1:?checkout da banca}")
new=$(realpath "${2:?checkout da candidata}")
test "$(git -C "$old" rev-parse HEAD)" = c7e6c51b68d4f04781bf9daacb213ce1a9392f0e
test "$(git -C "$new" rev-parse HEAD)" = af8de3c17addca8b39aa1cf212c22fcfe1b2825b
for checkout in "$old" "$new"; do
  test -f "$checkout/target/courttime-0.0.1-SNAPSHOT.jar"
done

umask 077
tmp=$(mktemp -d "${RUNNER_TEMP:-/workspace}/ct-compat.XXXXXX")
container=
app=
cleanup() {
  if [[ -n "$app" ]]; then kill "$app" 2>/dev/null || true; wait "$app" 2>/dev/null || true; fi
  if [[ -n "$container" ]]; then docker rm -fv "$container" >/dev/null; fi
  rm -rf "$tmp"
}
trap cleanup EXIT
container=$(docker run --pull=never -d -p 127.0.0.1::5432 \
  --mount "type=bind,src=$tmp,dst=$tmp" \
  -e POSTGRES_USER=rehearsal -e POSTGRES_PASSWORD=synthetic-ci-only \
  -e POSTGRES_DB=postgres postgres:16-alpine)
port=$(docker port "$container" 5432/tcp)
[[ "$port" =~ ^127\.0\.0\.1:([0-9]+)$ ]]
port=${BASH_REMATCH[1]}

pg() { docker exec "$container" "$@" ; }
for ((i=0;i<30;i++)); do
  if pg pg_isready -h 127.0.0.1 -U rehearsal -d postgres -q; then break; fi
  sleep 1
done
pg pg_isready -h 127.0.0.1 -U rehearsal -d postgres -q

start_app() {
  local jar=$1 db=$2 mode=$3
  test "$(pg psql -U rehearsal -XAt -d "$db" -c 'select current_database()')" = "$db"
  (
    cd "$tmp"
    exec env -i PATH="$PATH" java -jar "$jar" \
      --spring.datasource.url="jdbc:postgresql://127.0.0.1:$port/$db" \
      --spring.datasource.username=rehearsal --spring.datasource.password=synthetic-ci-only \
      --spring.jpa.hibernate.ddl-auto="$mode" --spring.sql.init.mode=never \
      --COURTTIME_BOOTSTRAP_ADMIN_ENABLED=false --courttime.documentos.storage=local \
      --server.address=127.0.0.1 --server.port=0
  ) >"$tmp/app.log" 2>&1 &
  app=$!
  local http_port
  for ((i=0;i<60;i++)); do
    if ! kill -0 "$app" 2>/dev/null; then tail -60 "$tmp/app.log"; return 1; fi
    http_port=$(sed -nE 's/.*Tomcat started on port ([0-9]+).*/\1/p' "$tmp/app.log" | tail -1)
    if [[ -n "$http_port" ]] && grep -Fq 'Started CourtTimeApplication' "$tmp/app.log" &&
      curl -fsS --max-time 2 "http://127.0.0.1:$http_port/login" >/dev/null; then return; fi
    sleep 1
  done
  tail -60 "$tmp/app.log"
  return 1
}

pg createdb -U rehearsal courttime_demo
start_app "$old/target/courttime-0.0.1-SNAPSHOT.jar" courttime_demo create
kill "$app"
wait "$app" || true
app=

# Reuse the #124 fixture, dump and assertions. PostgreSQL clients run inside
# the exact container created above, with a private bind mount for the dump.
mkdir "$tmp/bin"
for cmd in createdb dropdb psql pg_dump pg_restore; do
  cat >"$tmp/bin/$cmd" <<'CLIENT'
#!/usr/bin/env bash
exec docker exec "$CT_CONTAINER" "${0##*/}" -U rehearsal "$@"
CLIENT
  chmod +x "$tmp/bin/$cmd"
done
cp "$root/scripts/qa/verify-courttime-schema-restore.sh" "$tmp/verify.sh"
# The outer trap owns cleanup, keeping the destination alive for validation.
sed -i '/^trap cleanup EXIT$/d' "$tmp/verify.sh"
cd "$root"
CT_CONTAINER="$container" RUNNER_TEMP="$tmp" PATH="$tmp/bin:$PATH" bash "$tmp/verify.sh"
pg psql -U rehearsal -X -v ON_ERROR_STOP=1 -d postgres \
  -c 'ALTER DATABASE courttime_restore_demo SET default_transaction_read_only = on'
start_app "$new/target/courttime-0.0.1-SNAPSHOT.jar" courttime_restore_demo validate
echo 'OK: candidata iniciou com ddl-auto=validate no destino restaurado e respondeu em /login.'
