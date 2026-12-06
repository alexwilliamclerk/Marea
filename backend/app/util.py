"""通用小函数。"""
from datetime import datetime, timezone


def now() -> str:
    """当前 UTC 时间，格式 2026-11-26T08:00:00Z。"""
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

