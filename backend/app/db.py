"""数据库层：同时支持 SQLite（开发默认）和 MySQL（生产可切换）。

切换方式（环境变量）：
    DB_BACKEND=mysql
    MYSQL_HOST=127.0.0.1  MYSQL_PORT=3306
    MYSQL_USER=root       MYSQL_PASSWORD=...
    MYSQL_NAME=marea      （数据库不存在会自动创建，utf8mb4）

代码里的 SQL 一律用 ? 占位符、一律 row["列名"] 取值；MySQL 模式下由这里统一把 ? 翻译成 %s、
把查询结果转成字典行。业务代码不需要关心用的哪种数据库。

注意：切到 MySQL 后是空库，地区内容要用 scripts/fill_my_region.py 重填，其余数据随注册产生。
"""
import os
import re
import sqlite3
import threading
from contextlib import contextmanager
from pathlib import Path

from .config import BASE_DIR, DATA_DIR

DB_BACKEND = os.environ.get("DB_BACKEND", "sqlite").strip().lower()
MYSQL_SETTINGS = {
    "host": os.environ.get("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.environ.get("MYSQL_PORT", "3306")),
    "user": os.environ.get("MYSQL_USER", "root"),
    "password": os.environ.get("MYSQL_PASSWORD", ""),
    "database": os.environ.get("MYSQL_NAME", "marea"),
}

SQLITE_PATH = Path(os.environ.get("DB_FILE") or (DATA_DIR / "app.db"))

_init_lock = threading.Lock()

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    email         TEXT NOT NULL UNIQUE,
    name          TEXT NOT NULL DEFAULT '',
    company       TEXT NOT NULL DEFAULT '',
    origin        TEXT NOT NULL DEFAULT '',
    salt          TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at    TEXT NOT NULL
);

-- 地区页内容，整页内容存成 JSON，方便后台整体替换。
-- status: draft 示例内容待核实 / published 已核实可展示
CREATE TABLE IF NOT EXISTS regions (
    code         TEXT PRIMARY KEY,
    name         TEXT NOT NULL,
    slug         TEXT NOT NULL,
    status       TEXT NOT NULL,
    content_json TEXT NOT NULL,
    updated_at   TEXT NOT NULL
);

-- 分析任务。status: queued 排队中 / running 进行中 / succeeded 完成 / failed 失败
-- mode: auto 后端去调 Agent / callback 等 Agent 回调
CREATE TABLE IF NOT EXISTS analysis_tasks (
    id          TEXT PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id),
    region_code TEXT NOT NULL,
    target_url  TEXT NOT NULL DEFAULT '',
    status      TEXT NOT NULL,
    result_json TEXT,
    error       TEXT,
    created_at  TEXT NOT NULL,
    finished_at TEXT,
    mode        TEXT NOT NULL DEFAULT 'auto',
    task_type   TEXT NOT NULL DEFAULT '',
    input_json  TEXT
);
"""

COLUMN_ADDITIONS = {
    "users": [
        ("company", "TEXT NOT NULL DEFAULT ''"),
        ("origin", "TEXT NOT NULL DEFAULT ''"),
    ],
    "analysis_tasks": [
        ("mode", "TEXT NOT NULL DEFAULT 'auto'"),
        ("task_type", "TEXT NOT NULL DEFAULT ''"),
        ("input_json", "TEXT"),
    ],
}

# MySQL 的建表语句（类型和自增语法与 SQLite 不同；可唯一索引的列用 VARCHAR）。
MYSQL_SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id            INT PRIMARY KEY AUTO_INCREMENT,
    email         VARCHAR(255) NOT NULL UNIQUE,
    name          VARCHAR(255) NOT NULL DEFAULT '',
    company       VARCHAR(255) NOT NULL DEFAULT '',
    origin        VARCHAR(32) NOT NULL DEFAULT '',
    salt          VARCHAR(64) NOT NULL,
    password_hash VARCHAR(128) NOT NULL,
    created_at    VARCHAR(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS regions (
    code         VARCHAR(16) PRIMARY KEY,
    name         VARCHAR(64) NOT NULL,
    slug         VARCHAR(64) NOT NULL,
    status       VARCHAR(16) NOT NULL,
    content_json MEDIUMTEXT NOT NULL,
    updated_at   VARCHAR(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS analysis_tasks (
    id          VARCHAR(64) PRIMARY KEY,
    user_id     INT NOT NULL,
    region_code VARCHAR(16) NOT NULL,
    target_url  VARCHAR(500) NOT NULL DEFAULT '',
    status      VARCHAR(16) NOT NULL,
    result_json MEDIUMTEXT,
    error       VARCHAR(500),
    created_at  VARCHAR(32) NOT NULL,
    finished_at VARCHAR(32),
    mode        VARCHAR(16) NOT NULL DEFAULT 'auto',
    task_type   VARCHAR(64) NOT NULL DEFAULT '',
    input_json  MEDIUMTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
"""


def is_mysql() -> bool:
    return DB_BACKEND == "mysql"


# “唯一键冲突”这类错误的类型，两种数据库不一样。业务代码统一捕这个元组。
try:
    import pymysql.err
    INTEGRITY_ERRORS = (sqlite3.IntegrityError, pymysql.err.IntegrityError)
