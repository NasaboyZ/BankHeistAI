# Deployment readiness

## Frontend

Deploy `apps/web` to Vercel with `apps/web` as the project Root Directory. The existing Next.js standalone output is suitable for a managed Next.js deployment. Configure only non-secret public values with `NEXT_PUBLIC_`; keep API URLs, OIDC secrets and session secrets server-side. Preview deployments must use synthetic data and a test-only auth path.

## API

FastAPI remains independently deployable behind TLS. The deployment must expose `/health`, provide a PostgreSQL `DATABASE_URL`, run one process per instance with a supported ASGI server, and preserve WebSocket upgrade/timeout settings when realtime features are introduced. Migrations must run as an explicit release step before application traffic is switched; never run destructive resets in deployment.

## Release checklist

1. Build and test the exact lockfile revisions.
2. Apply forward-compatible database migrations and verify `/health` and `/health/db`.
3. Run a smoke test against the preview or staging URL using synthetic data.
4. Promote the frontend and API independently, then repeat health and WebSocket smoke tests when applicable.
5. Confirm rollback procedure, backups, secret rotation and privacy/legal review.

No provider, paid resource or deployment has been provisioned by this task. Vercel project settings, API hosting, DNS/TLS, database, secrets and migration credentials require manual operator setup.
