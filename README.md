# Tafakkur Studio

AI-powered animation content operating system — generate videos with AI, manage MinIO storage, publish to social platforms, and track analytics/comments.

> **Note:** Docker Postgres is published on host port **5433** to avoid clashing with a local Postgres on 5432.

## Architecture

```text
Next.js  →  Rails API (Interactors)  →  PostgreSQL / Redis / MinIO
                 │
                 ├── Sidekiq jobs
                 └── AI Service (FastAPI + LangGraph)
```

## Quick start

```bash
cp .env.example .env
docker compose up --build
```

Seed runs automatically on API boot (`db:prepare` + `db:seed`).

### Default credentials

- Email: `admin@studio.local`
- Password: `StudioAdmin123!`
- MinIO console: `minioadmin` / `minioadmin` (http://localhost:9001)

Optional: set `OPENAI_API_KEY` for real LLM text generation (otherwise mock providers are used).

## Services

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Rails API | http://localhost:3001 |
| AI Service | http://localhost:8000/health |
| MinIO API | http://localhost:9000 |
| MinIO Console | http://localhost:9001 |
| PostgreSQL | localhost:5433 |
| Redis | localhost:6379 |

## Product areas

| Area | Routes |
|------|--------|
| Videos / AI generate | `/videos`, `/videos/:id` |
| Storage | `/storage/*` |
| Social accounts | `/social` |
| Publications | `/publications` |
| Analytics | `/analytics` |
| Comments | `/comments` |

## Local hybrid (infra in Docker, apps on host)

```bash
docker compose up -d db redis minio minio-init

# Backend
cd backend && bundle install && bin/rails db:prepare db:seed
# Use 127.0.0.1 (not localhost) for AI_SERVICE_URL on macOS to avoid IPv6 issues
bin/rails server -p 3001

# Sidekiq (optional if AI_INLINE=true)
bundle exec sidekiq -C config/sidekiq.yml

# AI service
cd ai-service && pip install -r requirements.txt
PYTHONPATH=. uvicorn app.main:app --host 127.0.0.1 --port 8000

# Frontend
cd frontend && npm install && npm run dev
# Type-check: npm run typecheck
```

## Docs

- [Storage API](backend/docs/storage_api.md)

## Phase notes

- Social adapters are mock OAuth/publish/analytics/comments (real tokens later).
- AI pipeline is LangGraph: research → script → storyboard → character → image → animation → voice → subtitle → SEO.
- Set `AI_INLINE=true` (default in local `.env`) to run generation without Sidekiq.
