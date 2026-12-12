# CI/CD

GitHub Actions runs on pull requests and pushes to `main`. The workflows use least-privilege `contents: read` permissions, cancel superseded runs, use timeouts and install from the committed `pnpm-lock.yaml` and `apps/api/uv.lock`.

`ci.yml` keeps checks independent: frontend lint, Prettier, TypeScript, Vitest coverage, production build, backend Ruff, mypy, Pytest/coverage, Bandit, pip-audit, PostgreSQL integration (when marked tests exist), migrations (when the migration directory exists), Playwright and Docker Compose validation. No job receives production or pull-request secrets.

`security.yml` runs Gitleaks and CodeQL for JavaScript/TypeScript and Python. Dependabot updates npm, Python and GitHub Actions dependencies weekly. CodeQL and Gitleaks are free GitHub features; repository administrators still need to enable the relevant security settings.

Local equivalents:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm lint && corepack pnpm --dir apps/web format:check
corepack pnpm typecheck && corepack pnpm --dir apps/web test
corepack pnpm build
cd apps/api && UV_CACHE_DIR=/tmp/bank-heist-uv-cache uv sync --locked
UV_CACHE_DIR=/tmp/bank-heist-uv-cache uv run ruff check .
UV_CACHE_DIR=/tmp/bank-heist-uv-cache uv run ruff format --check .
UV_CACHE_DIR=/tmp/bank-heist-uv-cache uv run mypy
UV_CACHE_DIR=/tmp/bank-heist-uv-cache uv run pytest --cov=app
```

The current repository has no migration directory or PostgreSQL integration tests; those jobs are intentionally explicit skips until those capabilities exist.
