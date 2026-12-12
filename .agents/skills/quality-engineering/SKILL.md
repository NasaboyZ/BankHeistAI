---
name: quality-engineering
description: Apply the Bank Heist AI repository's CI, testing, security and release-quality gates.
---

1. Inspect the current manifests, lockfiles, runtime versions and task graph before editing.
2. Preserve existing application behaviour and lockfiles; add the smallest explicit tool configuration needed.
3. Keep frontend and backend checks independently reproducible and do not expose secrets to untrusted pull requests.
4. Add tests for new branches and invalid paths; never suppress a warning or fabricate a passing integration.
5. Run the targeted checks, record exact commands and statuses, and distinguish unavailable infrastructure from verified results.
6. Update task status only after acceptance criteria pass; document manual SonarQube, GitHub, hosting and database setup separately.
