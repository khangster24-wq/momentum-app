# Product Requirements Doc — working name "Momentum"

## 1. Problem
Job searching removes all external structure from someone's day. Without it, job-search consistency and physical/mental health both decline together. No existing tool pairs a job-search action with a wellness action into one daily ritual.

## 2. Target user
Someone currently unemployed, laid off, or actively job-searching (including new grads). Financially cautious — the app must be entirely free to use, not just cheap to build.

## 3. Core value proposition
One simple daily ritual: do one job-search thing, do one movement/wellness thing, keep the streak alive, watch your "reset" count climb instead of a "days unemployed" count.

## 4. MVP scope (v1)
In scope:
- Onboarding: brief, no account required — pick a couple of default job-search action types and wellness action types (editable later), see how the daily pairing works
- Daily dual-checklist: one job-search box, one wellness box, both simple tap-to-complete, with a short free-text note optional on each
- Streak tracking + a positively-framed day counter ("Day N of your reset")
- Simple weekly view: a 7-day grid showing which days had both boxes checked
- Local notification: a single daily reminder (opt-in, user sets the time)
- Fully local data storage (on-device) — no account, no server, no cost, no data leaves the device in v1

Out of scope for v1 (v2 candidates):
- Cloud sync / accounts (only if users ask for multi-device — adds a free-tier Supabase backend, still no payment processing)
- Content library (resume tips, workout ideas)
- Community/social features
- Any monetization — if this ever needs to make money, look at optional donations or a completely separate free/paid split, not a mechanic baked into the core loop

## 5. Success metrics
- % of days with both boxes checked, per active user
- Streak length distribution
- Qualitative: does the app actually reduce the "collapsed day" pattern users describe, gathered via a short survey with beta testers

## 6. Platform & stack
- React Native + Expo (TypeScript) — one codebase, free to build, free to run on Android; iOS only costs money if/when you publish to the App Store ($99/yr Apple Developer Program, at launch, not during build)
- Storage: on-device only for v1 — `expo-sqlite` or `AsyncStorage`/`expo-secure-store` for simple key-value data. Zero backend, zero hosting cost, zero ongoing infra to maintain.
- Notifications: `expo-notifications`, local scheduled notifications only (no push server needed since there's no backend)
- No Stripe, no payment SDK, no server, no recurring cost anywhere in v1

## 7. Risks
- No cloud sync in v1 means losing the app = losing your streak history — mitigate with a simple local export/backup (share a JSON file) rather than building a backend just for this
- Tone risk: "positively framed" language can come across as tone-deaf if not tested with real users from the target group before launch
- Distribution: no existing audience — plan community seeding (r/jobs, r/layoffs, university career centers) before/at launch
