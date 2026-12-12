# CONTEXT — BANK HEIST AI / HUMAN IN COMMAND
Version 1.0 · implementation brief · 12.12.2026

## Product
Every conversation is a clue. A fictional browser investigation game: the player supervises a bank's simulated customer assistant, intervenes in conversations, gathers clues and prevents fraud. The player is a defensive analyst, never an attacker. Game and independent engineering portfolio; no real banking services or affiliation. All bank/customer/transaction data synthetic. Public copy makes this unmistakable.

## Experience
Public landing → registration/login → once-only employee onboarding (codename, fictional ID) → player dashboard → briefing → operations → first case resolution → saved progress/results. Existing players resume a saved run. Full game adds concurrent conversations, case board, voice and branching investigation. Player acts proactively: observe, direct clarification, take over, return control, save evidence, validate hypothesis, resolve. Story advances on validated discoveries; case timers may create pressure later but cannot arbitrarily unlock chapters. AI does not control game rules. M1 uses a scripted provider labelled as simulation; later a real LLM provider replaces it. No fabricated telemetry.

## Design direction
Reference: https://tabletales.crz.studio/ and https://www.crz.studio/project/table-tales . Adopt editorial rhythm, paper texture, fine double rules, ornamental SVG separators, playful card movement, large serif headings, stats bento, expandable logs. Reinterpret in original detective dossier style; no copying branded assets, illustrations, source code or exact proprietary compositions. User supplied design brief is the baseline; site crawl confirmed stats/log content and studio description, not pixel-level layout. Light default.
Palette: paper #F8F6F1, ink #1A1918, acid signal #E7F62A (existing approved Figma V2), muted frame #6B8E9B, evidence gold #C5A059, white #FFFFFF, danger #B42318. Gold/blue are supporting details, not replacement of our signal yellow. Use dark ink text on yellow. Instrument Serif (display), Inter (body), JetBrains Mono (metadata). Anton may remain only in legacy Figma references, not new default. Original SVG ornaments: diamond, double border, dotted evidence grid, case stamps. No giant dark SaaS dashboard; no generic rounded cards or glass effects. GSAP optional after core flows; avoid Three.js in M1. Respect reduced motion and keyboard.

## Public landing sequence (locked)
1 Hero: BANK HEIST AI, Every conversation is a clue. Explain defensive investigation, CTA 'Schicht starten'. Original editorial key art of analyst; no real logos.
2 Your role: You are in control. Show analyst role and live conversation preview.
3 The story: It started with a phone call. Show escalating fictional customer reports, no spoilers.
4 Investigation: Connect the dots. Evidence collage and links.
5 Human in command: AI is powerful. Not perfect. Highlight uncertainty and safe clarification.
6 Learn by playing: Understand the technology. Explain chat/voice, context, uncertainty, human judgment. Clearly distinguish planned vs playable features.
7 CTA: Operation Nightfall; start/resume depending on auth.
8 Footer: fictional simulation notice, privacy, legal, credits, technology.

## Authenticated Play Page (Table Tales reinterpretation)
Header: BH//AI, Einsätze, Einsatzakte, CTA 'Schicht starten' or 'Fortsetzen'. Hero with editorial art and player identity; total completed play time from actual run data. Nine stat slots (see docs/frontend.md), last mission spotlight, filterable expandable shift log, footer. Empty states rather than fake player metrics. Table Tales board game metrics are inspiration only: do not build board game collection, winners or /data/plays.json as production source. Database is authoritative; /data/demo-plays.json optional synthetic design fixtures only, clearly labeled demo.
Operations remains utilitarian and readable, with paper/dossier styling; no decorative motion during critical tasks.

## Stack
Next.js App Router, TypeScript strict, Tailwind, TanStack Query, Zustand for ephemeral UI only, React Hook Form/Zod, FastAPI/Pydantic, SQLAlchemy/Alembic, PostgreSQL, Docker Compose, Pytest, Playwright, GitHub Actions. Authentication provider provisional (managed OIDC, Cognito proposed). Later AWS Bedrock, LangGraph, STT/TTS after dialect spike, ChromaDB or chosen vector store, Langfuse/DeepEval. See docs for precise scope.

## Mandatory visual benchmark
The Table Tales site (https://tabletales.crz.studio/) is the visual benchmark for editorial rhythm, oversized serif hierarchy, paper texture, engraved/hand-drawn illustration language, ornamental borders and dividers, bento statistics, expandable logs, tactile hover states, scroll storytelling and restrained transitions. Recreate the experience with original Bank Heist AI artwork, copy and SVG motifs only; never copy its brand assets, source code or exact proprietary compositions. Preserve the eight-section landing order, use the approved palette, keep the light paper surface as default, and make motion progressive enhancement with reduced-motion support. If the reference cannot be inspected, record that limitation and do not invent visual observations.
