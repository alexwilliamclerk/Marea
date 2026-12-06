"""用户：注册、登录、当前用户。"""
import sqlite3

from fastapi import APIRouter, Depends

from .. import db as db_layer
from ..auth import check_password, fail, hash_password, make_token, validate_credentials
from ..db import read_conn, write_conn
from ..dependencies import current_user
from ..schemas import LoginIn, RegisterIn
from ..util import now

router = APIRouter(prefix="/api/auth", tags=["用户"])


def _create_user(conn, email: str, password: str, name: str, company: str = "", origin: str = "") -> int:
    salt, password_hash = hash_password(password)
    cursor = conn.execute(
        "INSERT INTO users (email, name, company, origin, salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (email, name, company, origin, salt, password_hash, now()),
    )
    return cursor.lastrowid


@router.post("/register", status_code=201)
def register(body: RegisterIn):
    email = body.email.strip().lower()
    name = body.name.strip()
    company = body.company.strip()
    origin = body.origin.strip().lower()
    if origin and origin not in ("us", "eu", "cn"):
        fail(400, "invalid_origin", "origin 只能是 us / eu / cn")
    errors = validate_credentials(email, body.password)
    if errors:
        fail(400, "invalid_input", "；".join(errors))
    try:
        with write_conn() as conn:
            user_id = _create_user(conn, email, body.password, name, company, origin)
    except db_layer.INTEGRITY_ERRORS:
        fail(409, "email_taken", "该邮箱已注册")
    user = {"id": user_id, "email": email, "name": name, "company": company, "origin": origin}
    return {"token": make_token(user_id), "user": user}


@router.post("/login")
def login(body: LoginIn):
    email = body.email.strip().lower()
    with read_conn() as conn:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if row is None or not check_password(body.password, row["salt"], row["password_hash"]):
        fail(401, "bad_credentials", "邮箱或密码不对")
    user = {"id": row["id"], "email": row["email"], "name": row["name"], "company": row["company"], "origin": row["origin"]}
    return {"token": make_token(row["id"]), "user": user}


@router.get("/me")
def me(user: dict = Depends(current_user)):
    return {"user": user}
