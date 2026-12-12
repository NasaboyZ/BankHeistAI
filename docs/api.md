# API contract v1
Base `/api/v1`; authenticated endpoints require resolved user; JSON camelCase or snake_case consistently (choose snake_case for API, generated types). UUID strings, RFC3339 UTC, strict validation. Error envelope `{error:{code,message,request_id,details?}}`. 401 unauthenticated, 403 role/CSRF, 404 absent/foreign, 409 invalid state/revision/idempotency conflict, 422 validation, 429 rate limit, 503 unavailable. Never include stack traces. Auth routes depend on approved OIDC flow; do not invent custom password routes.

| Method/path | Purpose | Request / response |
|---|---|---|
| GET /health/live | process alive | 200 |
| GET /health/ready | DB reachable | 200/503 |
| GET /me | account/profile | user_id, roles, player or null |
| PUT /me/player | onboarding | codename, avatar_key? → player |
| GET /missions | published missions | id, slug, title, version_id, summary |
| GET /sessions | own runs | paginated summaries, status filter |
| POST /sessions | start | mission_version_id, idempotency_key → session |
| GET /sessions/{id} | snapshot | revision, stage, cases, conversation summaries, objectives |
| POST /sessions/{id}/commands | game transition | type, expected_revision, idempotency_key, payload → updated snapshot |
| GET /conversations/{id}/messages | transcript | after_sequence?, limit → ordered messages |
| POST /conversations/{id}/actions | supervisor command | action_type, expected_revision, idempotency_key, payload → action result + revisions |
| GET /sessions/{id}/events | ordered event replay | after_sequence, limit → events, next_cursor |
| GET /me/stats | computed player stats | counts, durations, completion rate (null if undefined) |
| GET /sessions/{id}/results | completed summary | outcome, resolved counts, feedback, actual duration |

Example action: `{ "action_type":"REQUEST_CLARIFICATION", "expected_revision":2,"idempotency_key":"<uuid>","payload":{"field":"statement_month"} }`. Validate against discriminated union, no arbitrary system prompt override. Takeover/return control require valid control mode. Resolve requires appropriate validated case objective; game session and conversation revisions updated atomically as applicable. Use stale revision 409 with current revision, client refreshes and asks user to retry; never auto-repeat irreversible commands with new key. Auth and onboarding gate all gameplay. Cursor pagination stable by sequence/time+id. Public snapshot excludes hidden scenario ground truth. Future WS `/ws/sessions/{id}` authenticates ownership, sends events with seq, reconnect after cursor; no authoritative mutation via unvalidated socket messages.
