"""分析任务：前端提交一个网址或一段文字，后端调 Agent、返回结果。不收费。"""
import json
import uuid

from fastapi import APIRouter, BackgroundTasks, Depends

from ..auth import fail
from ..db import read_conn, write_conn
from ..dependencies import current_user, require_internal
from ..schemas import AgentResultIn, AnalysisIn
from ..services.analysis_service import fail_task, finish_task, run_task
from ..util import now

router = APIRouter(prefix="/api", tags=["分析任务"])

MAX_INPUT_CHARS = 20000  # 用户提交的文字内容的上限（按序列化后的字符数算）


def _task_to_dict(row, full: bool) -> dict:
    data = {
        "task_id": row["id"],
        "region_code": row["region_code"],
        "task_type": row["task_type"],
        "target_url": row["target_url"],
        "input": json.loads(row["input_json"]) if row["input_json"] else None,
        "status": row["status"],
        "created_at": row["created_at"],
        "finished_at": row["finished_at"],
        "error": row["error"],
    }
    if full:
        data["result"] = json.loads(row["result_json"]) if row["result_json"] else None
    return data


@router.post("/analysis", status_code=202)
def create_analysis(body: AnalysisIn, user: dict = Depends(current_user), background: BackgroundTasks = None):
    """
    提交分析，返回 task_id。
    前端每 2 秒请求一次 GET /api/analysis/{task_id}，直到 status 变成 succeeded 或 failed。
    同样的内容上一次还没做完时，不会重复创建，直接返回上一次的 task_id（duplicate 为 true）。
    """
    region_code = body.region_code.strip().lower()
    target_url = body.target_url.strip()
    task_type = body.task_type.strip().lower() or "default"
    if body.mode not in ("auto", "callback"):
        fail(400, "invalid_mode", "mode 只能是 auto 或 callback")
    if target_url and (not target_url.lower().startswith(("http://", "https://")) or len(target_url) > 500):
        fail(400, "invalid_url", "网址需要以 http:// 或 https:// 开头")
    input_json = json.dumps(body.input, ensure_ascii=False) if body.input else ""
    if len(input_json) > MAX_INPUT_CHARS:
        fail(400, "input_too_large", f"提交的内容太长，最多 {MAX_INPUT_CHARS} 个字符")
    if not target_url and not input_json:
        fail(400, "empty_input", "target_url 和 input 至少要提供一个")

    with read_conn() as conn:
        region = conn.execute("SELECT code, name FROM regions WHERE code = ?", (region_code,)).fetchone()
    if region is None:
        fail(404, "region_not_found", f"没有代号为 {region_code} 的地区")

    with write_conn() as conn:
        duplicate = conn.execute(
            """
            SELECT id FROM analysis_tasks
            WHERE user_id = ? AND status IN ('queued', 'running')
              AND region_code = ? AND task_type = ? AND target_url = ? AND COALESCE(input_json, '') = ?
            LIMIT 1
            """,
            (user["id"], region_code, task_type, target_url, input_json),
        ).fetchone()
        if duplicate is not None:
            return {
                "task_id": duplicate["id"],
                "status": "queued",
                "duplicate": True,
                "poll_url": f"/api/analysis/{duplicate['id']}",
                "poll_interval_seconds": 2,
            }

        task_id = uuid.uuid4().hex
        conn.execute(
            """
            INSERT INTO analysis_tasks (id, user_id, region_code, target_url, status, created_at, mode, task_type, input_json)
            VALUES (?, ?, ?, ?, 'queued', ?, ?, ?, ?)
            """,
            (task_id, user["id"], region_code, target_url, now(), body.mode, task_type, input_json or None),
        )

    if body.mode == "auto":
        background.add_task(run_task, task_id)
    return {
        "task_id": task_id,
        "status": "queued",
        "duplicate": False,
        "poll_url": f"/api/analysis/{task_id}",
        "poll_interval_seconds": 2,
    }


@router.get("/analysis")
def list_analysis(user: dict = Depends(current_user)):
    """我的分析记录，最新的 50 条，不含结果正文。"""
    with read_conn() as conn:
        rows = conn.execute(
            "SELECT * FROM analysis_tasks WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
            (user["id"],),
        ).fetchall()
    return {"items": [_task_to_dict(row, full=False) for row in rows]}


@router.get("/analysis/{task_id}")
def get_analysis(task_id: str, user: dict = Depends(current_user)):
    """查单个任务的状态和结果。"""
    with read_conn() as conn:
        row = conn.execute("SELECT * FROM analysis_tasks WHERE id = ?", (task_id,)).fetchone()
    if row is None:
        fail(404, "task_not_found", "任务不存在")
    if row["user_id"] != user["id"]:
        fail(403, "forbidden", "这不是你的任务")
    return _task_to_dict(row, full=True)


@router.post("/internal/analysis/{task_id}/result")
def post_result(task_id: str, body: AgentResultIn, _: None = Depends(require_internal)):
    """
    给同学的 Agent 系统回调用：任务是用 mode=callback 创建时，Agent 做完后把结果发到这里。
    需要请求头 X-Internal-Token。
    """
    if body.status == "succeeded" and body.result is not None:
        finish_task(task_id, body.result)
    else:
        fail_task(task_id, body.error or "Agent 返回失败")
    with read_conn() as conn:
        row = conn.execute("SELECT status FROM analysis_tasks WHERE id = ?", (task_id,)).fetchone()
    return {"task_id": task_id, "status": row["status"] if row else None}
