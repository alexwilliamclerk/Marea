"""后端入口。启动：在 backend 目录下运行  python -m uvicorn app.main:app --reload --port 8000"""
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .db import init_db
from .routers import analysis, auth, chat, kb, regions, zhihu
from .seed import seed
from .services.analysis_service import recover_interrupted_tasks


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    seed()
    recovered = recover_interrupted_tasks()
    if recovered:
        print(f"[启动] 上次运行时有 {recovered} 个任务被中断，已标为失败")
    yield


app = FastAPI(
    title="出海获客参谋 后端 API",
    version="0.1.0",
    description=(
        "给前端和 Agent 同学用的接口。带锁图标的接口需要先登录，"
        "把登录返回的 token 放在请求头 Authorization: Bearer <token> 里。"
    ),
    lifespan=lifespan,
)

# 开发阶段允许任意来源跨域，方便前端本地调试。
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(regions.router)
app.include_router(chat.router)
app.include_router(analysis.router)
app.include_router(kb.router)
app.include_router(zhihu.router)


@app.exception_handler(HTTPException)
async def http_exception_handler(_: Request, exc: HTTPException):
    """错误同时给两种格式：detail（本后端习惯）+ 顶层的 code/message（前端 Marea 读的是顶层字段）。"""
    if isinstance(exc.detail, dict):
        return JSONResponse(status_code=exc.status_code, content={
            "detail": exc.detail,
            "code": exc.detail.get("code"),
            "message": exc.detail.get("message"),
        })
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.detail, "message": str(exc.detail)})


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_: Request, exc: RequestValidationError):
    return JSONResponse(status_code=422, content={
        "detail": exc.errors()[:5],
        "code": "invalid_body",
        "message": "提交的内容格式不对",
    })


@app.get("/", tags=["其他"])
def root():
    return {"name": "出海获客参谋 后端 API", "docs": "/docs", "health": "/health"}


@app.get("/health", tags=["其他"])
def health():
    # "service" lets start-all.bat tell Marea's backend from another program on the same port.
    return {"status": "ok", "service": "marea-backend"}