except ImportError:
    INTEGRITY_ERRORS = (sqlite3.IntegrityError,)


def _to_mysql_sql(sql: str) -> str:
    """把代码里的 ? 占位符翻译成 MySQL 的 %s。"""
    return sql.replace("?", "%s")


class _CursorWrapper:
    def __init__(self, cursor, mysql: bool):
        self._cursor, self._mysql = cursor, mysql

    def execute(self, sql, params=()):
        if self._mysql and params:
            sql = _to_mysql_sql(sql)
        self._cursor.execute(sql, params)
        return self  # 和 sqlite3 游标一致：execute 之后还能 fetchall / 当上下文管理器用

    def __iter__(self):
        return iter(self._cursor)

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        try:
            self._cursor.close()
        except Exception:
            pass

    def __getattr__(self, name):
        return getattr(self._cursor, name)


class _ConnectionWrapper:
    """给两种数据库一个统一的外表：conn.execute(...)、返回的行都支持 row["列名"]。"""

    def __init__(self, conn, mysql: bool):
        self._conn, self._mysql = conn, mysql

    def execute(self, sql, params=()):
        if self._mysql:
            cursor = self._conn.cursor()
            return _CursorWrapper(cursor, True).execute(sql, params)
        return self._conn.execute(sql, params)

    def __getattr__(self, name):
        return getattr(self._conn, name)


def connect():
    if is_mysql():
        import pymysql
        conn = pymysql.connect(
            host=MYSQL_SETTINGS["host"], port=MYSQL_SETTINGS["port"],
            user=MYSQL_SETTINGS["user"], password=MYSQL_SETTINGS["password"],
            database=MYSQL_SETTINGS["database"], charset="utf8mb4",
            autocommit=False,
            # 让 UPDATE 的 rowcount 返回“匹配到的行数”而不是“实际改变的行数”，
            # 否则 regions 管理接口重存相同内容时会误判成不存在。
            client_flag=pymysql.constants.CLIENT.FOUND_ROWS,
            cursorclass=pymysql.cursors.DictCursor,
        )
        return _ConnectionWrapper(conn, True)
    conn = sqlite3.connect(SQLITE_PATH, timeout=15, isolation_level=None)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return _ConnectionWrapper(conn, False)


@contextmanager
def read_conn():
    conn = connect()
    try:
        yield conn
    finally:
        conn.close()


@contextmanager
def write_conn():
    conn = connect()
    try:
        # SQLite 的 BEGIN IMMEDIATE 是写锁；MySQL 用普通事务（InnoDB 行锁足够）。
        conn.execute("BEGIN IMMEDIATE" if not is_mysql() else "START TRANSACTION")
        yield conn
        conn.commit()
    except Exception:
        try:
            conn.rollback()
        except Exception:
            pass
        raise
    finally:
        conn.close()

def init_db() -> None:
    if is_mysql():
        import pymysql
        with _init_lock:
            # 先不带库名连上，把库建出来（utf8mb4，支持中文和 emoji）。
            conn = pymysql.connect(
                host=MYSQL_SETTINGS["host"], port=MYSQL_SETTINGS["port"],
                user=MYSQL_SETTINGS["user"], password=MYSQL_SETTINGS["password"],
                charset="utf8mb4", autocommit=True,
            )
            try:
                with conn.cursor() as cursor:
                    cursor.execute(
                        f"CREATE DATABASE IF NOT EXISTS `{MYSQL_SETTINGS['database']}` "
                        "DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci"
                    )
            finally:
                conn.close()
            conn = connect()
            try:
                for statement in MYSQL_SCHEMA.split(";"):
                    if statement.strip():
                        conn.execute(statement)
                for table, columns in COLUMN_ADDITIONS.items():
                    with conn.execute(
                        "SELECT column_name FROM information_schema.columns "
                        "WHERE table_schema = ? AND table_name = ?",
                        (MYSQL_SETTINGS["database"], table),
                    ) as cursor:
                        # information_schema 在 MySQL 里返回大写列名 COLUMN_NAME
                        existing = {
                            row.get("COLUMN_NAME") or row.get("column_name")
                            for row in cursor.fetchall()
                            if isinstance(row, dict)
                        }
                    for name, declaration in columns:
                        mysql_type = declaration.replace("TEXT NOT NULL DEFAULT ''", "VARCHAR(255) NOT NULL DEFAULT ''").replace("TEXT", "MEDIUMTEXT")
                        if name not in existing:
                            conn.execute(f"ALTER TABLE {table} ADD COLUMN {name} {mysql_type}")
            finally:
                conn.close()
        return

    # SQLite
    SQLITE_PATH.parent.mkdir(parents=True, exist_ok=True)
    with _init_lock:
        conn = sqlite3.connect(SQLITE_PATH, timeout=15, isolation_level=None)
        conn.row_factory = sqlite3.Row
        try:
            conn.execute("PRAGMA journal_mode = WAL")
            conn.executescript(SCHEMA)
            for table, columns in COLUMN_ADDITIONS.items():
                existing = {row["name"] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()}
                for name, declaration in columns:
                    if name not in existing:
                        conn.execute(f"ALTER TABLE {table} ADD COLUMN {name} {declaration}")
        finally:
            conn.close()
