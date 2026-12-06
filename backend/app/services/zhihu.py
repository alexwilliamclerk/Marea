"""知乎数据开放平台（https://developer.zhihu.com）客户端：知乎搜索、知乎直答。

Access Secret 只放在后端：环境变量 ZHIHU_ACCESS_SECRET（项目根目录 config.env）。
在 developer.zhihu.com 用知乎账号登录，到「个人中心」生成。没配置时 available() 为 False，
前端改用离线的精选讨论（frontend/js/data/zhihu-picks.js），页面照常可用。

访客也可以在网页的「模型」窗口填自己的知乎 / 看山 Token（比如黑客松官方群发的）：浏览器只把它放在
请求头 X-Zhihu-Token 里发给 Marea 后端，这里用它代替 ZHIHU_ACCESS_SECRET 调知乎；只在这一次请求里用，
不存、不写日志、不出现在任何返回或报错里。下面每个函数的 token 参数就是它，为空时用服务器的 Secret。

接口（官方文档 https://developer.zhihu.com/console/api/v2/docs，2026-12 核对）：
  GET  /api/v1/content/zhihu_search?Query=…&Count=…   → {"Code":0,"Data":{"Items":[…]}}
  POST /v1/chat/completions  {model: zhida-fast-1p5 | zhida-thinking-1p5 | zhida-agent, messages, stream}
请求头：Authorization: Bearer <secret>、X-Request-Timestamp: <unix 秒>（与服务器时间差 10 分钟内）。
"""
from typing import Dict, Iterator, List, Optional, Tuple
import html
import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

BASE_URL = os.environ.get("ZHIHU_OPENAPI_BASE_URL", "https://developer.zhihu.com").rstrip("/")
TIMEOUT_SECONDS = 15
ZHIDA_TIMEOUT_SECONDS = 90
ZHIDA_MODELS = ("zhida-fast-1p5", "zhida-thinking-1p5", "zhida-agent")
SEARCH_TTL_SECONDS = 6 * 3600      # 同一个问题半天内不再花额度
_cache: Dict[Tuple[str, int], Tuple[float, List[dict]]] = {}
_lock = threading.Lock()


class ZhihuError(RuntimeError):
    """知乎接口出错。message 可以给用户看：不含 Access Secret。"""

    def __init__(self, message: str, code: Optional[int] = None, status: Optional[int] = None):
        super().__init__(message)
        self.code = code
        self.status = status


_TOKEN_OK = re.compile(r"^[\x21-\x7e]{8,512}$")   # 可见 ASCII，没有空格和换行（不能借它往请求头里塞东西）


def clean_token(token: Optional[str]) -> str:
    """访客自带的 Token：格式不对就当没给。"""
    token = (token or "").strip()
    return token if _TOKEN_OK.match(token) else ""


def _secret(token: Optional[str] = None) -> str:
    return clean_token(token) or os.environ.get("ZHIHU_ACCESS_SECRET", "").strip()


def available(token: Optional[str] = None) -> bool:
    return bool(_secret(token))


def source(token: Optional[str] = None) -> Optional[str]:
    """用的是谁的凭据：访客自带的 'visitor'、服务器配置的 'server'，都没有就是 None。"""
    if clean_token(token):
        return "visitor"
    return "server" if os.environ.get("ZHIHU_ACCESS_SECRET", "").strip() else None


def _headers(secret: str, json_body: bool = False) -> dict:
    headers = {
        "Authorization": f"Bearer {secret}",
        "X-Request-Timestamp": str(int(time.time())),
        "Accept": "application/json",
        "User-Agent": "Marea/1.0 (+hackathon)",
    }
    if json_body:
        headers["Content-Type"] = "application/json"
    return headers


# 官方错误码 → 能看懂的说明
_CODES = {
    10001: "参数错误",
    20001: "Access Secret / Token 无效或已过期",
    30001: "调用太频繁或今天的免费额度用完了",
    30002: "额外购买的额度已用完",
    30003: "请求被风控拒绝",
    90001: "知乎服务内部错误",
}


def _fail(code: Optional[int], message: str = "", status: Optional[int] = None) -> ZhihuError:
    text = _CODES.get(code or 0) or message or "知乎接口出错"
    return ZhihuError(f"知乎接口：{text}" + (f"（{code}）" if code else ""), code=code, status=status)


_TAG = re.compile(r"<[^>]+>")


def _plain(text: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(_TAG.sub("", text or ""))).strip()


