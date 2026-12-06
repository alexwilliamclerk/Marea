#!/bin/sh
# Redeploys Marea to Tencent CloudBase Run (云托管). Usage, from anywhere:
#   sh deploy/cloudbase/deploy.sh [envId]
# Copies only what the container needs (no config.env, .tools, backend/.venv, installers) into a
# temporary folder, uploads it and waits for the new version. The service's environment variables
# (TOKEN_SECRET and the others) are left as they are online: this script never sends any.
set -e
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
ENV_ID=${1:-excited-gerbil-d3g4e7y0pb330bd1e}
[ -x "$ROOT/.tools/node/bin/tcb" ] && PATH="$ROOT/.tools/node/bin:$PATH"
command -v tcb >/dev/null || { echo "tcb not found: npm i -g @cloudbase/cli, then tcb login"; exit 1; }
STAGE=$(mktemp -d "${TMPDIR:-/tmp}/marea-cloudrun.XXXXXX")
trap 'rm -rf "$STAGE"' EXIT
mkdir -p "$STAGE/backend/data" "$STAGE/deploy"
cp "$ROOT/Dockerfile" "$ROOT/.dockerignore" "$STAGE/"
cp -R "$ROOT/backend/app" "$STAGE/backend/app"
cp "$ROOT/backend/requirements.txt" "$STAGE/backend/"
cp "$ROOT/backend/data/kb_index.json" "$STAGE/backend/data/"
cp -R "$ROOT/knowledge" "$ROOT/skill" "$ROOT/frontend" "$STAGE/"
cp -R "$ROOT/deploy/cloudbase" "$STAGE/deploy/cloudbase"
find "$STAGE" \( -name '__pycache__' -o -name '.DS_Store' \) -prune -exec rm -rf {} +
echo "Uploading $(du -sh "$STAGE" | cut -f1) to CloudBase Run service 'marea' in $ENV_ID ..."
cd "$STAGE"
tcb cloudrun deploy -e "$ENV_ID" -s marea --source "$STAGE" --port 80 --open-access-types PUBLIC --min-num 1 --max-num 1 --wait --force
