# Polish & Launch Plan

## Polish pass (after build phase)
- Design pass: calm, non-corporate visual tone — this app talks to people in a stressful period, not a productivity power-user
- Copy pass: test the "positive reframing" language (streaks, "Day N of your reset") with a few real target users before finalizing — it can land as tone-deaf if not careful
- Bug bash: use it yourself daily for a few days, log friction points
- Cost check: confirm nothing in the build introduced a paid dependency (no Stripe, no paid backend tier, no paid API) before shipping

## Beta
- Share with a small group (10-20 people) currently job-searching, ideally through university career services, a local job-search support group, or subreddits like r/jobs / r/layoffs
- Structured feedback: does the daily pairing actually help structure the day? Is the tone right? Is anything missing that would make someone stop using it after day 3?

## Launch checklist
- Android: free to publish a free app (Google Play one-time $25 developer fee, still very low-cost, no Stripe)
- iOS: optional, requires $99/yr Apple Developer Program only when you're ready to publish — can launch Android-first or web-first to defer this cost
- Privacy: since v1 is fully local/on-device, the privacy story is simple and genuinely strong ("your data never leaves your phone") — lead with this, it matters to this audience
- Landing page: simple one-pager explaining the idea, free to host (GitHub Pages, Vercel free tier)
- No ads, no paywall in v1 — keep this a clearly free, community-minded tool, which also matches the story you'd want to tell (portfolio, college applications, etc.)

## Where to launch/seed distribution
- University career centers and career-services offices — reach out directly, this is a natural partner given the target audience and your college-application angle
- r/jobs, r/layoffs, r/GetEmployed, local job-search support groups and Facebook groups
- LinkedIn: a short post about why you built it and the problem it solves tends to travel well in job-search-adjacent communities
- Career coaches / outplacement services who might recommend a free tool to clients

## Post-launch loop
- Track % of active users completing both boxes daily, and streak length distribution
- Ask a few beta users directly whether it changed their day-to-day during the job search — this is the qualitative signal that matters most for a niche like this
- Decide from real usage whether v2 needs cloud sync, or whether local-only was enough all along
