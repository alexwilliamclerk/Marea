"""知识库检索接口：Agent 和前端都可以来查。"""
from typing import Optional
from fastapi import APIRouter, Depends
from pydantic import BaseModel

from ..dependencies import require_admin
from ..services import kb

router = APIRouter(prefix="/api/kb", tags=["知识库"])


class SearchIn(BaseModel):
    query: str
    region: Optional[str] = None   # vn / my / None=全部
    k: int = 5


@router.get("/status")
def kb_status():
    """索引状态：分块数、来源文件、覆盖地区。"""
    return kb.status()


@router.post("/search")
def kb_search(body: SearchIn):
    """检索知识库，返回最相关的分块（含出处）。Agent 生成回答前调这个。"""
    query = body.query.strip()
    items = kb.search(query, k=body.k, region=(body.region or "").strip().lower() or None)
    return {"query": query, "items": items}


@router.post("/admin/rebuild")
def kb_rebuild(_: None = Depends(require_admin)):
    """重建索引（kb_source 有新文件后调用）。需要 X-Admin-Token。"""
    return kb.build_index()
