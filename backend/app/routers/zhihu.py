"""知乎：给前端的两个接口（Access Secret 只在后端，见 services/zhihu.py）。

GET /api/zhihu/status          → {"enabled": bool, "source": "server" | "visitor" | null, "models": [...]}
                                 前端据此决定显示实时结果还是离线精选
GET /api/zhihu/search?q=&count= → {"items": [{title, url, type, excerpt, author, badge, votes, comments, date}]}
知乎直答走 /api/chat：llm = {"provider": "zhida"}（见 routers/chat.py）。
三个接口都接受请求头 X-Zhihu-Token：访客自己的知乎 / 看山 Token，有就用它代替服务器的 Secret。
"""
from typing import Optional

from fastapi import APIRouter, Header, Query
from fastapi.responses import JSONResponse

from ..services import zhihu

router = APIRouter(prefix="/api/zhihu", tags=["知乎"])


@router.get("/status")
def zhihu_status(x_zhihu_token: Optional[str] = Header(None, alias="X-Zhihu-Token")):
    """能不能用知乎：服务器配了 Secret，或者访客在请求头里带了自己的 Token。不返回任何凭据。"""
    return {"enabled": zhihu.available(x_zhihu_token), "source": zhihu.source(x_zhihu_token), "models": list(zhihu.ZHIDA_MODELS)}


@router.get("/search")
def zhihu_search(q: str = Query(..., min_length=2, max_length=100), count: int = Query(6, ge=1, le=10),
                 x_zhihu_token: Optional[str] = Header(None, alias="X-Zhihu-Token")):
    """知乎站内搜索：问题、回答、文章的标题、摘要、作者和赞同数，带回知乎的链接。"""
    try:
        return {"query": q, "items": zhihu.search(q, count, token=x_zhihu_token)}
    except zhihu.ZhihuError as exc:
        return JSONResponse({"error": "zhihu_unavailable", "message": str(exc), "items": []}, status_code=exc.status or 502)
