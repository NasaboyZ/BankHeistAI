# Implementation DAG
Status source: `docs/tasks.json`. All tasks initially todo. Only start tasks whose dependencies are done; M1-02 requires explicit owner approval. Parallel lanes: design/public site and backend domain; coordinate API/types/migrations before concurrent changes.

```mermaid
flowchart TD
  QE_01["QE-01 CI/CD and software quality foundation"]
  M1_01["M1-01 Repository and tooling"]
  M1_02["M1-02 Auth decision"]
  M1_03["M1-03 Database and migrations"]
  M1_04["M1-04 Identity and authorization"]
  M1_05["M1-05 Editorial design foundation"]
  M1_06["M1-06 Public landing"]
  M1_07["M1-07 Player onboarding"]
  M1_08["M1-08 Game domain and scripted case"]
  M1_09["M1-09 Game API and supervisor actions"]
  M1_10["M1-10 Play Page dashboard"]
  M1_11["M1-11 Briefing and Operations"]
  M1_12["M1-12 Results and recovery"]
  M1_13["M1-13 CI and release checks"]
  M1_01 --> M1_03
  M1_02 --> M1_03
  M1_03 --> M1_04
  M1_01 --> M1_05
  M1_05 --> M1_06
  M1_04 --> M1_07
  M1_05 --> M1_07
  M1_03 --> M1_08
  M1_04 --> M1_09
  M1_08 --> M1_09
  M1_07 --> M1_10
  M1_09 --> M1_10
  M1_09 --> M1_11
  M1_07 --> M1_11
  M1_10 --> M1_12
  M1_11 --> M1_12
  M1_06 --> M1_13
  M1_12 --> M1_13
```

QE-01 is an independent repository-quality task. It does not unlock gameplay tasks and does not create a cycle with M1-13; M1-13 remains the application release-check task gated by the playable product.

| ID | Deliverable | Dependencies | Acceptance |
|---|---|---|---|
| QE-01 | CI/CD and software quality foundation | — | Reproducible frontend/backend checks, security automation, deployment guidance and manual integration blockers are documented without secrets. |
| M1-01 | Repository and tooling | — | Web/API run; health endpoints; lockfiles; DB reachable. |
| M1-02 | Auth decision | — | Owner approves provider; token/session flow and local testing documented. |
| M1-03 | Database and migrations | M1-01, M1-02 | Fresh PostgreSQL migrates; seed twice; uniqueness and FK checks pass. |
| M1-04 | Identity and authorization | M1-03 | OIDC flow or explicitly test-only adapter; role and isolation tests; real provider smoke required before public release. |
| M1-05 | Editorial design foundation | M1-01 | Tokens, responsive frame/divider/CTA, focus and reduced motion reviewed. |
| M1-06 | Public landing | M1-05 | Eight sections in approved order; legal framing, responsive layout, no false feature claims. |
| M1-07 | Player onboarding | M1-04, M1-05 | One player per user; validation; idempotent completion; E2E. |
| M1-08 | Game domain and scripted case | M1-03 | Versioned scenario; transition and scripted provider unit tests pass. |
| M1-09 | Game API and supervisor actions | M1-04, M1-08 | Owner isolation; revision, idempotency and atomic events; valid/invalid paths tested. |
| M1-10 | Play Page dashboard | M1-07, M1-09 | Nine stats with correct empty states, last-run spotlight, resume, filters, expandable log. |
| M1-11 | Briefing and Operations | M1-09, M1-07 | First chat, clarification, takeover, human reply, return and resolution wired to API. |
| M1-12 | Results and recovery | M1-10, M1-11 | Results persisted; reload and second login resume correctly; conflicts recover. |
| M1-13 | CI and release checks | M1-06, M1-12 | Actual lint/typecheck/build/integration/E2E evidence; review privacy/auth; blockers documented. |

First ready tasks: M1-01 and M1-02. M1-05 and M1-06 can proceed without cloud auth. Use worktrees if parallel; never edit same migration heads or lockfile concurrently. No status advances without tests. A blocked task cannot satisfy dependencies. M1 does not depend on external AI services.
