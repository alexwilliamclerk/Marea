"""
用户自带大模型 Key 的调用层（前端「模型与 API Key」窗口带来的 llm 字段）。

安全约定（前端 README 的要求）：
- Key 只在本次请求内使用，不写进日志、数据库、报错信息；
- Key 无效时返回 401 和一句可读的 message；网络不通等返回 502。

支持七家：openai / deepseek / moonshot / qwen / xai 走 OpenAI 兼容协议；
anthropic、google（Gemini）各用自己的协议。模型名用户没填就用每家的默认值。
没有用户的 Key 时不会走到这里（聊天走知识库模板回答）。

诚实说明：这一层没有拿真实 Key 联调过（团队手里没有各家 Key），协议按各家公开文档实现；
首次真实使用如遇报错，只需要调这里，不影响其它接口。
"""
import json
import urllib.error
import urllib.parse
import urllib.request

from ..auth import fail

# provider → (协议风格, 接口地址, 默认模型)
PROVIDERS = {
    "openai":    ("openai",    "https://api.openai.com/v1",                        "gpt-4o-mini"),
    "deepseek":  ("openai",    "https://api.deepseek.com",                          "deepseek-chat"),
    "moonshot":  ("openai",    "https://api.moonshot.cn/v1",                        "moonshot-v1-8k"),
    "qwen":      ("openai",    "https://dashscope.aliyuncs.com/compatible-mode/v1", "qwen-plus"),
    "xai":       ("openai",    "https://api.x.ai/v1",                               "grok-3-mini"),
    "anthropic": ("anthropic", "https://api.anthropic.com",                         "claude-sonnet-4-5"),
    "google":    ("gemini",    "https://generativelanguage.googleapis.com/v1beta",  "gemini-2.0-flash"),
}

TIMEOUT_SECONDS = 60
MAX_MATERIAL_CHARS = 6000


def validate_llm(llm: dict) -> None:
    """不合法直接抛 400。"""
    provider = str(llm.get("provider", "")).strip().lower()
    if not provider:
        return  # 没带 llm 字段或为空 = 用后端自己的回答方式
    if provider not in PROVIDERS:
        fail(400, "invalid_llm_provider", f"暂不支持 {provider}，支持：{'、'.join(PROVIDERS)}")
    if not str(llm.get("key", "")).strip():
        fail(400, "llm_key_missing", "选择了模型但没有填 API Key")


def build_prompt(message: str, hits: list[dict], ctx: dict) -> tuple[str, str]:
    """把语境和知识库材料拼成 (system, user) 两段提示词。材料不足时如实说，不允许编数字。"""
    REGION_NAMES = {"vn": "越南", "my": "马来西亚"}
    MODE_NAMES = {"b2b": "To B", "b2c": "To C"}
    ORIGIN_NAMES = {"us": "美国", "eu": "欧洲", "cn": "中国"}
    LANG_NAMES = {"zh": "中文", "en": "English", "es": "Español"}

    market = REGION_NAMES.get(ctx.get("market"), ctx.get("market", ""))
    mode = MODE_NAMES.get(ctx.get("mode"), "To B")
    origin = ORIGIN_NAMES.get(ctx.get("origin"), ctx.get("origin", ""))
    lang = LANG_NAMES.get(ctx.get("lang"), "中文")

    profile_lines = []
    for key, label in (("name", "产品"), ("category", "品类"), ("desc", "介绍"),
                       ("certs", "已有认证"), ("experience", "出海经验"), ("months", "计划周期"),
                       ("price", "价格定位"), ("materials", "销售资料语言"), ("supply", "供货能力"),
                       ("proof", "海外口碑"), ("service", "售后能力")):
        value = ctx.get("profile", {}).get(key)
        if value:
            profile_lines.append(f"{label}：{value}")
    # 12-01 前端新增：用户自己的售价（金额/币种/单位/报价方式）和补充说明
    profile = ctx.get("profile", {}) if isinstance(ctx.get("profile"), dict) else {}
    if profile.get("priceAmount"):
        unit = profile.get("priceUnit") or ""
        basis = {"exw": "出厂价", "fob": "FOB", "cif": "CIF", "retail": "当地零售价"}.get(profile.get("priceBasis"), profile.get("priceBasis", ""))
        profile_lines.append(f"售价：{profile['priceAmount']} {profile.get('priceCurrency', '')} / {unit}（{basis}）".replace("（）", "").replace(" /（", "（"))
    if profile.get("extra"):
        profile_lines.append(f"补充说明（用户原话，请直接回应其中提到的顾虑）：{profile['extra']}")

    materials = []
    for i, hit in enumerate(hits, 1):
        materials.append(f"[材料{i}｜出处：{hit['file']} · {hit['loc']}]\n{hit['text']}")
    materials_text = "\n\n".join(materials)[:MAX_MATERIAL_CHARS] or "（知识库中没有检索到直接相关的材料）"

    system = (
        f"你是「Marea」出海销售顾问，帮中国商家进入{market}市场，当前模式 {mode}，卖家来自{origin}。"
        "回答规则：1) 只依据给定的材料回答，材料里的数字必须原样保留并注明口径；材料里没有的信息就明说"
        "“资料中没有”，绝不编造数字或政策；2) 用序号分点，结论先行，每条关键结论后面用 [材料n] 标注依据；"
        f"3) 用{lang}回答；4) 结尾给一条“下一步建议”。"
    )
    profile_text = ("用户产品档案：" + "；".join(profile_lines)) if profile_lines else "用户还没有填写产品档案。"
    user = f"用户的问题：{message}\n\n{profile_text}\n\n——以下是知识库材料——\n{materials_text}"
    return system, user


