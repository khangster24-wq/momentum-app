# Momentum (working name)

A free daily checklist that pairs one job-search action with one wellness/movement action, for people currently unemployed or job-hunting. No accounts, no backend, no payments — fully local, fully free.

## Docs
- `docs/01_NICHE_BRAINSTORM.md` — niche brainstorm and why this one was locked
- `docs/02_PRD.md` — MVP scope, success metrics, stack
- `docs/03_BUILD_PLAN.md` — 2-3 day build plan for Claude Code, folder structure, how the persistent subagents fit in
- `docs/04_LAUNCH_PLAN.md` — polish and launch checklist
- `CLAUDE.md` — conventions for any Claude Code session working in this repo (includes the "no payments, ever" constraint)

## Persistent agents
`.claude/agents/` — `planner.md`, `code-reviewer.md`, `test-writer.md`. These load automatically in any Claude Code session opened in this folder, in this project or any future chat about it.

## Status
Planning phase complete, niche and scope locked. Next: link this folder to Claude Code and start Day 1 of the build plan.
