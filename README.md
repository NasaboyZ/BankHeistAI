# Bank Heist AI

Fictional defensive fraud investigation simulation. All local data is synthetic; this project does not connect to real banks or request banking credentials.

## Local setup

1. Copy `.env.example` to `.env` and adjust only local values.
2. Start PostgreSQL: `docker compose up -d postgres`.
3. Start the API: `cd apps/api && uv sync && uv run uvicorn app.main:app --reload`.
4. Install and start the web app: `corepack pnpm install --frozen-lockfile && corepack pnpm --dir apps/web dev`.

Health checks are `http://localhost:8000/health`, `http://localhost:8000/health/db`, and `http://localhost:3000/api/health`.

M1-01 intentionally does not include authentication, migrations, game rules, AI providers, or production deployment.
# BankHeistAI
