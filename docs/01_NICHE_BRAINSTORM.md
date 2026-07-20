# Day 1: Niche Brainstorm (v2 — restarted)

Intersection: fitness/health x money/career. Constraint this time: zero payment processing, ever — no Stripe, no real-money mechanics, no paid infra required to build. Niche locked below.

## Locked niche: Layoff / Job-Search Reset

**Who:** People currently unemployed or between jobs — laid off, recently graduated and job-hunting, or in a career transition. Financially motivated to keep costs at zero, emotionally motivated to rebuild structure.

**Problem:** Job searching has no external structure — no boss, no clock-in, no team. Without that structure, days collapse into doomscrolling and a handful of half-hearted applications, which tanks both the job search and physical/mental health at the exact moment both need to be strong. Existing tools solve one half: job boards track applications, fitness apps track workouts — nobody pairs the two into a single daily structure built for this specific, temporary, high-stress period.

**Solution shape:** A daily dual-checklist app. Each day pairs one job-search action (application sent, networking message, resume tweak, interview prep) with one physical/wellness action (walk, workout, stretch, outside time). Progress is tracked as a streak and a positively-framed counter ("Day 14 of your reset," not "Day 14 unemployed"). No money mechanic anywhere — motivation comes from momentum, streaks, and visible progress, not financial stakes.

**Why it fits:** Genuine crossover of career and fitness/health. No payment processing needed at any stage — this was the deciding factor over the other two finalists (a commute/desk-break app was retention-stronger but needed calendar API integration; this one is simpler to build and has a clear social-good angle).

**Community angle:** This niche has a real "helping people" dimension — useful to mention in write-ups, portfolios, or applications: it's built for people going through a genuinely hard, isolating period, and a well-designed free tool can measurably help. Consider a strictly free/no-ads model to keep that framing honest.

## Target user (ICP)

- Recently laid off, recently graduated, or in an active job search, any age
- Financially cautious by definition — will not pay for a subscription during unemployment, so the app must be free to use, not just free to build
- Wants structure and a sense of forward motion more than they want another job board
- Reachable via: r/jobs, r/layoffs, r/GetEmployed, university career centers and alumni networks, LinkedIn job-search groups, outplacement/career-coaching communities

## Problem statement

People in a job search lose daily structure the moment they lose a job, and that lack of structure erodes both their job-search consistency and their physical/mental health simultaneously. They currently rely on willpower, a to-do app, or nothing at all — none of which pairs the two halves of "staying okay during unemployment" into one simple daily ritual.

## What the app does, one sentence

A free daily checklist that pairs one job-search action with one movement/wellness action, tracked as a positively-framed streak, designed to rebuild structure during a job search without costing the user anything.

## Open decisions to lock before moving to build phase

1. Confirm scope: pure checklist + streak for v1, or include content (e.g. a small library of resume/interview tips, workout ideas) — recommend checklist + streak only for v1, content can be v2.
2. Accounts: local-only (no login, no server, fully free and private) vs. lightweight free-tier Supabase for cross-device sync. Recommend local-only for v1 — zero cost, zero backend to maintain, matches "free to set up."
3. Platform: iOS first, Android first, or both via Expo (recommended — one codebase, free to build and distribute on Android; iOS has a one-time $99/yr Apple Developer fee only at actual App Store launch, not during build).
4. Tone/branding: avoid clinical or falsely cheerful language — "Day 14 of your reset" language should be tested with a few real users before finalizing copy.
