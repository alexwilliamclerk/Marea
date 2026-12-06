"""接口的准入检查：登录用户、管理员、内部系统。"""
import hmac

from fastapi import Depends, Header

from . import auth
from .config import ADMIN_TOKEN, INTERNAL_TOKEN
from .db import read_conn


def current_user(authorization: str = Header(default="")) -> dict:
    """要求请求头 Authorization: Bearer <登录令牌>。"""
    if not authorization.lower().startswith("bearer "):
        auth.fail(401, "unauthorized", "请先登录")
    user_id = auth.parse_token(authorization[7:].strip())
    if user_id is None:
        auth.fail(401, "unauthorized", "登录已过期，请重新登录")
    with read_conn() as conn:
        row = conn.execute("SELECT id, email, name, company, origin FROM users WHERE id = ?", (user_id,)).fetchone()
    if row is None:
        auth.fail(401, "unauthorized", "账号不存在")
    return {"id": row["id"], "email": row["email"], "name": row["name"], "company": row["company"], "origin": row["origin"]}


def require_admin(x_admin_token: str = Header(default="")) -> None:
    if not hmac.compare_digest(x_admin_token, ADMIN_TOKEN):
        auth.fail(403, "forbidden", "需要管理员令牌（请求头 X-Admin-Token）")


def require_internal(x_internal_token: str = Header(default="")) -> None:
    if not hmac.compare_digest(x_internal_token, INTERNAL_TOKEN):
        auth.fail(403, "forbidden", "需要内部令牌（请求头 X-Internal-Token）")
