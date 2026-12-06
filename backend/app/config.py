"""全局配置。带环境变量的项都可以在启动前覆盖，不用改代码。"""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"

# 登录令牌签名密钥。上线前必须换掉。
TOKEN_SECRET = os.environ.get("TOKEN_SECRET", "dev-secret-change-me")
TOKEN_TTL_SECONDS = int(os.environ.get("TOKEN_TTL_SECONDS", str(7 * 24 * 3600)))

# 管理员令牌：修改地区页内容时放在请求头 X-Admin-Token 里。
ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "dev-admin-token")
# 内部令牌：同学的 Agent 系统回调后端时放在请求头 X-Internal-Token 里。
INTERNAL_TOKEN = os.environ.get("INTERNAL_TOKEN", "dev-internal-token")

# Agent 对接：mock = 用内置模拟结果；http = 调用同学的 Agent 服务。
AGENT_MODE = os.environ.get("AGENT_MODE", "mock")
AGENT_URL = os.environ.get("AGENT_URL", "")
AGENT_TIMEOUT_SECONDS = int(os.environ.get("AGENT_TIMEOUT_SECONDS", "120"))
# 部署后改成后端对外的地址，Agent 完成后可以回调它。
PUBLIC_BASE_URL = os.environ.get("PUBLIC_BASE_URL", "http://127.0.0.1:8000")
