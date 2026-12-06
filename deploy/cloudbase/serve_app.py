"""CloudBase Run entry: Marea's backend API and the web page (frontend/) from one origin.

The API keeps all of its routes (/api/..., /health, /docs); everything else is the static site.
The API's own "/" (a small JSON index) gives way to the web page.
"""
from pathlib import Path

from fastapi.staticfiles import StaticFiles
from starlette.routing import Route

from app.main import app

FRONTEND = Path(__file__).resolve().parents[2] / "frontend"

app.router.routes = [r for r in app.router.routes if not (isinstance(r, Route) and r.path == "/")]
app.mount("/", StaticFiles(directory=str(FRONTEND), html=True), name="frontend")
