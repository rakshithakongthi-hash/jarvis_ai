"""
Chat route — SSE streaming endpoint
Receives messages, calls Groq API, streams back responses
"""

import json
import asyncio
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List, Optional
from services.groq_service import stream_groq_response

router = APIRouter()


class Message(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    messages: List[Message]
    conversation_id: Optional[str] = None


@router.post("/chat")
async def chat(request: ChatRequest):
    """
    SSE streaming chat endpoint.
    Accepts conversation history and streams Groq response.
    """
    if not request.messages:
        raise HTTPException(status_code=400, detail="No messages provided")

    async def event_stream():
        try:
            async for chunk in stream_groq_response(request.messages):
                data = json.dumps({"content": chunk, "done": False})
                yield f"data: {data}\n\n"
            # Signal completion
            yield f"data: {json.dumps({'content': '', 'done': True})}\n\n"
        except Exception as e:
            error_data = json.dumps({"error": str(e), "done": True})
            yield f"data: {error_data}\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
