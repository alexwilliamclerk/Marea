# Marea on Tencent CloudBase Run (云托管)

Public demo: **https://marea-360616-9-1461598159.sh.run.tcloudbase.com** (deployed 2026-12-05).

One container serves everything from one address, so the page never needs CORS or a second URL:

| Part | Where it runs in the container |
|---|---|
| Web page (`frontend/`) | static files mounted at `/` by `serve_app.py` |
| Backend API (`backend/app`) | uvicorn on `$PORT` (80): `/api/...`, `/health`, `/docs` |
| Skill service (`skill/`) | node on `127.0.0.1:8100`, only reachable inside the container |

`frontend/js/config.js` picks the backend by where the page is opened: on this computer
(localhost, 127.0.0.1, file) it is `http://127.0.0.1:8000`; anywhere else it is the same origin.

## Redeploy

```bash
sh deploy/cloudbase/deploy.sh                      # the environment excited-gerbil-d3g4e7y0pb330bd1e
sh deploy/cloudbase/deploy.sh <another-envId>
```

Needs the `tcb` CLI (in `.tools/node/bin` after `npm i -g @cloudbase/cli` with the project's Node)
and `tcb login`. The script uploads a copy that leaves out `config.env`, `.tools`, `backend/.venv`
and the installers; the image is built in the cloud (Dockerfile at the project root). Redeploy
whenever the code changes: the service runs the code as it was at the last deploy.

## Settings

Environment variables are set on the service (console: 云托管 → marea → 服务设置, or
`--env-params` on `tcb cloudrun deploy`; passing it replaces all of them). They are not in the repo:

| Variable | Value |
|---|---|
| `TOKEN_SECRET`, `ADMIN_TOKEN` | random, generated at the first deploy |
| `INTERNAL_TOKEN`, `SKILL_INTERNAL_TOKEN` | the same random value (backend ↔ skill) |
| `AGENT_MODE`, `AGENT_URL` | `http`, `http://127.0.0.1:8100/agent` |
| `DB_BACKEND` | `sqlite` |
| `ZHIHU_ACCESS_SECRET` | not set; add it in the console to turn on live Zhihu search and 知乎直答 (visitors can also paste their own token on the page) |

## Limits

- **Data does not survive a redeploy or restart.** SQLite lives in the container. The demo account
  `demo@example.com / demo1234` is created again on every start; accounts made by visitors are lost
  on the next deploy. Max instances is 1 so that every request sees the same database.
- **Resource points.** Min instances 1 keeps it warm for judges (no cold start, the page never
  falls back to demo mode) but uses the trial environment's monthly points all the time. The service
  runs on 0.5 CPU / 1 GB (lowered from the default 1 CPU / 2 GB on 2026-12-05; redeploys keep it).
  Set min instances to 0 after judging to save more.

To change CPU / memory without rebuilding (the CLI deploy has no flag for it), release the running
image again with new specs. Only the listed items change; environment variables are kept:

```bash
tcb api tcbr UpdateCloudRunServer --api-version 2022-02-17 --body '{"EnvId":"<envId>","ServerName":"marea",
  "DeployInfo":{"DeployType":"image","ImageUrl":"<image of the online version, from tcb cloudrun detail>","ReleaseType":"FULL"},
  "Items":[{"Key":"CpuSpecs","FloatValue":0.5},{"Key":"MemSpecs","FloatValue":1}]}'
```
