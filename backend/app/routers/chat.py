"""
AI 顾问聊天：按前端 README 的契约实现。

请求：{message, history, context:{scene, market, mode, origin, lang, topic?, profile?}, stream}
响应：JSON {"reply": "...", "sources": [...]}，或 SSE 流（data: {"delta"...} → data: {"sources"...} → data: [DONE]）。

现在的回答由"知识库检索 + 模板"拼出（真 RAG 检索、模板生成）；Agent 同学接入后，
generate_answer 换成大模型生成，检索到的分块作为上下文传给他。
"""
from typing import Optional
import json
import os
import sys

from fastapi import APIRouter, Header
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel

from ..config import AGENT_MODE
from ..services import kb
from ..services import zhihu
from ..services.agent_client import AgentError, get_agent_client
router = APIRouter(prefix="/api", tags=["AI 顾问"])

MAX_MESSAGE_CHARS = 4000
MAX_HISTORY_ITEMS = 20
MAX_ITEM_CHARS = 2000
TOP_K = 4
ROUTE_STEPS = ["看清市场", "找到买家", "开启对话", "成交与交付"]
REGION_NAMES = {"vn": "越南", "my": "马来西亚"}
MODE_NAMES = {"b2b": "To B", "b2c": "To C"}
ORIGIN_NAMES = {"us": "美国", "eu": "欧洲", "cn": "中国"}
LANG_NAMES = {"zh": "中文", "en": "English", "es": "Español"}


class ChatContext(BaseModel):
    scene: str = "advisor"      # advisor / quick / support
    market: str = "vn"          # vn / my
    mode: str = "b2b"           # b2b / b2c
    origin: str = "cn"          # us / eu / cn
    lang: str = "zh"            # en / zh / es
    topic: Optional[int] = None    # 出海路线第几步（0-3）
    profile: dict = {}          # 用户的产品档案，可选


class ChatRequest(BaseModel):
    message: str
    history: list = []
    context: ChatContext = ChatContext()
    stream: bool = False
    llm: dict = {}              # 用户自带模型：{provider, model?, key}；Key 只在本次请求内使用，不落库不打日志


def _validate(body: ChatRequest) -> Optional[str]:
    """校验不通过时返回错误码。"""
    message = body.message.strip()
    if not message:
        return "empty_message"
    if len(message) > MAX_MESSAGE_CHARS:
        return "message_too_long"
    if body.context.market not in REGION_NAMES:
        return "invalid_market"
    if body.context.mode not in MODE_NAMES:
        return "invalid_mode"
    return ""


def _retrieve(body: ChatRequest) -> list[dict]:
    """按市场检索知识库；查询词 = 用户消息 + 产品档案里的品类/描述。"""
    parts = [body.message.strip()]
    profile = body.context.profile if isinstance(body.context.profile, dict) else {}
    for key in ("name", "category", "desc"):
        value = str(profile.get(key, "")).strip()
        if value:
            parts.append(value)
    hits = kb.search(" ".join(parts), k=TOP_K, region=body.context.market)
    if not hits:  # 该地区没有资料时放宽到全库，避免空手而归
        hits = kb.search(" ".join(parts), k=TOP_K)
    return hits


def _trim(text: str, limit: int = 220) -> str:
    text = text.replace("\n", " ")
    return text[:limit] + ("…" if len(text) > limit else "")


