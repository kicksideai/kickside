#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# Builds and runs a disposable local KickSide instance (SQLite) from this
# checkout with the local kickside/mcp module, for the browser tests.
#   instance.sh start [port]   build, boot and wait until sign-in answers
#   instance.sh stop           stop the instance started by this script
set -eu
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
root=$(CDPATH= cd -- "$here/../../../.." && pwd)
inst="$here/../.wippy/e2e-instance"
port=${2:-18971}
email=${KICKSIDE_E2E_EMAIL:-admin@e2e.test}
password=${KICKSIDE_E2E_PASSWORD:-Passw0rd-e2e-1}

case "${1:-}" in
stop)
  [ -f "$inst/run.pid" ] && kill "$(cat "$inst/run.pid")" 2>/dev/null || true
  rm -f "$inst/run.pid"
  ;;
start)
  [ -f "$inst/run.pid" ] && kill "$(cat "$inst/run.pid")" 2>/dev/null || true
  rm -rf "$inst"
  mkdir -p "$inst"
  if curl -s -o /dev/null "http://localhost:$port/"; then echo "port $port is in use" >&2; exit 1; fi
  for f in wippy.yaml .wippy.yaml wippy.lock; do cp "$root/app/$f" "$inst/$f"; done
  cp -r "$root/app/src" "$inst/src"
  for d in static templates facade-src frontend scripts; do ln -s "$root/app/$d" "$inst/$d"; done
  mkdir -p "$inst/src/e2e"
  cat > "$inst/src/e2e/_index.yaml" <<'YAML'
version: "1.0"
namespace: app.e2e
entries:
  - name: kickside_mcp
    kind: ns.dependency
    meta: {}
    component: kickside/mcp
    version: "*"
    parameters:
      - name: kickside.mcp:target_db
        value: app:db
      - name: kickside.mcp:api_router
        value: app:api
      - name: kickside.mcp:public_router
        value: app:api.public
      - name: kickside.mcp:ui_server
        value: app:gateway
      - name: kickside.mcp:credential_eligibility
        value: kickside.users.binding:credential_eligibility
      - name: kickside.mcp.security:user_security_scope
        value: kickside.security.groups:members
YAML
  # The app resolves its modules from sibling directories; the instance lives
  # elsewhere, so the replacement paths become absolute.
  # Components outside this repository come from the sibling checkouts of the
  # repository that owns this worktree.
  common=$(git -C "$root" rev-parse --path-format=absolute --git-common-dir)
  siblings=${KICKSIDE_SIBLINGS:-$(dirname "$(dirname "$common")")}
  python3 - "$inst/.wippy.yaml" "$root/app" "$root/platform/mcp" "$siblings" <<'PY'
import os, re, sys
path, app, mcp, siblings = sys.argv[1:]
text = open(path).read()
def absolute(m):
    target = os.path.normpath(os.path.join(app, m.group(2)))
    if not os.path.isdir(target):
        target = os.path.join(siblings, *target.split(os.sep)[-2:])
    return m.group(1) + target
text = re.sub(r"(\n    kickside/[\w-]+: )(\.\./[^\n]+)", absolute, text)
text = text.replace("    kickside/jobs:", "    kickside/mcp: " + mcp + "\n    kickside/jobs:", 1)
open(path, "w").write(text)
PY
  (cd "$inst" && wippy update >update.log 2>&1)
  (cd "$inst" && exec nohup wippy run -c --profile quickstart \
    --set vars.local_port="$port" --set vars.local_public_api_url="http://localhost:$port" \
    --set vars.quickstart_admin_email="$email" --set vars.quickstart_admin_password="$password" \
    >run.log 2>&1) &
  echo $! >"$inst/run.pid"
  for _ in $(seq 1 240); do
    if curl -fsS -X POST "http://localhost:$port/api/public/user/token" -H 'Content-Type: application/json' \
      -d "{\"email\":\"$email\",\"password\":\"$password\"}" -o /dev/null 2>/dev/null \
      && [ "$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$port/api/public/mcp/oauth/authorize")" = 400 ]; then
      echo "instance ready on port $port"; exit 0
    fi
    sleep 2
  done
  echo "instance did not become ready; see $inst/run.log" >&2
  exit 1
  ;;
*) echo "usage: instance.sh start [port] | stop" >&2; exit 2 ;;
esac
