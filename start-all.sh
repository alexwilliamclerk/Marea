#!/usr/bin/env bash
# 一次启动 Marea 的全部服务（macOS / Linux）：skill（8100）、后端（8000）、前端（5173）。
# 第一次运行会自动准备好需要的东西（Node.js、后端依赖），之后直接启动。
# 设置都在 config.env 里。按 Ctrl+C 一起停止。
cd "$(dirname "$0")" || exit 1

# 逐行读入 KEY=VALUE（跳过空行和 # 注释，去掉 Windows 换行）；macOS 自带的 bash 3.2 也能用
while IFS='=' read -r key value || [ -n "$key" ]; do
  key=${key%$'\r'}; value=${value%$'\r'}
  case "$key" in ''|'#'*) continue ;; esac
  export "$key=$value"
done < config.env

PY=${PYTHON:-python3}
PIP_MIRROR=https://pypi.tuna.tsinghua.edu.cn/simple
export PATH="$PWD/.tools/node/bin:$PATH"     # 项目自带的 Node.js 优先
pids=()
stop() { [ ${#pids[@]} -gt 0 ] && kill "${pids[@]}" 2>/dev/null; }
trap stop EXIT
trap 'exit 130' INT TERM

node_ok() { command -v node >/dev/null 2>&1 && node -e 'process.exit(+process.versions.node.split(".")[0] >= 18 ? 0 : 1)' 2>/dev/null; }
py_ok() { "$PY" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)' 2>/dev/null; }
# 端口上已经有服务（比如之前打开的 Marea 还没关）就直接用它，不重复启动
busy() { "$PY" -c 'import socket,sys; s=socket.socket(); s.settimeout(1); sys.exit(0 if s.connect_ex(("127.0.0.1", int(sys.argv[1]))) == 0 else 1)' "$1"; }
already() { echo "[$1] 端口 $2 已经有服务在运行（可能是之前打开的 Marea 还没关），直接使用它。"; }

# 1. skill 服务：需要 Node.js 18+；没有就自动下载到 .tools/node
if ! node_ok; then
  echo "[skill]   第一次运行：没找到 Node.js 18+，自动下载……"
  scripts/install-node.sh || echo "[skill]   Node.js 下载失败。"
fi
if busy "$SKILL_PORT"; then
  already skill "$SKILL_PORT"
elif node_ok; then
  (cd skill && PORT="$SKILL_PORT" exec node server.js) & pids+=($!)
else
  echo "[skill]   跳过 skill 服务，后端改用内置示例回答。"
  export AGENT_MODE=mock
fi

# 2. 后端：需要 Python 3.9+；第一次运行会建虚拟环境、装依赖（需要联网，PyPI 不通时换清华镜像）
wait_backend=
if busy "$BACKEND_PORT"; then
  already backend "$BACKEND_PORT"
elif py_ok; then
  # 虚拟环境坏了（比如整个文件夹挪过位置）就重建
  if [ -e backend/.venv ] && ! backend/.venv/bin/python -c pass 2>/dev/null; then rm -rf backend/.venv; fi
  if [ ! -x backend/.venv/bin/python ]; then
    echo "[backend] 第一次运行：创建虚拟环境……"
    "$PY" -m venv backend/.venv || { echo "创建虚拟环境失败"; rm -rf backend/.venv; exit 1; }
  fi
  # 上次没装完（中途被关掉）或者 requirements.txt 更新了：和上次装好时留下的副本不一样就再装一遍
  if ! cmp -s backend/requirements.txt backend/.venv/marea-req.txt; then
    echo "[backend] 安装后端依赖（需要联网，约几分钟）……"
    { backend/.venv/bin/python -m pip install --timeout 30 -r backend/requirements.txt \
      || backend/.venv/bin/python -m pip install --timeout 30 -i "$PIP_MIRROR" -r backend/requirements.txt; } \
      || { echo "安装后端依赖失败，请检查网络后重试（一直失败就删掉 backend/.venv 再试）"; exit 1; }
    cp backend/requirements.txt backend/.venv/marea-req.txt
  fi
  (cd backend && exec .venv/bin/python -m uvicorn app.main:app --port "$BACKEND_PORT") & pids+=($!)
  wait_backend=1
else
  echo "[backend] 需要 Python 3.9 或更高版本（当前 $("$PY" --version 2>&1)），跳过后端；网页照常可用，登录注册走演示模式。"
fi

# 3. 前端（任何 Python 3 都行）
if busy "$FRONTEND_PORT"; then
  already frontend "$FRONTEND_PORT"
else
  (cd frontend && exec "$PY" serve.py "$FRONTEND_PORT") & pids+=($!)
fi

# 前端（和这次启动的后端）开始监听了再打开网页，最多等约 60 秒：后端还没起来时网页会落到演示模式
i=0
while [ "$i" -lt 60 ]; do
  busy "$FRONTEND_PORT" && { [ -z "$wait_backend" ] || busy "$BACKEND_PORT"; } && break
  sleep 1; i=$((i + 1))
done
[ "$i" -ge 60 ] && echo "[warn]    60 秒内服务没有就绪，请看上面的报错；网页先以演示模式运行。"
URL="http://localhost:$FRONTEND_PORT"
command -v open >/dev/null && open "$URL" || { command -v xdg-open >/dev/null && xdg-open "$URL"; } || true
echo
echo "  前端      $URL"
echo "  后端文档  http://127.0.0.1:$BACKEND_PORT/docs"
echo "  skill     http://localhost:$SKILL_PORT/"
if [ ${#pids[@]} -gt 0 ]; then
  echo "  按 Ctrl+C 停止这个窗口启动的服务。"
  wait
else
  echo "  全部服务都已经在运行，这个窗口没有新启动任何东西。"
fi
