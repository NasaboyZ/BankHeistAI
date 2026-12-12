# Code quality and release gates

Frontend quality is enforced with ESLint, Prettier, strict TypeScript, Vitest with V8 coverage, Next.js production builds and Playwright. Backend quality is enforced with Ruff lint/format, strict mypy, Pytest with pytest-cov, Bandit and pip-audit. The test suite uses `apps/api` as a permanent pytest import root via `pythonpath = ["."]`.

New code review must verify ownership and authorization, API compatibility, transaction and migration boundaries, race-condition handling, invalid paths and meaningful tests. Synthetic scenario data is required.

The intended SonarQube Cloud quality gate for new code is:

- zero new critical security issues;
- zero new critical maintainability issues;
- at most 3% duplication on new code;
- at least 80% coverage on new code.

SonarQube setup is not verified in this repository because no organization, project key or token was provided. A maintainer must create the project, store `SONAR_TOKEN` as an Actions secret, set the project key/organization in repository configuration, and enable the new-code quality gate. Do not commit those values.
