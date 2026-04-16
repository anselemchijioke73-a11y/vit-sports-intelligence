# VIT Sports Intelligence Network

## Overview
A full-stack sports prediction platform combining a 12-model ML ensemble with AI insights for football match predictions, CLV tracking, and bankroll management.

## Architecture
- **Backend**: FastAPI (Python 3.11) on port 5000 — serves both the API and the built React frontend
- **Frontend**: React 19 + Vite, built to `frontend/dist/` and served as static files by FastAPI
- **Database**: SQLite (local) / PostgreSQL (production) via SQLAlchemy async
- **Background Tasks**: Celery + Redis (optional; auto-settle and model accountability run as async loops)

## Running the App
The workflow `Start application` runs `python main.py` on port 5000.

## Key Files
- `main.py` — FastAPI entry point; lifespan, routes, static file serving
- `frontend/` — Vite + React project; `npm run build` outputs to `frontend/dist/`
- `requirements.txt` — Python dependencies
- `app/` — API routes, services, DB models, middleware
- `services/ml_service/` — 12-model ML ensemble

## Frontend Build
```bash
cd frontend && npm install && npm run build
```

## Environment Variables (optional)
See `.env.example` for available keys:
- `FOOTBALL_DATA_API_KEY` — enables live fixture fetching and auto-settlement
- `THE_ODDS_API_KEY` — enables odds comparison
- `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` — enables Telegram alerts
- `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `GROK_API_KEY` — enables AI match insights

## Known Bugs Fixed
- `frontend/src/AnalyticsPanel.jsx` line 75-76: two lines were corrupted/interleaved — `export default function AnalyticsPanel` and `const { theme } = useTheme()` were garbled together.