def _item(raw: dict) -> dict:
    """知乎搜索的一条结果 → 前端用的字段（只取公开的摘要，不取全文）。"""
    edited = raw.get("EditTime") or raw.get("CreateTime") or 0
    excerpt = _plain(raw.get("ContentText", ""))
    return {
        "title": _plain(raw.get("Title", "")),
        "url": raw.get("Url", ""),
        "type": raw.get("ContentType", ""),          # answer / article / question …
        "excerpt": excerpt[:180] + ("…" if len(excerpt) > 180 else ""),
        "author": raw.get("AuthorName", ""),
        "badge": _plain(raw.get("AuthorBadgeText", "")),
        "votes": int(raw.get("VoteUpCount") or 0),
        "comments": int(raw.get("CommentCount") or 0),
        "date": time.strftime("%Y-%m-%d", time.localtime(int(edited))) if edited else "",
        "authority": str(raw.get("AuthorityLevel", "")),
    }


def search(query: str, count: int = 6, token: Optional[str] = None) -> List[dict]:
    """知乎站内搜索。结果缓存 6 小时（公开内容，和用谁的凭据无关）。"""
    query = (query or "").strip()[:100]
    if len(query) < 2:
        return []
    count = max(1, min(int(count or 6), 10))
    secret = _secret(token)
    if not secret:
        raise ZhihuError("没有配置知乎 Access Secret（config.env 的 ZHIHU_ACCESS_SECRET），也没有填自己的知乎 Token", status=503)
    key = (query, count)
    with _lock:
        hit = _cache.get(key)
        if hit and time.time() - hit[0] < SEARCH_TTL_SECONDS:
            return hit[1]
    url = f"{BASE_URL}/api/v1/content/zhihu_search?" + urllib.parse.urlencode({"Query": query, "Count": count})
    request = urllib.request.Request(url, headers=_headers(secret), method="GET")
    try:
        with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as response:
            data = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        try:
            body = json.loads(exc.read().decode("utf-8"))
        except Exception:
            body = {}
        raise _fail(body.get("Code"), body.get("Message", ""), status=exc.code) from None
    except (urllib.error.URLError, TimeoutError, OSError, ValueError) as exc:
        raise ZhihuError(f"连不上知乎开放平台：{type(exc).__name__}") from None
    if data.get("Code") not in (0, None):
        raise _fail(data.get("Code"), data.get("Message", ""))
    items = [_item(x) for x in (data.get("Data") or {}).get("Items") or []]
    items = [x for x in items if x["title"] and x["url"]]
    with _lock:
        _cache[key] = (time.time(), items)
    return items


def zhida_stream(messages: List[dict], model: str = "zhida-fast-1p5", token: Optional[str] = None) -> Iterator[str]:
    """知乎直答，流式：逐段产出回答文字（OpenAI 兼容的 chat.completion.chunk）。"""
    secret = _secret(token)
    if not secret:
        raise ZhihuError("没有配置知乎 Access Secret（config.env 的 ZHIHU_ACCESS_SECRET），也没有填自己的知乎 Token", status=503)
    model = model if model in ZHIDA_MODELS else ZHIDA_MODELS[0]
    body = json.dumps({"model": model, "messages": messages, "stream": True}, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(f"{BASE_URL}/v1/chat/completions", data=body, headers=_headers(secret, json_body=True), method="POST")
    try:
        response = urllib.request.urlopen(request, timeout=ZHIDA_TIMEOUT_SECONDS)
    except urllib.error.HTTPError as exc:
        try:
            err = json.loads(exc.read().decode("utf-8"))
        except Exception:
            err = {}
        detail = err.get("error") if isinstance(err.get("error"), dict) else {}
        raise _fail(err.get("Code") or _int(detail.get("code")), detail.get("message") or err.get("Message", ""), status=exc.code) from None
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise ZhihuError(f"连不上知乎直答：{type(exc).__name__}") from None
    with response:
        for raw in response:
            line = raw.decode("utf-8", "replace").strip()
            if not line.startswith("data:"):
                continue                        # ": keep-alive" 心跳和空行
            payload = line[5:].strip()
            if payload == "[DONE]":
                break
            try:
                chunk = json.loads(payload)
            except ValueError:
                continue
            for choice in chunk.get("choices") or []:
                text = (choice.get("delta") or {}).get("content")
                if text:
                    yield text


def _int(value) -> Optional[int]:
    try:
        return int(value)
    except (TypeError, ValueError):
        return None
