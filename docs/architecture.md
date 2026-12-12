# Architecture and ADR baseline
## Runtime
Browser → Next.js (UI, same-origin API proxy/BFF if required for cookie/OIDC) → FastAPI modular monolith → PostgreSQL. Later external conversation/STT adapters. Single server authority, no direct browser DB access. Dev: web :3000, API :8000, DB internal Docker network or localhost-only binding for tools. Prod: TLS reverse proxy, separate secrets, least privilege. Use REST for commands and snapshots; M1 can use polling or deterministic next-turn commands; WebSocket streaming introduced when concurrency/voice requires it. Do not require Redis for single-process MVP.
```mermaid
flowchart TD
  UI[Next.js UI] --> API[FastAPI routers]
  API --> APP[Application use cases]
  APP --> DOMAIN[Game rules and state machine]
  APP --> PORT[Repository and conversation ports]
  INF[SQLAlchemy and scripted adapter] -.implements.-> PORT
  INF --> DB[(PostgreSQL)]
  AI[Future LangGraph adapter] -.implements.-> PORT
```
Dependency direction: routers → application → domain; infrastructure implements ports; composition root wires dependencies. Domain imports no ORM, HTTP, AWS or LLM libraries. Keep modules lightweight; use transaction/UoW for command handling, no unnecessary generic repositories. Modules: identity, players, missions, sessions, cases, conversations, supervisor, events; later investigation, AI, voice, evaluation.

## Repository
```
AGENTS.md
context.md
skills.md
.agents/skills/
apps/web/src/{app,components,features,lib}
apps/api/app/{main.py,core,modules}
apps/api/app/modules/<module>/{domain,application,infrastructure,api}
apps/api/{migrations,tests,pyproject.toml}
scenarios/first-shift/v1.json
docs/
infra/
.github/workflows/
compose.yaml
.env.example
```
Only create directories when used. Shared OpenAPI contract via generated TS client or explicit typed wrapper; no manually divergent schemas. No shared Python/TS domain implementation; frontend displays server states.

## ADRs
ADR-001 monorepo + modular monolith (accepted baseline). ADR-002 PostgreSQL current-state tables + append-only audit events, not event sourcing. ADR-003 deterministic scenario rules, provider adapter for dialogue; LLM cannot alter scoring. ADR-004 full account selected; managed OIDC/Cognito proposed, approval gate before wiring provider. ADR-005 mission versions immutable; JSON authored scenarios validated and seeded into relational templates; avoid two editable sources of truth. ADR-006 same-origin authenticated browser calls; explicit CSRF defense and ownership checks. ADR-007 M1 REST only unless realtime is necessary; future websocket event replay with durable cursor. ADR-008 paper editorial design; independent original assets.
