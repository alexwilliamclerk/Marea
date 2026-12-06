#!/bin/sh
# CloudBase Run entry point. The skill service starts in the background on 127.0.0.1:8100 (inside
# this container only); then the backend, which also serves the web page, listens on the port
# CloudBase Run gives in $PORT (80 by default).
set -e
cd /app/skill
PORT=8100 SKILL_HOST=127.0.0.1 node server.js &
cd /app/backend
exec python -m uvicorn serve_app:app --app-dir /app/deploy/cloudbase \
  --host 0.0.0.0 --port "${PORT:-80}" --no-access-log --proxy-headers --forwarded-allow-ips '*'