def generate_answer(body: ChatRequest, hits: list[dict]) -> tuple[str, list[dict]]:
    """把检索结果拼成回答。Agent 接入后：把 hits 当上下文传给他，用他的回答替换这里。"""
    ctx = body.context
    region_name = REGION_NAMES[ctx.market]
    mode_name = MODE_NAMES[ctx.mode]
    origin_name = ORIGIN_NAMES.get(ctx.origin, ctx.origin)
    lines = []

    lead = f"（示例回答 · 依据团队知识库检索，未接入真实 Agent）当前语境：{region_name} · {mode_name} · 卖家来自{origin_name}。"
    if ctx.topic is not None and 0 <= ctx.topic < len(ROUTE_STEPS):
        lead += f"这个问题来自出海路线第 {ctx.topic + 1} 步「{ROUTE_STEPS[ctx.topic]}」。"
    profile = ctx.profile if isinstance(ctx.profile, dict) else {}
    if profile.get("name"):
        lead += f"你的产品是「{profile['name']}」。"
    lines.append(lead)

    if hits:
        lines.append("**知识库里的相关内容：**")
        sources = []
        for i, hit in enumerate(hits, 1):
            lines.append(f"{i}. {_trim(hit['text'])} [^{i}]")
            sources.append({"title": f"{hit['file']} · {hit['loc']}", "url": ""})
        lines.append("")
        lines.append("以上摘自团队整理的调研资料，出处见下方来源。接入真实 Agent 后，会基于这些材料生成完整建议，而不是摘录。")
    else:
        lines.append("知识库里还没有和这个问题直接相关的资料。可以换个问法，或先把对应调研补进知识库。")
        sources = []
    return "\n\n".join(lines), sources


def _sse(answer: str, sources: list[dict]):
    """把回答切成小块按 SSE 推给前端。"""
    pieces, current = [], ""
    for part in answer.split("\n"):
        piece = part + "\n"
        if len(current) + len(piece) > 60 and current:
            pieces.append(current)
            current = piece
        else:
            current += piece
    if current:
        pieces.append(current)
    for piece in pieces:
        yield "data: " + json.dumps({"delta": piece}, ensure_ascii=False) + "\n\n"
    yield "data: " + json.dumps({"sources": sources}, ensure_ascii=False) + "\n\n"
    yield "data: [DONE]\n\n"


def _zhida_messages(body: ChatRequest) -> list:
    """把卖家的语境放在问题前面：知乎直答没有系统提示词这一层，语境写进第一条用户消息。"""
    ctx = body.context
    profile = ctx.profile if isinstance(ctx.profile, dict) else {}
    product = str(profile.get("name", "")).strip()
    lines = [f"背景：我是一家{ORIGIN_NAMES.get(ctx.origin, '')}的卖家，想把产品卖到{REGION_NAMES.get(ctx.market, '')}，"
             f"做 {MODE_NAMES.get(ctx.mode, 'To B')}" + (f"，产品是「{product}」" if product else "") + "。"]
    if ctx.lang in ("en", "es"):
        lines.append("Please answer in English." if ctx.lang == "en" else "Por favor, responde en español.")
    messages = []
    for turn in body.history[-6:]:
        role = turn.get("role") if isinstance(turn, dict) else None
        content = str(turn.get("content", ""))[:MAX_ITEM_CHARS] if isinstance(turn, dict) else ""
        if role in ("user", "assistant") and content:
            messages.append({"role": role, "content": content})
    messages.append({"role": "user", "content": "\n".join(lines) + "\n问题：" + body.message.strip()})
    return messages


def _zhida(body: ChatRequest, token: Optional[str] = None):
    """知乎直答回答 + 知乎搜索给出的相关讨论作为出处（SSE 格式和普通回答一样）。
    token：访客自己的知乎 / 看山 Token（请求头 X-Zhihu-Token），只在这次请求里用。"""
    model = str(body.llm.get("model", "")).strip() or zhihu.ZHIDA_MODELS[0]
    messages = _zhida_messages(body)
    query = body.message.strip()[:60]
    if not zhihu.available(token):
        from ..auth import fail
        fail(503, "zhihu_not_configured", "后端没有配置知乎 Access Secret（config.env 的 ZHIHU_ACCESS_SECRET），也没有收到你的知乎 Token")

    def sources() -> list:
        try:
            return [{"title": f"知乎 · {item['title']}", "url": item["url"]} for item in zhihu.search(query, 4, token=token)]
        except zhihu.ZhihuError:
            return [{"title": "知乎直答", "url": "https://zhida.zhihu.com/"}]

    def events():
        try:
            for piece in zhihu.zhida_stream(messages, model, token=token):
                yield "data: " + json.dumps({"delta": piece}, ensure_ascii=False) + "\n\n"
        except zhihu.ZhihuError as exc:
            yield "data: " + json.dumps({"delta": f"\n\n（{exc}）"}, ensure_ascii=False) + "\n\n"
        yield "data: " + json.dumps({"sources": sources()}, ensure_ascii=False) + "\n\n"
        yield "data: [DONE]\n\n"

    if body.stream:
        return StreamingResponse(events(), media_type="text/event-stream",
                                 headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})
    try:
        answer = "".join(zhihu.zhida_stream(messages, model, token=token))
    except zhihu.ZhihuError as exc:
        return JSONResponse({"error": "zhihu_unavailable", "message": str(exc)}, status_code=exc.status or 502)
    return JSONResponse({"reply": answer, "sources": sources()})


