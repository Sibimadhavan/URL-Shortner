from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from app.routers.url import router as url_router
from app.database.redis import get_redis_client, close_redis_connection
import os

app = FastAPI(title="Mini URL Shortener", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(url_router)

frontend_path = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")
if os.path.exists(frontend_path):
    app.mount("/static", StaticFiles(directory=frontend_path), name="static")


@app.on_event("startup")
async def startup_event():
    redis_client = await get_redis_client()
    print("Connected to Redis")


@app.on_event("shutdown")
async def shutdown_event():
    await close_redis_connection()
    print("Closed Redis connection")


@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    frontend_path = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist", "index.html")
    if os.path.exists(frontend_path):
        with open(frontend_path, "r", encoding="utf-8") as file:
            content = file.read()
        return HTMLResponse(content=content)
    return HTMLResponse("<h1>Mini URL Shortener</h1><p>Visit <a href='/docs'>/docs</a> for API docs.</p>")


@app.get("/admin", response_class=HTMLResponse)
async def serve_admin(request: Request):
    return await read_root(request)
