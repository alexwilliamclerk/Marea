"""
测试“后端重启后，被中断的任务自动标为失败”。直接测代码，不需要启动后端。

用法：在 backend 目录下运行
    .venv\\Scripts\\python scripts\\recovery_test.py
"""
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
# 先指定一个临时的空数据库，再导入后端代码，这样不会碰到真实数据。
os.environ["DB_FILE"] = os.path.join(tempfile.mkdtemp(prefix="backend_test_"), "test.db")

from app.db import init_db, read_conn, write_conn  # noqa: E402
from app.routers.auth import _create_user  # noqa: E402
from app.services.analysis_service import recover_interrupted_tasks  # noqa: E402
from app.util import now  # noqa: E402


def add_task(conn, user_id, task_id, status, mode):
    conn.execute(
        "INSERT INTO analysis_tasks (id, user_id, region_code, target_url, status, created_at, mode) VALUES (?, ?, 'vn', 'https://example.com', ?, ?, ?)",
        (task_id, user_id, status, now(), mode),
    )


def main():
    init_db()
    with write_conn() as conn:
        user_id = _create_user(conn, "recovery@example.com", "test1234", "测试")
        add_task(conn, user_id, "auto-running", "running", "auto")
        add_task(conn, user_id, "auto-queued", "queued", "auto")
        add_task(conn, user_id, "callback-running", "running", "callback")

    recovered = recover_interrupted_tasks()
    # 再跑一次，不应该重复处理。
    recovered_again = recover_interrupted_tasks()

    with read_conn() as conn:
        statuses = {row["id"]: row["status"] for row in conn.execute("SELECT id, status FROM analysis_tasks").fetchall()}

    print("任务状态：", statuses)
    ok = (
        recovered == 2 and recovered_again == 0
        and statuses == {"auto-running": "failed", "auto-queued": "failed", "callback-running": "running"}
    )
    print(("通过" if ok else "失败") + "  重启后：后端自己执行的任务被标为失败，等回调的任务不受影响，重复执行不会重复处理")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main())
