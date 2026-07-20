# Brand Direction

## Research notes (what premium comparable apps do)

- **Streaks** (Apple Design Award winner): the entire app is one screen — a grid of colored circles that fill in as you complete a habit. No menus, no social features, no gamification. This is direct validation of the earlier navigation decision (no tab bar, single home screen with a glance view, one level deep for detail).
- **HabitKit**: a GitHub-inspired contribution-graph tile grid as the core visual — colorful, satisfying, and doubles as the motivational hook. This is the model for the compact 7-day glance strip and the full weekly grid: same visual language, different zoom level.
- **2026 color trends relevant to a calm/wellness-adjacent product**: soft greens and mints read as "growth/renewal," warm off-white neutrals (like Pantone's Cloud Dancer) replace stark white for a softer feel, "digital lavender" reads as calm optimism without being saccharine, and text uses soft blacks (#1a1a1a-#2d2d2d) rather than pure black for a less harsh, more premium contrast level.
- **What to avoid, given this specific audience**: candy-bright gamified colors (reads as trivializing a hard period), corporate blue/gray (reads as "another job board," the opposite of differentiation), red/orange as primary (reads as urgency/alarm, wrong emotional register), and any cartoonish or overly literal iconography (briefcase + dumbbell mashup — cliché and cheap-looking).

## Name candidates

1. **Momentum** (current working name) — direct, intuitive, on-theme. Downside: generic, likely crowded in app store search, hard to trademark/stand out.
2. **Twofold** — names the actual mechanic (two paired actions, one ritual). Distinctive, easy to say, sounds deliberate and sophisticated rather than generic-motivational.
3. **Groundwork** — double meaning: laying groundwork for the next job, and literal physical grounding through movement. Evokes steadiness rather than hustle, fits the calm/premium tone well.
4. **Upkeep** — short, modern, quietly implies "keep yourself maintained" during a hard stretch without being clinical or falsely cheerful.

**Locked: Momentum.** Kept the working name — intuitive, on-theme, and avoids a rename ripple through docs/code this late. Worth revisiting app-store discoverability (a generic word like "Momentum" is crowded) once you're closer to launch and can check actual App Store/Play Store name collisions.

## Color palette (working direction, pending name lock)

- Background: warm off-white, `#F7F4EF` (a Cloud-Dancer-style neutral, not stark white)
- Primary text/ink: soft black, `#232323` (not pure `#000000` — softer, more premium contrast)
- Job-search accent: muted digital lavender/slate blue, `#7B7FA6` — calm, focused, not corporate navy
- Wellness accent: muted sage/moss green, `#7A8B6F` — grounded, growth-associated, not neon-fitness-green
- Streak/success accent (both boxes complete): a warm, quiet gold/clay, `#C08552` — used sparingly, for the moment both boxes are checked

Two-accent system is deliberate: the job-search box and wellness box each get their own quiet color, so the dual-checklist visually reads as "two distinct halves of one ritual" without needing labels to tell them apart at a glance — same idea HabitKit uses color to make a grid instantly readable.

## Typography direction

Humanist sans-serif, medium weight for body (not bold-heavy), generous line height. Recommend **Inter** or **Manrope** — both free, open-source, well-supported in Expo/React Native, and used widely in premium 2026 app design without looking like a template default.

## Logo concept

Avoid literal iconography (no briefcase, no dumbbell, no checkmark-in-a-circle cliché). Direction: an abstract mark suggesting forward motion made of two parts meeting — e.g., two small arcs or dots that together form a single continuous curve, echoing "two actions, one ritual" the same way the color system does. Simple enough to read at app-icon size, monochrome-friendly so it still works as a small home-screen icon.

## Status

Name locked as Momentum. Logo built as a hand-crafted SVG (no Gemini API key was configured in this environment for the AI logo generator, so the mark was built directly as vector art from the concept below — zero cost, no account needed, and fits the app's "free to build" ethos anyway).

Files: `assets/brand/app-icon.svg` (square mark, 1024x1024, use as the Expo app icon source) and `assets/brand/logo-lockup.svg` (horizontal wordmark + mark, for a website/README/header use).

Mark: two soft ellipses in the job-search (lavender `#7B7FA6`) and wellness (sage `#7A8B6F`) accent colors, crossing diagonally like two strokes meeting — echoes the "two paired actions, one ritual" mechanic and reads faintly as an M. A small warm gold (`#C08552`) dot marks the point where they meet, representing a completed day. Background is the warm off-white (`#F7F4EF`).

If you'd rather have an AI-generated alternative to compare against, get a free key at aistudio.google.com/apikey and the design skill's logo generator can produce additional concepts from the same brief.
