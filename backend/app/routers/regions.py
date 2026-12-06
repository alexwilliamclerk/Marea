"""地区页内容。前端点“越南”“巴西”时，对应页面来这里取内容。"""
import json

from fastapi import APIRouter, Depends

from ..auth import fail
from ..db import read_conn, write_conn
from ..dependencies import require_admin
from ..schemas import RegionContentIn
from ..util import now

router = APIRouter(prefix="/api", tags=["地区页"])


def _to_dict(row, full: bool) -> dict:
    content = json.loads(row["content_json"])
    data = {
        "code": row["code"],
        "name": row["name"],
        "slug": row["slug"],
        "status": row["status"],
        "tagline": content.get("tagline", ""),
        "updated_at": row["updated_at"],
    }
    if full:
        data["sections"] = content.get("sections", [])
        data["notes"] = content.get("notes", [])
        data["provinces"] = content.get("provinces", [])
    return data


@router.get("/regions")
def list_regions():
    """地区列表。前端用它渲染“越南”“巴西”两个入口。"""
    with read_conn() as conn:
        rows = conn.execute("SELECT * FROM regions ORDER BY code").fetchall()
    return {"items": [_to_dict(row, full=False) for row in rows]}


@router.get("/regions/{code}")
def get_region(code: str):
    """单个地区的完整内容。code 是 vn 或 br。"""
    code = code.strip().lower()
    with read_conn() as conn:
        row = conn.execute("SELECT * FROM regions WHERE code = ?", (code,)).fetchone()
    if row is None:
        fail(404, "region_not_found", f"没有代号为 {code} 的地区")
    return _to_dict(row, full=True)


@router.put("/admin/regions/{code}")
def update_region(code: str, body: RegionContentIn, _: None = Depends(require_admin)):
    """整页替换地区内容。需要请求头 X-Admin-Token。"""
    code = code.strip().lower()
    if body.status not in ("draft", "published"):
        fail(400, "invalid_status", "status 只能是 draft 或 published")
    content = json.dumps(
        {"tagline": body.tagline, "sections": body.sections, "notes": body.notes, "provinces": body.provinces},
        ensure_ascii=False,
    )
    with write_conn() as conn:
        cursor = conn.execute(
            "UPDATE regions SET name = ?, slug = ?, status = ?, content_json = ?, updated_at = ? WHERE code = ?",
            (body.name, body.slug, body.status, content, now(), code),
        )
        if cursor.rowcount == 0:
            conn.execute(
                "INSERT INTO regions (code, name, slug, status, content_json, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
                (code, body.name, body.slug, body.status, content, now()),
            )
    return {"code": code, "name": body.name, "slug": body.slug, "status": body.status}
