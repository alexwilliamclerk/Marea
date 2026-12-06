"""分析任务的生命周期：执行、完成、失败、重启恢复。"""
from typing import Optional
import json

from ..db import read_conn, write_conn
from ..services.agent_client import get_agent_client
from ..util import now


def load_task(task_id: str) -> Optional[dict]:
    with read_conn() as conn:
        row = conn.execute(
            """
            SELECT t.*, r.name AS region_name
            FROM analysis_tasks t LEFT JOIN regions r ON r.code = t.region_code
            WHERE t.id = ?
            """,
            (task_id,),
        ).fetchone()
    if row is None:
        return None
    task = dict(row)
    task["input"] = json.loads(task["input_json"]) if task.get("input_json") else {}
    return task


def run_task(task_id: str) -> None:
    """后台执行：调 Agent，成功存结果，失败记下原因。"""
    with write_conn() as conn:
        row = conn.execute("SELECT status FROM analysis_tasks WHERE id = ?", (task_id,)).fetchone()
        if row is None or row["status"] != "queued":
            return
        conn.execute("UPDATE analysis_tasks SET status = 'running' WHERE id = ?", (task_id,))

    task = load_task(task_id)
    try:
        result = get_agent_client().run(task)
    except Exception as exc:  # Agent 那边的任何错误都不能让后端崩掉
        fail_task(task_id, str(exc))
        return
    finish_task(task_id, result)


def finish_task(task_id: str, result: dict) -> None:
    with write_conn() as conn:
        row = conn.execute("SELECT status FROM analysis_tasks WHERE id = ?", (task_id,)).fetchone()
        if row is None or row["status"] in ("succeeded", "failed"):
            return
        conn.execute(
            "UPDATE analysis_tasks SET status = 'succeeded', result_json = ?, error = NULL, finished_at = ? WHERE id = ?",
            (json.dumps(result, ensure_ascii=False), now(), task_id),
        )


def fail_task(task_id: str, error: str) -> None:
    """标记失败，记下原因。"""
    with write_conn() as conn:
        row = conn.execute("SELECT user_id, status FROM analysis_tasks WHERE id = ?", (task_id,)).fetchone()
        if row is None or row["status"] in ("succeeded", "failed"):
            return
        conn.execute(
            "UPDATE analysis_tasks SET status = 'failed', error = ?, finished_at = ? WHERE id = ?",
            (error[:500], now(), task_id),
        )


def recover_interrupted_tasks() -> int:
    """
    后端启动时调用。后端在执行的任务是放在内存里的，进程一重启就没了：
    这些任务会永远停在“排队中/进行中”，用户一直等不到结果。
    所以启动时把它们标为失败，返回处理的数量。
    等待 Agent 回调的任务（mode = callback）不受影响，Agent 做完还会回调过来。
    """
    with read_conn() as conn:
        rows = conn.execute(
            "SELECT id FROM analysis_tasks WHERE status IN ('queued', 'running') AND mode = 'auto'"
        ).fetchall()
    for row in rows:
        fail_task(row["id"], "后端重启，任务被中断")
    return len(rows)
