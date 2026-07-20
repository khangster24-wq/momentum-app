# Build Plan — 2-3 Days with Claude Code

Goal: front-load the hard/boring setup (architecture, conventions, persistent agents, scaffolding, tests) so the rest of the build is fast and mostly automated. Zero paid services anywhere in this plan.

## Before Day 1: persistent agents

This repo has `.claude/agents/` with three subagents (`planner`, `code-reviewer`, `test-writer`) already set up — see docs below and the files themselves. Because they live in this repo, every future Claude Code session opened here loads them automatically. You don't redefine roles each session; you just invoke them (Claude Code will also invoke `planner` and `code-reviewer` proactively at the right points if you ask it to "use the planner" / "get a review" at the start/end of a work block).

## Day 1

1. Confirm PRD (docs/02_PRD.md) — lock scope, stop iterating once building starts.
2. Scaffold the Expo app (`npx create-expo-app`), TypeScript, ESLint, Prettier, folder structure.
3. Set up on-device storage layer (`expo-sqlite` or `AsyncStorage`) — no backend, no account system in v1.
4. Set up Jest + React Native Testing Library, even with thin coverage at first — pays off day 3.
5. Set up git repo + a free GitHub Actions CI check (lint + test on push) — free for public/personal repos, no cost.
6. Kick off with the `planner` subagent: have it read the PRD and propose the day's task breakdown before writing code.

## Day 2

7. Build core flows: onboarding (pick default action types), daily dual-checklist, streak counter, 7-day weekly grid view.
8. Wire local notifications (`expo-notifications`) for the daily reminder.
9. Local export/backup (share a JSON file of your data) — the low-cost alternative to a cloud backend.
10. Run the `code-reviewer` subagent against the day's diff before moving on — catches scope drift and convention violations early.

## Day 3

11. Polish pass: empty states, error states, loading states, tone-check the copy (this app talks to people having a hard time — no falsely cheerful language).
12. App icon/splash placeholder.
13. Internal testing build (Expo Go for quick iteration; EAS build only needed once ready for real device testing/App Store).
14. Final review against PRD with `code-reviewer` — cut anything not essential to: onboard -> daily dual-checklist -> streak -> weekly view.
15. Have `test-writer` fill any gaps in test coverage on the core loop before calling v1 done.

## How the subagents fit in (not a heavy multi-agent system)

Keep this lean — three roles is enough for a solo build:

- **planner**: at the start of a work session, reads docs/02_PRD.md and the current repo state, proposes a task breakdown, flags scope creep before code gets written.
- **code-reviewer**: after a flow is built, reviews the diff against the PRD and CLAUDE.md conventions — a second pair of eyes, cheap to run, catches drift.
- **test-writer**: once a flow works, writes tests for it so the day-1 test harness stays actually useful instead of decorative.

Main implementation work still happens in the regular session — these three exist to bookend it (plan before, review/test after), not to replace it.

## Folder structure

```
momentum-app/
  .claude/agents/   planner.md, code-reviewer.md, test-writer.md (persistent subagents)
  docs/              product docs (brainstorm, PRD, build plan, launch plan)
  app/               Expo Router app screens
  components/
  lib/               storage helpers, notification helpers
  __tests__/
  CLAUDE.md          conventions for Claude Code sessions in this repo
  README.md
```