def _handle(body: ChatRequest, scene: str, zhihu_token: Optional[str] = None):
    from ..auth import fail
    from ..services import llm as llm_service

    error = _validate(body)
    if error:
        messages = {
            "empty_message": ("消息不能为空", 400),
            "message_too_long": (f"消息最长 {MAX_MESSAGE_CHARS} 个字符", 400),
            "invalid_market": ("market 只能是 vn 或 my", 400),
            "invalid_mode": ("mode 只能是 b2b 或 b2c", 400),
        }
        text, code = messages[error]
        fail(code, error, text)

    # 知乎直答：用访客自己的知乎 Token（请求头），没有就用后端配置的 Access Secret（services/zhihu.py）。
    if str(body.llm.get("provider", "")).strip().lower() == "zhida":
        return _zhida(body, zhihu_token)

    llm_service.validate_llm(body.llm)
    hits = _retrieve(body)

    if body.llm.get("provider") and body.llm.get("key"):
        # 用户自带 Key：知识库材料作为上下文，让大模型生成真回答（出错时 Key 不出现在任何报错里）。
        system, user_prompt = llm_service.build_prompt(body.message, hits, body.context.model_dump())
        answer = llm_service.generate(body.llm, system, user_prompt)
        sources = [{"title": f"{hit['file']} · {hit['loc']}", "url": ""} for hit in hits]
        return JSONResponse({"reply": answer, "sources": sources})

    # skill 服务（Agent）：AGENT_MODE=http 时由它组织回答（skill 同学的补丁 1）。
    # 放在用户自带 Key 之后：用户选了自己的模型，就用他的模型。skill 不可用时退回模板回答。
    if os.environ.get("AGENT_MODE", AGENT_MODE).strip().lower() == "http":
        try:
            agent_out = get_agent_client().chat({
                "region_code": body.context.market,
                "region_name": REGION_NAMES.get(body.context.market, ""),
                "mode": "to_c" if body.context.mode == "b2c" else "to_b",
                "seller_country": ORIGIN_NAMES.get(body.context.origin, body.context.origin),
                "language": body.context.lang,
                "message": body.message,
                "history": body.history,
            })
            agent_sources = agent_out.get("sources") or [
                {"title": f"{hit['file']} · {hit['loc']}", "url": ""} for hit in hits
            ]
            if body.stream:
                return StreamingResponse(
                    _sse(agent_out["answer"], agent_sources),
                    media_type="text/event-stream",
                    headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
                )
            return JSONResponse({"reply": agent_out["answer"], "sources": agent_sources})
        except (AgentError, RuntimeError) as exc:
            print(f"[chat] skill 服务不可用，退回模板回答：{exc}", file=sys.stderr)

    answer, sources = generate_answer(body, hits)

    if body.stream:
        return StreamingResponse(
            _sse(answer, sources),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )
    return JSONResponse({"reply": answer, "sources": sources})


@router.post("/chat")
def advisor_chat(body: ChatRequest, x_zhihu_token: Optional[str] = Header(None, alias="X-Zhihu-Token")):
    """AI 顾问（主对话 + 页面内嵌快问）。不需要登录；目前不计费。"""
    if body.context.scene not in ("advisor", "quick", "support", ""):
        body.context.scene = "advisor"
    return _handle(body, body.context.scene or "advisor", x_zhihu_token)


@router.post("/support/chat")
def support_chat(body: ChatRequest, x_zhihu_token: Optional[str] = Header(None, alias="X-Zhihu-Token")):
    """AI 客服。和顾问同一个知识库，只是场景标记不同。"""
    body.context.scene = "support"
    return _handle(body, "support", x_zhihu_token)
