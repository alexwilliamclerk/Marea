"""Rebuild the knowledge base everywhere it is used, from the project root:

    python knowledge/sync.py          (Windows: python knowledge\\sync.py)

1. The backend's search index (backend/data/kb_index.json) from knowledge/sources.
   Needs the backend's own environment (backend/.venv, created on its first start), because
   indexing uses jieba. Without it this step is skipped and the existing index is kept.
2. The frontend's copy (frontend/assets/kb/kb.json), which the on-device model searches:
   the backend index plus the skill service's knowledge packs (skill/data).

The skill service reads skill/data directly; restart it after changing those files.
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BACKEND = ROOT / 'backend'


def backend_python():
    for p in (BACKEND / '.venv' / 'Scripts' / 'python.exe', BACKEND / '.venv' / 'bin' / 'python'):
        if p.exists():
            return p
    return None


def main() -> int:
    py = backend_python()
    if py:
        print('1/2  Rebuilding the backend index from knowledge/sources …')
        subprocess.run([str(py), str(BACKEND / 'scripts' / 'build_kb.py')], cwd=BACKEND, check=True)
    else:
        print('1/2  Skipped: backend/.venv not found (start the backend once to create it). Using the existing index.')
    index = BACKEND / 'data' / 'kb_index.json'
    if not index.exists():
        print('     No backend/data/kb_index.json yet: nothing to copy to the frontend.')
        return 1
    print('2/2  Copying the knowledge base to the frontend (with the skill packs) …')
    subprocess.run([sys.executable, str(ROOT / 'frontend' / 'tools' / 'export_kb.py'), str(index), str(ROOT / 'skill' / 'data')],
                   cwd=ROOT / 'frontend', check=True)
    print('Done. Restart the backend and the skill service to pick up the changes; reload the web page.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
