---
name: implement-task
description: Execute a ready task from the Bank Heist AI dependency graph with scoped changes, tests, migrations and explicit acceptance checks.
---
1. Inspect AGENTS.md, context.md, docs/task-graph.md and docs/tasks.json. Read task's referenced specs. Check working tree and dependency statuses; choose a ready task, do not skip gates.
2. State plan and owned paths; if contract change necessary update contract docs before consumers. Avoid simultaneous edits to shared contracts or migration heads.
3. Implement smallest complete change including error paths, authorization and tests. Do not add unnecessary services.
4. Run appropriate checks, record command, exit status and evidence. If a check cannot run, report blocker; do not mark done.
5. Update docs/tasks.json status only after acceptance criteria are met. Use blocked with reason if needed. Summarize changes, remaining risks, next ready task. No background promises. No credentials in logs or committed files.
