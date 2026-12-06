"""
后端自测：把“注册 → 登录 → 聊天 → 知识库 → 提交分析 → 回调 → 地区页”完整走一遍。

用法：先启动后端，再在 backend 目录下运行
    .venv\\Scripts\\python scripts\\smoke_test.py
可选参数是后端地址，默认 http://127.0.0.1:8000
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000"
ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "dev-admin-token")
INTERNAL_TOKEN = os.environ.get("INTERNAL_TOKEN", "dev-internal-token")

# 本机可能开着系统代理，访问本地后端时不走代理。
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

def call_sse(path, body):
    """发一个要求 SSE 的请求，返回状态码、Content-Type 和原始文本。"""
    data = json.dumps(body).encode("utf-8")
    request = urllib.request.Request(
        BASE + path, data=data, method="POST",
        headers={"Content-Type": "application/json", "Accept": "text/event-stream"},
    )
    with opener.open(request, timeout=30) as response:
        return response.status, response.headers.get("content-type", ""), response.read().decode("utf-8")


results = []


def call(method, path, body=None, headers=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    request = urllib.request.Request(
        BASE + path, data=data, method=method,
        headers={"Content-Type": "application/json", **(headers or {})},
    )
    try:
        with opener.open(request, timeout=30) as response:
            return response.status, json.loads(response.read().decode("utf-8") or "null")
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", "replace")
        try:
            return exc.code, json.loads(raw or "null")
        except ValueError:
            # 服务器返回了非 JSON（比如 500 的纯文本），如实带回，不让测试脚本自己崩掉
            return exc.code, {"raw": raw[:200]}


def check(name, ok, detail=""):
    results.append(bool(ok))
    print(("通过  " if ok else "失败  ") + name + ("" if ok else f"   <- {detail}"))


def wait_done(headers, task_id, seconds=20):
    """轮询到任务结束，返回最后一次查到的任务内容。"""
    deadline = time.time() + seconds
    task = {}
    while time.time() < deadline:
        time.sleep(0.5)
        _, task = call("GET", f"/api/analysis/{task_id}", headers=headers)
        if (task or {}).get("status") in ("succeeded", "failed"):
            break
    return task or {}


def main():
    status, body = call("GET", "/health")
    check("健康检查", status == 200 and body.get("status") == "ok", (status, body))

    status, body = call("GET", "/api/regions")
    codes = sorted(item["code"] for item in body.get("items", []))
    check("地区列表里有越南和马来西亚", status == 200 and codes == ["my", "vn"], (status, codes))

    status, body = call("GET", "/api/regions/vn")
    check("取越南地区页完整内容", status == 200 and body.get("name") == "越南" and len(body.get("sections", [])) > 0, (status, body))

    status, body = call("GET", "/api/regions/my")
    check("取马来西亚地区页完整内容", status == 200 and body.get("name") == "马来西亚", (status, body))

    status, body = call("GET", "/api/regions/xx")
    check("不存在的地区返回 404", status == 404, (status, body))

    email = f"test{int(time.time())}@example.com"
    status, body = call("POST", "/api/auth/register", {"name": "自测用户", "company": "测试贸易", "email": email, "password": "test1234", "origin": "cn"})
    new_token = (body or {}).get("token")
    check("注册新用户（带公司和所在地）", status == 201 and bool(new_token) and (body or {}).get("user", {}).get("company") == "测试贸易" and (body or {}).get("user", {}).get("origin") == "cn", (status, body))

    status, body = call("POST", "/api/auth/register", {"email": email, "password": "test1234"})
    check("重复邮箱注册返回 409", status == 409, (status, body))

    status, body = call("POST", "/api/auth/login", {"email": "demo@example.com", "password": "demo1234"})
    token = (body or {}).get("token")
    check("演示账号登录", status == 200 and bool(token), (status, body))
    auth = {"Authorization": f"Bearer {token}"}
    new_auth = {"Authorization": f"Bearer {new_token}"}

    status, body = call("GET", "/api/auth/me")
    check("没带令牌返回 401", status == 401, (status, body))

    status, body = call("GET", "/api/auth/me", headers=auth)
    check("带令牌能查到当前用户", status == 200 and (body or {}).get("user", {}).get("email") == "demo@example.com", (status, body))

    status, body = call("POST", "/api/auth/login", {"email": "demo@example.com", "password": "wrong"})
    check("密码错误返回 401", status == 401, (status, body))

    # AI 顾问聊天（前端 Marea 的契约：message + context；默认 JSON，用 reply 字段）。
    advisor_ctx = {"scene": "advisor", "market": "vn", "mode": "b2b", "origin": "cn", "lang": "zh"}
    status, body = call("POST", "/api/chat", {"message": "在越南做电子配件，工业用地好拿吗？", "context": advisor_ctx, "stream": False})
    check(
        "AI 顾问聊天返回 reply 和带出处的 sources",
        status == 200 and isinstance((body or {}).get("reply"), str) and isinstance((body or {}).get("sources"), list) and (body or {}).get("sources"),
        (status, body),
    )

    status, body = call("POST", "/api/chat", {"message": "hi", "context": {**advisor_ctx, "market": "jp"}})
    check("聊天 market 不对返回 400", status == 400 and (body or {}).get("code") == "invalid_market", (status, body))

    status, body = call("POST", "/api/chat", {"message": "   ", "context": advisor_ctx})
    check("聊天内容为空返回 400", status == 400, (status, body))

    status, body = call("POST", "/api/support/chat", {"message": "怎么修改产品档案？", "context": {"scene": "support", "market": "vn", "mode": "b2b", "origin": "cn", "lang": "zh"}, "stream": False})
    check("AI 客服接口可用", status == 200 and isinstance((body or {}).get("reply"), str), (status, body))

    status, body = call("POST", "/api/chat", {"message": "你好", "context": advisor_ctx, "llm": {"provider": "no_such", "key": "k"}})
    check("不支持的模型厂商返回 400", status == 400 and (body or {}).get("code") == "invalid_llm_provider", (status, body))

    status, body = call("POST", "/api/chat", {"message": "你好", "context": advisor_ctx, "llm": {"provider": "deepseek", "key": "  "}})
    check("选了模型但没填 Key 返回 400", status == 400 and (body or {}).get("code") == "llm_key_missing", (status, body))

    status, ctype, raw = call_sse("/api/chat", {"message": "越南最低工资多少", "context": advisor_ctx, "stream": True})
    check(
        "流式聊天返回 SSE（delta→sources→[DONE]）",
        status == 200 and "text/event-stream" in ctype and "data:" in raw and '"delta"' in raw and '"sources"' in raw and "[DONE]" in raw,
        (status, ctype, raw[:200]),
    )

    # 知识库检索接口。
    status, body = call("GET", "/api/kb/status")
    check("知识库索引就绪", status == 200 and (body or {}).get("ready") is True and (body or {}).get("n_chunks", 0) > 100, (status, body))

    status, body = call("POST", "/api/kb/search", {"query": "清真认证 SSM", "region": "my", "k": 3})
    items = (body or {}).get("items", [])
    check("知识库检索马来西亚内容有结果且带出处", status == 200 and items and items[0].get("file") and "loc" in items[0], (status, body))

    # 知乎：状态接口总在；没配置 Access Secret 时搜索返回 503 和空列表，配置了返回结果列表。
    status, body = call("GET", "/api/zhihu/status")
    zhihu_on = (body or {}).get("enabled") is True
    check("知乎状态接口可用", status == 200 and isinstance((body or {}).get("enabled"), bool), (status, body))
    status, body = call("GET", "/api/zhihu/search?q=" + urllib.parse.quote("越南 经销商") + "&count=3")
    check("知乎搜索：" + ("返回结果" if zhihu_on else "未配置时返回 503"),
          (status == 200 and isinstance((body or {}).get("items"), list)) if zhihu_on else (status == 503 and (body or {}).get("items") == []),
          (status, body))
    # 访客自带知乎 Token（请求头 X-Zhihu-Token）：状态接口认它，但不把它返回出来。
    status, body = call("GET", "/api/zhihu/status", headers={"X-Zhihu-Token": "smoke-test-token-0001"})
    check("知乎状态接口认访客自带的 Token", status == 200 and (body or {}).get("enabled") is True
          and (body or {}).get("source") == "visitor" and "smoke-test-token" not in json.dumps(body), (status, body))
    status, body = call("GET", "/api/zhihu/status", headers={"X-Zhihu-Token": "bad token"})
    check("格式不对的知乎 Token 不算数", status == 200 and (body or {}).get("source") != "visitor", (status, body))

    # 充值、钱包已下线：这些接口不应该再存在。
    status, body = call("GET", "/api/wallet", headers=auth)
    check("钱包接口已移除（404）", status == 404, (status, body))

    status, body = call("POST", "/api/analysis", {"region_code": "xx", "target_url": "https://example.com"}, headers=auth)
    check("分析不存在的地区返回 404", status == 404, (status, body))

    status, body = call("POST", "/api/analysis", {"region_code": "vn", "target_url": "https://www.anker.com"}, headers=auth)
    task_id = (body or {}).get("task_id")
    check("提交分析（不收费）", status == 202 and bool(task_id) and "balance_cents" not in (body or {}), (status, body))

    final = wait_done(auth, task_id)
    check("轮询到分析完成并有结果", final.get("status") == "succeeded" and bool((final.get("result") or {}).get("sections")), final)

    status, body = call("GET", f"/api/analysis/{task_id}", headers=new_auth)
    check("看不到别人的任务返回 403", status == 403, (status, body))

    # 连点两次：内容一样、上一次还没做完，不应该再建一个任务。
    same = {"region_code": "vn", "target_url": "https://www.shein.com"}
    status, body = call("POST", "/api/analysis", same, headers=auth)
    first_id = (body or {}).get("task_id")
    status, dup = call("POST", "/api/analysis", same, headers=auth)
    check(
        "重复提交返回同一个任务",
        status == 202 and (dup or {}).get("task_id") == first_id and (dup or {}).get("duplicate") is True,
        (status, first_id, dup),
    )

    # to B 的输入通常是文字，比如一封询盘，不一定有网址。
    status, body = call("POST", "/api/analysis", {"region_code": "my", "task_type": "inquiry", "input": {"text": "Hello, I need 200 LED panels."}}, headers=auth)
    text_task = (body or {}).get("task_id")
    check("只传文字、不传网址也能提交分析", status == 202 and bool(text_task), (status, body))

    text_final = wait_done(auth, text_task)
    check("文字任务能完成并带回输入的类型", text_final.get("status") == "succeeded" and text_final.get("task_type") == "inquiry", text_final)

    status, body = call("POST", "/api/analysis", {"region_code": "vn"}, headers=auth)
    check("网址和文字都不传返回 400", status == 400, (status, body))

    # 回调模式：等 Agent 回调。
    status, body = call("POST", "/api/analysis", {"region_code": "my", "target_url": "https://example.com", "mode": "callback"}, headers=new_auth)
    cb_task = (body or {}).get("task_id")
    status, body = call("POST", f"/api/internal/analysis/{cb_task}/result", {"status": "succeeded", "result": {"summary": "回调测试"}}, headers=new_auth)
    check("回调不带内部令牌返回 403", status == 403, (status, body))
    status, body = call("POST", f"/api/internal/analysis/{cb_task}/result", {"status": "succeeded", "result": {"summary": "回调测试"}}, headers={"X-Internal-Token": INTERNAL_TOKEN})
    _, cb_final = call("GET", f"/api/analysis/{cb_task}", headers=new_auth)
    check("Agent 回调后任务完成", status == 200 and (cb_final or {}).get("result", {}).get("summary") == "回调测试", (status, cb_final))

    # 不收费：新用户可以接着提交，没有次数或余额限制。
    status, body = call("POST", "/api/analysis", {"region_code": "my", "target_url": "https://example.org", "mode": "callback"}, headers=new_auth)
    fail_task_id = (body or {}).get("task_id")
    check("新用户可以连续提交分析（不收费）", status == 202 and bool(fail_task_id), (status, body))
    call("POST", f"/api/internal/analysis/{fail_task_id}/result", {"status": "failed", "error": "Agent 挂了"}, headers={"X-Internal-Token": INTERNAL_TOKEN})
    _, fail_final = call("GET", f"/api/analysis/{fail_task_id}", headers=new_auth)
    check("Agent 报告失败后任务标为失败并带原因", (fail_final or {}).get("status") == "failed" and (fail_final or {}).get("error") == "Agent 挂了", fail_final)

    _, region = call("GET", "/api/regions/vn")
    payload = {key: region[key] for key in ("name", "slug", "status", "tagline", "sections", "notes", "provinces")}
    payload["provinces"] = [{"name": "北宁", "growth": "10.30%", "source": "底表 05（测试写入）"}]
    status, body = call("PUT", "/api/admin/regions/vn", payload, headers=auth)
    check("没有管理员令牌不能改地区页", status == 403, (status, body))
    status, body = call("PUT", "/api/admin/regions/vn", payload, headers={"X-Admin-Token": ADMIN_TOKEN})
    check("管理员能保存地区页内容", status == 200 and (body or {}).get("code") == "vn", (status, body))
    _, region = call("GET", "/api/regions/vn")
    check("省份字段能保存和读取", isinstance(region.get("provinces"), list) and region["provinces"] and region["provinces"][0].get("name") == "北宁", region.get("provinces"))

    print()
    print(f"共 {len(results)} 项，通过 {sum(results)} 项，失败 {len(results) - sum(results)} 项")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main())
