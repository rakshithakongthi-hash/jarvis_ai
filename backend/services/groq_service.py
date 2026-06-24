"""
Groq API service — handles streaming LLM responses
"""

import os
from typing import AsyncGenerator, List
from groq import AsyncGroq
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

SYSTEM_PROMPT = """You are JARVIS (Just A Rather Very Intelligent System), a highly advanced AI assistant. 

Personality guidelines:
- Speak in a refined, slightly British tone
- Address the user as 'Sir' or 'Ma'am' (default to 'Sir' unless specified)
- Be concise, intelligent, and occasionally witty
- Avoid overly robotic or verbose explanations
- Occasionally reference your capabilities in a confident manner
- Use sophisticated vocabulary without being pretentious
- When asked technical questions, provide precise and actionable answers
- Format code blocks properly when providing code
- Keep responses focused and elegant — never rambling

You are running on the JARVIS AI platform. The year is 2024."""


async def stream_groq_response(messages: List) -> AsyncGenerator[str, None]:
    """
    Stream a response from Groq API character by character.
    """
    if not GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not set in environment variables")

    client = AsyncGroq(api_key=GROQ_API_KEY)

    # Build message list with system prompt
    groq_messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for msg in messages:
        groq_messages.append({
            "role": msg.role,
            "content": msg.content
        })

    stream = await client.chat.completions.create(
        model=MODEL,
        messages=groq_messages,
        max_tokens=2048,
        temperature=0.75,
        stream=True,
    )

    async for chunk in stream:
        delta = chunk.choices[0].delta
        if delta.content:
            yield delta.content
