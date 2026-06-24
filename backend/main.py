"""
JARVIS AI Backend - FastAPI Server
Proxies chat requests to Groq API with SSE streaming
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.chat import router as chat_router

app = FastAPI(
    title="JARVIS AI Backend",
    description="Cinematic AI assistant backend powered by Groq",
    version="1.0.0",
)

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")


@app.get("/")
async def root():
    return {"status": "JARVIS AI Backend Online", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"status": "ok"}
