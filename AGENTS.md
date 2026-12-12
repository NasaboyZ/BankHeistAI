# Bank Heist AI — repository instructions
Read context.md, docs/architecture.md and docs/task-graph.md before implementation. Read the task-specific documents listed in the graph. Use skills.md as index; discover executable skills in .agents/skills/*/SKILL.md.
- Implement one ready task at a time; respect dependencies, report changed files and actual test results, update task status only when acceptance criteria pass. Do not invent passing tests. Parallel tasks must have disjoint file ownership or coordinate shared contracts first.
- Existing repository is authoritative for installed versions; inspect before scaffolding. Do not overwrite user work. Use lockfiles, explicit versions and migrations. No destructive commands, paid cloud provisioning or secret commits without approval.
- Product: fictional defensive fraud investigation browser game. Never connect to real banks or ask for banking credentials. Use synthetic scenario data only.
- Backend owns game state, authorization, transitions and outcomes. Frontend never writes authoritative state directly. Modular monolith, domain independent of frameworks; no microservices for M1.
- Auth decision is provisional: see docs/auth.md; do not implement multiple auth systems. No custom password handling unless separately approved.
- UI: light editorial paper aesthetic, original artwork, accessible contrast, German Swiss spelling, no dark default. Apply UX-writing skill; clarity overrides jokes in safety, auth and errors.
- Run targeted tests then lint/typecheck/build as relevant. Document commands that actually ran. Never claim deployment or measured AI quality without evidence.
- Scope: M1 first playable shift; no real LLM, RAG or voice service required. Keep provider interfaces ready for later phases.

## Code Review Rules

Review every change for the following repository-specific risks:

- Keep authoritative game state, authorization, ownership checks and transitions in FastAPI; the browser must not write state directly.
- Check API contracts, error responses, idempotency, optimistic-concurrency revisions and transaction boundaries when commands or persistence change.
- Require tests for new branches and invalid paths, including authorization failures, race conditions and rollback behaviour where applicable.
- Reject duplicated domain rules, scenario truth in the API, framework imports in domain code and unnecessary services or abstractions.
- Treat credentials, real banking data, production endpoints and untrusted pull-request secrets as security defects.
- Preserve WebSocket safety and cancellation semantics when realtime code is introduced.
- Confirm migrations are reversible or safely forward-compatible, and that deployment order is documented.

Automatic Codex GitHub reviews are prepared through the repository review workflow and pull-request checklist. They are advisory: a maintainer remains responsible for approving architectural, security and release decisions. Configure the Codex GitHub integration and repository secrets manually; this repository does not contain credentials.