def _post_json(url: str, payload: dict, headers: dict) -> dict:
    request = urllib.request.Request(
        url, data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        method="POST", headers={"Content-Type": "application/json", **headers},
    )
    try:
        with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            detail = exc.read().decode("utf-8", "replace")[:300]
        except Exception:
            pass
        if exc.code in (401, 403):
            fail(401, "llm_key_invalid", "模型 Key 无效或没有权限，请检查后重试")
        if exc.code == 429:
            fail(502, "llm_rate_limited", "模型服务限流了，请稍后再试")
        fail(502, "llm_error", f"模型服务返回错误（HTTP {exc.code}）")
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        fail(502, "llm_unreachable", f"连不上模型服务：{exc}")
    except ValueError:
        fail(502, "llm_bad_response", "模型服务返回的不是合法 JSON")


def _extract_text(style: str, data: dict) -> str:
    if style == "openai":
        return data["choices"][0]["message"]["content"]
    if style == "anthropic":
        parts = [block.get("text", "") for block in data.get("content", []) if isinstance(block, dict)]
        return "".join(parts)
    if style == "gemini":
        candidates = data.get("candidates", [])
        parts = candidates[0].get("content", {}).get("parts", []) if candidates else []
        return "".join(part.get("text", "") for part in parts if isinstance(part, dict))
    return ""


def generate(llm: dict, system: str, user: str) -> str:
    """调用户指定的模型，返回回答文本。出错时抛 HTTPException（Key 永远不出现在错误信息里）。"""
    provider = str(llm.get("provider")).strip().lower()
    key = str(llm.get("key")).strip()
    style, base, default_model = PROVIDERS[provider]
    model = str(llm.get("model", "")).strip() or default_model

    if style == "openai":
        url = base.rstrip("/") + "/chat/completions"
        payload = {
            "model": model,
            "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
        }
        headers = {"Authorization": f"Bearer {key}"}
        data = _post_json(url, payload, headers)
        text = _extract_text("openai", data)
    elif style == "anthropic":
        data = _post_json(
            base.rstrip("/") + "/v1/messages",
            {"model": model, "max_tokens": 2048, "system": system, "messages": [{"role": "user", "content": user}]},
            {"x-api-key": key, "anthropic-version": "2023-06-01"},
        )
        text = _extract_text("anthropic", data)
    else:  # gemini
        url = (base.rstrip("/") + "/models/" + urllib.parse.quote(model) + ":generateContent") + "?key=" + urllib.parse.quote(key)
        data = _post_json(
            url,
            {"systemInstruction": {"parts": [{"text": system}]},
             "contents": [{"role": "user", "parts": [{"text": user}]}]},
            {},
        )
        text = _extract_text("gemini", data)

    text = (text or "").strip()
    if not text:
        fail(502, "llm_empty", "模型返回了空回答，请稍后再试或换一个模型")
    return text
