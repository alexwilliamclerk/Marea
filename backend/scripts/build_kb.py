"""
构建知识库索引：抽取 kb_source 里的调研资料 → 分块 → TF-IDF 向量化 → data/kb_index.json。

用法（backend 目录下）：
    .venv\\Scripts\\python scripts\\build_kb.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.services import kb  # noqa: E402


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    stats = kb.build_index()
    print(f"索引构建完成：{stats['n_chunks']} 个分块，来自 {len(stats['files'])} 个文件")
    for name in stats["files"]:
        print("  -", name)
    detail = kb.status()
    print("按地区：", detail.get("by_region"))
    # 抽查一条检索，确认能查到东西
    hits = kb.search("工业用地 租金 入住率", k=2, region="vn")
    print("抽查检索「工业用地 租金 入住率」：")
    for hit in hits:
        print(f"  [{hit['score']}] {hit['file']} · {hit['loc']}：{hit['text'][:80]}…")
    if not hits:
        print("  （没有结果——检查源文件是否为空）")


if __name__ == "__main__":
    main()
