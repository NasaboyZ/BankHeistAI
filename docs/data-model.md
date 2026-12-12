# Relational model — PostgreSQL
All IDs UUID unless specified; timestamps UTC timestamptz, server defaults; required unless nullable marked ?. Use enums/check constraints; all FKs indexed. Immutable mission versions. Use migration files; no create_all in production. Monetary values integer minor units CHF, no float. User IDs never inferred from request payload.
```mermaid
erDiagram
 USERS ||--o| PLAYERS : owns
 USERS ||--o{ AUTH_SESSIONS : authenticates
 USERS ||--o{ USER_ROLES : has
 ROLES ||--o{ USER_ROLES : grants
 MISSIONS ||--o{ MISSION_VERSIONS : publishes
 MISSION_VERSIONS ||--o{ CHAPTERS : defines
 MISSION_VERSIONS ||--o{ CASE_TEMPLATES : defines
 PLAYERS ||--o{ GAME_SESSIONS : plays
 MISSION_VERSIONS ||--o{ GAME_SESSIONS : pins
 GAME_SESSIONS ||--o{ CHAPTER_PROGRESS : tracks
 CHAPTERS ||--o{ CHAPTER_PROGRESS : references
 GAME_SESSIONS ||--o{ CASE_INSTANCES : contains
 CASE_TEMPLATES ||--o{ CASE_INSTANCES : instantiates
 CASE_INSTANCES ||--o{ CONVERSATIONS : contains
 CONVERSATIONS ||--o{ MESSAGES : records
 CONVERSATIONS ||--o{ SUPERVISOR_ACTIONS : receives
 GAME_SESSIONS ||--o{ GAME_EVENTS : records
```

| Table | Fields (PK id unless specified) | Constraints |
|---|---|---|
| users | id, issuer text, subject text, email text?, email_verified_at?, status, created_at, updated_at | unique issuer+subject; status ACTIVE/SUSPENDED/DEACTIVATED |
| roles | id, name | unique name PLAYER/DEVELOPER/ADMIN |
| user_roles | user_id, role_id, granted_at | composite PK; FK both |
| auth_sessions (if opaque app sessions) | id, user_id, token_digest, created_at, expires_at, revoked_at?, last_seen_at | unique digest; no plaintext tokens |
| players | id, user_id, codename varchar32, avatar_key?, onboarding_completed_at?, created_at, updated_at | unique user_id; codename 2–32 trimmed |
| missions | id, slug, title, description, publication_status, created_at | unique slug |
| mission_versions | id, mission_id, version_number int, config jsonb, content_hash, published_at?, created_at | unique mission_id+version_number; published immutable |
| chapters | id, mission_version_id, key, ordinal int, title, unlock_rule jsonb | unique version+key and version+ordinal |
| case_templates | id, mission_version_id, chapter_id, key, public_title, scenario jsonb | unique version+key; chapter belongs to version |
| game_sessions | id, player_id, mission_version_id, current_chapter_id?, status, score int, revision int, started_at, last_activity_at, completed_at?, active_seconds int | revision >=0; score >=0; chapter belongs to version |
| chapter_progress | session_id, chapter_id, status, unlocked_at?, completed_at? | composite PK; chapter belongs to session version |
| case_instances | id, session_id, case_template_id, status, risk_level, scenario_cursor, resolution jsonb?, opened_at?, resolved_at? | unique session+template for M1; template belongs to version |
| conversations | id, case_instance_id, channel, status, control_mode, revision int, started_at, ended_at? | channel CHAT/VOICE; AI/HUMAN; revision >=0 |
| messages | id, conversation_id, sender_role, content text, sequence_number int, metadata jsonb, created_at | unique conversation+sequence; positive sequence; ORM attribute metadata_ if needed |
| supervisor_actions | id, conversation_id, actor_player_id, action_type, payload jsonb, status, idempotency_key, request_hash, created_at, executed_at?, response_snapshot jsonb? | unique conversation+idempotency_key; actor owns session |
| game_events | id, session_id, sequence_number, event_type, payload jsonb, created_at | unique session+sequence; append only |

Cross-version and cross-owner integrity: use composite unique keys/FKs where practical, otherwise validated transactional invariants with explicit integration tests; document which approach. FK delete policy: published templates restrict deletion while referenced; player-owned runs cascade through children on approved deletion; role mapping cascade; no orphan events. Index player+last_activity, session+status, case+status, conversation+sequence. One active run per player+mission version for M1 via partial unique index or transactional rule; multiple completed runs allowed. Avoid storing derived stats; query snapshots/aggregates. Later evidence_items/session, evidence_links/session with both endpoints same session; hypothesis submissions. Later voice clips separate consent-controlled storage. No actual bank accounts.

## Seed and migration
Author scenario JSON → schema validation → immutable version hash → transactional seed (idempotent, refuses content change under same version). Migration sequence identity → mission definitions → gameplay → events/actions. Seed only fictional records; never ship solution keys in public API. Test migration from empty DB and seed twice. Use DB transaction per command and row lock or optimistic conditional update; persist state + event + action result together. Idempotency key replay same payload returns saved result; different payload returns 409.
