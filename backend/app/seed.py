"""初始化示例数据：两个地区的页面内容，和一个演示账号。重复启动不会重复写入。"""
import json
import threading

from .db import read_conn, write_conn
from .routers.auth import _create_user
from .util import now

_lock = threading.Lock()

DEMO_EMAIL = "demo@example.com"
DEMO_PASSWORD = "demo1234"


def _placeholder() -> dict:
    return {"label": "待补充", "value": "（示例内容，调研核实后填写）", "source": "", "verified": False}


def _draft_sections(currency: str, language: str) -> list:
    """地区页的示例内容。除货币和官方语言外都是占位，等调研核实后替换。"""
    def basic(label: str, value: str) -> dict:
        return {"label": label, "value": value, "source": "通用常识，尚未联网核对", "verified": False}

    return [
        {"key": "basics", "title": "基本信息", "items": [basic("货币", currency), basic("官方语言", language)]},
        {"key": "market", "title": "市场概况", "items": [_placeholder()]},
        {"key": "platforms", "title": "主流电商平台", "items": [_placeholder()]},
        {"key": "payments", "title": "常见支付方式", "items": [_placeholder()]},
        {"key": "logistics", "title": "物流与履约", "items": [_placeholder()]},
        {"key": "consumers", "title": "消费者特点", "items": [_placeholder()]},
        {"key": "compliance", "title": "合规与注意事项", "items": [_placeholder()]},
    ]


DRAFT_REGIONS = [
    ("vn", "越南", "vietnam", "越南盾（VND）", "越南语"),
    ("my", "马来西亚", "malaysia", "林吉特（MYR）", "马来语、英语"),
]


def seed() -> None:
    with _lock:
        with read_conn() as conn:
            has_demo = conn.execute("SELECT 1 FROM users WHERE email = ?", (DEMO_EMAIL,)).fetchone() is not None

        with write_conn() as conn:
            for code, name, slug, currency, language in DRAFT_REGIONS:
                exists = conn.execute("SELECT 1 FROM regions WHERE code = ?", (code,)).fetchone()
                if exists is None:
                    content = {
                        "tagline": "（示例内容，核实后替换）",
                        "sections": _draft_sections(currency, language),
                        "notes": ["本页内容为示例，尚未核实。"],
                    }
                    conn.execute(
                        "INSERT INTO regions (code, name, slug, status, content_json, updated_at) VALUES (?, ?, ?, 'draft', ?, ?)",
                        (code, name, slug, json.dumps(content, ensure_ascii=False), now()),
                    )
            # 已下线的地区（比如换成马来西亚之前的巴西）自动清理；管理员发布过的内容不动。
            keep = [code for code, *_ in DRAFT_REGIONS]
            marks = ",".join("?" for _ in keep)
            conn.execute(f"DELETE FROM regions WHERE status = 'draft' AND code NOT IN ({marks})", keep)

        if not has_demo:
            with write_conn() as conn:
                _create_user(conn, DEMO_EMAIL, DEMO_PASSWORD, "演示账号", "", "cn")
