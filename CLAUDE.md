# Project conventions for Claude Code

This is "Momentum" (working name) — a free daily checklist app pairing one job-search action with one wellness/movement action, for people currently unemployed or job-hunting. Full context: docs/01_NICHE_BRAINSTORM.md, docs/02_PRD.md, docs/03_BUILD_PLAN.md, docs/04_LAUNCH_PLAN.md — read these before making product decisions.

## Persistent subagents
This repo has `.claude/agents/planner.md`, `.claude/agents/code-reviewer.md`, `.claude/agents/test-writer.md`. They're project-scoped and load automatically in every Claude Code session opened in this folder — no need to redefine them. Use `planner` at the start of a work session, `code-reviewer` after a flow is built, `test-writer` once a flow works end to end.

## Stack
- React Native + Expo (TypeScript), Expo Router for navigation
- Fully local storage in v1 — `expo-sqlite` or `AsyncStorage`, no backend, no account system, no server
- Jest + React Native Testing Library for tests

## Hard constraint: no payments, ever
Do not add Stripe, any payment SDK, or any paid backend service. This app is free to build and free to use by design — that's a product requirement, not just a cost-saving choice. If a feature seems to require payment infrastructure, flag it instead of building it.

## Working conventions
- Small, reviewable commits. One flow/feature per commit where possible.
- Write tests for any new flow once it works end to end.
- Before starting a new feature, check docs/02_PRD.md to confirm it's in v1 scope. If it's not, flag it rather than building it.
- Core loop stays tight: onboard -> daily dual-checklist (job-search action + wellness action) -> streak -> weekly grid view. Everything else is v2+ unless explicitly reprioritized.
- Tone matters here more than most apps: this is for people in a stressful period. Avoid falsely cheerful or corporate copy; avoid anything that could read as minimizing unemployment.
- Run lint + tests before considering a task done.

## Do not
- Do not add Stripe or any payment integration, at any point, without the user explicitly changing this constraint.
- Do not silently expand MVP scope — surface scope questions instead of deciding unilaterally.
- Do not add a backend/cloud sync in v1 — local-only storage is a deliberate choice (cost, privacy, simplicity).
- Do not add new third-party dependencies without checking they're free, actively maintained, and Expo-compatible.
