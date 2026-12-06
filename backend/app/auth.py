"""注册登录和访问令牌。只用标准库，不引入额外依赖。"""
from typing import Optional
import base64
import hashlib
import hmac
import re
import secrets
import time

from fastapi import HTTPException

from .config import TOKEN_SECRET, TOKEN_TTL_SECONDS

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PASSWORD_MIN_LEN = 6
PBKDF2_ITERATIONS = 120_000


def fail(status_code: int, code: str, message: str) -> None:
    """统一报错格式：{"detail": {"code": ..., "message": ...}}"""
    raise HTTPException(status_code=status_code, detail={"code": code, "message": message})


def validate_credentials(email: str, password: str) -> list[str]:
    errors = []
    if not EMAIL_RE.match(email):
        errors.append("邮箱格式不对")
    if len(password) < PASSWORD_MIN_LEN:
        errors.append(f"密码至少 {PASSWORD_MIN_LEN} 位")
    return errors


def _digest(password: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), bytes.fromhex(salt), PBKDF2_ITERATIONS
    ).hex()


def hash_password(password: str) -> tuple[str, str]:
    salt = secrets.token_hex(16)
    return salt, _digest(password, salt)


def check_password(password: str, salt: str, password_hash: str) -> bool:
    return hmac.compare_digest(_digest(password, salt), password_hash)


def _sign(payload: str) -> str:
    return hmac.new(TOKEN_SECRET.encode(), payload.encode(), hashlib.sha256).hexdigest()


def make_token(user_id: int) -> str:
    payload = f"{user_id}:{int(time.time()) + TOKEN_TTL_SECONDS}"
    encoded = base64.urlsafe_b64encode(payload.encode()).decode()
    return f"{encoded}.{_sign(payload)}"


def parse_token(token: str) -> Optional[int]:
    """令牌有效返回用户 id，无效或过期返回 None。"""
    try:
        encoded, signature = token.split(".", 1)
        payload = base64.urlsafe_b64decode(encoded.encode()).decode()
        if not hmac.compare_digest(_sign(payload), signature):
            return None
        user_id, expires_at = payload.split(":")
        if int(expires_at) < int(time.time()):
            return None
        return int(user_id)
    except (ValueError, UnicodeDecodeError):
        return None
