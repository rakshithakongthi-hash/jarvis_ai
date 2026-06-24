# JARVIS AI 🤖

> **Cinematic Iron Man-inspired AI assistant** — Production-grade web app with holographic HUD, real-time streaming AI, Supabase auth, and voice input.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react) ![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=flat&logo=fastapi) ![Groq](https://img.shields.io/badge/Groq-LLM-orange?style=flat) ![Supabase](https://img.shields.io/badge/Supabase-Auth%2BDB-3ECF8E?style=flat&logo=supabase)

---

## Features

- 🎨 **Cinematic HUD UI** — Dark neon theme, glassmorphism, animated rings, pulsing AI orb
- ⚡ **Real-time streaming** — Character-by-character SSE response from Groq
- 🔐 **Supabase Auth** — Email/password auth with guest mode bypass
- 💾 **Chat history** — Persisted in Supabase with RLS security
- 🎤 **Voice input** — Web Speech API integration
- 📱 **Responsive** — Works on all screen sizes

---

## Architecture

```
frontend/  (Vite + React + Tailwind + Framer Motion)
backend/   (FastAPI + Groq API with SSE streaming)
supabase/  (Auth + PostgreSQL database)
```

---

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.11+
- A [Groq API key](https://console.groq.com) (free)
- A [Supabase project](https://app.supabase.com) (free)

---

### Step 1 — Supabase Setup

1. Create a new project at [app.supabase.com](https://app.supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase_schema.sql`
3. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon/public` key

---

### Step 2 — Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env   # Windows
cp .env.example .env     # Mac/Linux
```

Edit `backend/.env`:
```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
```

Start the backend:
```bash
uvicorn main:app --reload --port 8000
```

Backend runs at: `http://localhost:8000`
API docs at: `http://localhost:8000/docs`

---

### Step 3 — Frontend Setup

```bash
cd frontend

# Create .env file
copy .env.example .env   # Windows
cp .env.example .env     # Mac/Linux
```

Edit `frontend/.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_API_URL=http://localhost:8000
```

Start the frontend:
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Project Structure

```
jarvis_ai/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthModal.jsx      # Login / Signup modal
│   │   │   ├── Chat.jsx           # Streaming chat interface
│   │   │   ├── Dashboard.jsx      # Main layout + page routing
│   │   │   ├── JarvisCore.jsx     # Animated AI orb + rings
│   │   │   ├── RightPanel.jsx     # Clock, widgets, quick links
│   │   │   └── Sidebar.jsx        # Navigation sidebar
│   │   ├── hooks/
│   │   │   └── useVoice.js        # Web Speech API hook
│   │   ├── lib/
│   │   │   └── supabase.js        # Supabase client
│   │   ├── store/
│   │   │   └── useStore.js        # Zustand global store
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/
│   ├── main.py                    # FastAPI app
│   ├── routes/
│   │   └── chat.py                # POST /api/chat (SSE)
│   ├── services/
│   │   └── groq_service.py        # Groq API integration
│   ├── requirements.txt
│   └── .env.example
│
├── supabase_schema.sql            # Database setup SQL
└── README.md
```

---

## API Reference

### `POST /api/chat`

**Request body:**
```json
{
  "messages": [
    { "role": "user", "content": "Hello JARVIS" }
  ]
}
```

**Response:** `text/event-stream` (SSE)
```
data: {"content": "Good", "done": false}
data: {"content": " evening", "done": false}
data: {"content": "", "done": true}
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `GROQ_API_KEY` | Groq API key from console.groq.com | ✅ |
| `GROQ_MODEL` | Model ID (default: `llama-3.3-70b-versatile`) | Optional |

### Frontend (`frontend/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL | ✅ |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key | ✅ |
| `VITE_API_URL` | Backend URL (default: `http://localhost:8000`) | Optional |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| State | Zustand |
| Backend | FastAPI (Python) |
| AI Model | Groq — `llama-3.3-70b-versatile` |
| Auth + DB | Supabase |
| Icons | Lucide React |
| Voice | Web Speech API |

---

## License

MIT — Build something great with JARVIS.
