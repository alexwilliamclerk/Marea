"""对接同学的 Agent 系统。同学的接口定了之后，只需要改 HttpAgentClient.run 这一个方法。"""
from typing import Optional
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request

from ..config import (
    AGENT_MODE,
    AGENT_TIMEOUT_SECONDS,
    AGENT_URL,
    INTERNAL_TOKEN,
    PUBLIC_BASE_URL,
)

LOOPBACK_HOSTS = ("127.0.0.1", "localhost", "::1")


class AgentError(Exception):
    """Agent 调用失败。"""


class AgentClient:
    def run(self, task: dict) -> dict:
        """输入任务信息，返回分析结果（一个字典）。失败时抛 AgentError。"""
        raise NotImplementedError

    def chat(self, payload: dict) -> dict:
        """AI 顾问聊天：输入语境和消息，返回 {"answer", "sources"}。失败时抛 AgentError。"""
        raise NotImplementedError


def build_agent_input(task: dict) -> dict:
    """把用户提交的内容整理成发给 Agent 的 input。"""
    agent_input = {}
    if task.get("target_url"):
        agent_input["target_url"] = task["target_url"]
    agent_input.update(task.get("input") or {})
    return agent_input


class MockAgentClient(AgentClient):
    """模拟实现：等 3 秒，返回一份示例报告。只为把流程跑通，内容不是真实分析。"""

    def run(self, task: dict) -> dict:
        time.sleep(3)
        region_name = task.get("region_name") or task["region_code"]
        if task.get("target_url"):
            subject = f"针对 {task['target_url']}"
        else:
            subject = "针对你提交的内容"
        return {
            "summary": (
                f"这是演示用的示例报告：{subject}在{region_name}市场的分析"
                f"（能力：{task.get('task_type') or 'default'}）。接入真实 Agent 后，这里会替换成分析结果。"
            ),
            "sections": [
                {"key": "market", "title": f"{region_name}市场要点", "items": ["（示例）待接入真实 Agent 后生成"]},
                {"key": "suggestions", "title": "建议动作", "items": ["（示例）待接入真实 Agent 后生成"]},
                {"key": "risks", "title": "注意事项", "items": ["（示例）待接入真实 Agent 后生成"]},
            ],
            "sources": [],
            "disclaimer": "示例结果，未接入真实 Agent",
        }

    def chat(self, payload: dict) -> dict:
        """模拟实现：返回一段示例回答。接入真实 Agent 后替换。"""
        region_name = payload.get("region_name") or payload.get("region_code", "")
        mode_text = "To C" if payload.get("mode") == "to_c" else "To B"
        seller = f"，卖家来自{payload['seller_country']}" if payload.get("seller_country") else ""
        preview = payload["message"][:60] + ("…" if len(payload["message"]) > 60 else "")
        return {
            "answer": (
                f"（示例回答）你问的是「{preview}」。当前语境：{region_name} · {mode_text}{seller}。"
                "接入真实 Agent 后，这里会替换为基于团队知识库（底表、政策报告、风险清单）的回答。"
            ),
            "sources": [],
            "disclaimer": "示例回答，未接入真实 Agent。",
        }


class HttpAgentClient(AgentClient):
    """
    调用同学的 Agent 服务。下面这个请求和返回的格式是“提案”，需要和同学确认后再改。

    发给 Agent 的请求体：
        {"task_id": "...", "task_type": "inquiry",
         "region": {"code": "vn", "name": "越南"},
         "input": {"target_url": "https://...", ...其它用户输入},
         "callback_url": "..."}
    期望 Agent 返回：
        {"status": "succeeded", "result": {...}, "error": null}
    """

    def __init__(self, url: str, timeout: int):
        self.url = url
        self.timeout = timeout

    def _open(self, request):
        """Agent 和后端通常在同一台机器，这时不走系统代理。"""
        host = urllib.parse.urlsplit(self.url).hostname or ""
        handlers = [urllib.request.ProxyHandler({})] if host in LOOPBACK_HOSTS else []
        return urllib.request.build_opener(*handlers).open(request, timeout=self.timeout)

    def run(self, task: dict) -> dict:
        # load_task 返回的是 analysis_tasks 的行字典，主键列名是 id；两个键名都兼容（skill 同学的补丁 2）。
        task_id = task.get("task_id") or task.get("id")
        payload = {
            "task_id": task_id,
            "task_type": task.get("task_type") or "default",
            "region": {"code": task["region_code"], "name": task.get("region_name") or ""},
            "input": build_agent_input(task),
            "callback_url": f"{PUBLIC_BASE_URL}/api/internal/analysis/{task_id}/result",
        }
        request = urllib.request.Request(
            self.url,
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            method="POST",
            headers={
                "Content-Type": "application/json",
                "X-Internal-Token": INTERNAL_TOKEN,
            },
        )
        try:
            with self._open(request) as response:
                body = json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            raise AgentError(f"Agent 服务返回 HTTP {exc.code}") from exc
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            raise AgentError(f"连不上 Agent 服务：{exc}") from exc
        except ValueError as exc:
            raise AgentError("Agent 服务返回的不是合法 JSON") from exc

        if not isinstance(body, dict):
            raise AgentError("Agent 服务返回的格式不对")
        if body.get("status") != "succeeded" or not isinstance(body.get("result"), dict):
            raise AgentError(body.get("error") or "Agent 返回失败")
        return body["result"]

    def chat(self, payload: dict) -> dict:
        """
        与 Agent 的聊天接口。下面这个格式是“提案”，需要和同学确认后再改：
        向同一个 AGENT_URL 发送，用 type 字段区分聊天和分析。
        """
        body = {
            "type": "chat",
            "region": {"code": payload.get("region_code"), "name": payload.get("region_name") or ""},
            "mode": payload.get("mode") or "to_b",
            "seller_country": payload.get("seller_country") or "",
            "language": payload.get("language") or "zh",
            "message": payload["message"],
            "history": payload.get("history") or [],
        }
        request = urllib.request.Request(
            self.url,
            data=json.dumps(body, ensure_ascii=False).encode("utf-8"),
            method="POST",
            headers={
                "Content-Type": "application/json",
                "X-Internal-Token": INTERNAL_TOKEN,
            },
        )
        try:
            with self._open(request) as response:
                data = json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            raise AgentError(f"Agent 服务返回 HTTP {exc.code}") from exc
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            raise AgentError(f"连不上 Agent 服务：{exc}") from exc
        except ValueError as exc:
            raise AgentError("Agent 服务返回的不是合法 JSON") from exc

        if not isinstance(data, dict) or not isinstance(data.get("answer"), str):
            raise AgentError("Agent 返回的格式不对（期望包含 answer 字段）")
        sources = data.get("sources") if isinstance(data.get("sources"), list) else []
        return {"answer": data["answer"], "sources": sources}


_client: Optional[AgentClient] = None


def get_agent_client() -> AgentClient:
    global _client
    if _client is None:
        mode = os.environ.get("AGENT_MODE", AGENT_MODE).strip().lower()
        if mode == "http":
            url = os.environ.get("AGENT_URL", AGENT_URL).strip()
            if not url:
                raise RuntimeError("AGENT_MODE=http 时必须配置 AGENT_URL")
            _client = HttpAgentClient(url, AGENT_TIMEOUT_SECONDS)
        else:
            _client = MockAgentClient()
    return _client
