# Marea on Tencent CloudBase Run (云托管): one container with the web page, the backend API and the
# skill service. The backend serves the page itself, so the browser talks to a single origin.
# Deploy: tcb cloudrun deploy -e <envId> -s marea --source . --port 80   (see deploy/cloudbase/README.md)
FROM node:22-slim AS node

FROM python:3.12-slim
COPY --from=node /usr/local/bin/node /usr/local/bin/node
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_DISABLE_PIP_VERSION_CHECK=1
COPY backend/requirements.txt backend/requirements.txt
# Tencent's PyPI mirror is closest to the CloudBase build machines; PyPI itself is the fallback.
RUN pip install --no-cache-dir -i https://mirrors.cloud.tencent.com/pypi/simple -r backend/requirements.txt \
 || pip install --no-cache-dir -r backend/requirements.txt
COPY backend/app backend/app
COPY backend/data/kb_index.json backend/data/kb_index.json
COPY knowledge knowledge
COPY skill skill
COPY frontend frontend
COPY deploy/cloudbase deploy/cloudbase
# The skill service runs inside the same container on 127.0.0.1:8100; the backend calls it there.
ENV AGENT_MODE=http AGENT_URL=http://127.0.0.1:8100/agent DB_BACKEND=sqlite
EXPOSE 80
CMD ["sh", "/app/deploy/cloudbase/start.sh"]
