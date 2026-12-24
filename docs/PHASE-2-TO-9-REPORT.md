# Phase 2–9 Run Report

## Current status

- Task branch: `phase-2-to-9-complete-site-run`
- Phase 1 base: `77adc5a8f84f07853ca1f5bd4ae51a54fabc80cc`
- Latest completed commit: `a6a8562` (Phase 2 gallery focus-cycle fix)
- Current worktree is clean at report creation.
- Production deployment and database migration have not been run.

## Phase 2 — content, gallery and enquiry flow

- Homepage hero uses existing venue photography and the existing shared brand/header. No public image was modified.
- Gallery has nine categories, photo viewer, Escape/arrow-key controls, focus return/cycling, previous/next controls and touch swipe navigation.
- Service routes retain call/WhatsApp actions and 24-hour venue context. The sauna page retains the text massage list; the menu graphic itself remains unsuitable for display because its call/WhatsApp labels conflict with the Phase 1 verified contact config.
- Forms state that enquiries/requests are received, not confirmed. Call and WhatsApp alternatives are available on errors; WhatsApp follow-up is user initiated.
- Food menu: no verified food menu/prices found in supplied source; do not publish image-derived food descriptions or prices as a priced menu.
- Artwork supplied in uploads with obsolete number, swapped labels, or unverified current event claims remains out of public rendering. Original public files remain unchanged.

## Phase 3 — analytics

- `npm install @vercel/analytics` failed with `ERESOLVE` due optional peer dependency resolution. No force or legacy peer bypass was used. Analytics is not installed; no telemetry is being claimed.

## QA evidence collected

- `npm run build`: PASS (Next 14.2.35; existing Edge Runtime static-generation warning).
- `npm run typecheck`: PASS.
- `npm run lint`: PASS.
- `npm test`: BLOCKED by the test environment guard: `Refusing to run tests: set CRB_TEST_ENVIRONMENT=isolated in .env.test after configuring a dedicated Supabase test project or branch.` No production test configuration was used and the guard was not bypassed.
- Local HTTP checks: `/`, `/about`, `/restaurant`, `/bar-nightclub`, `/sauna-steam`, `/salon-barbershop`, `/car-wash`, `/events`, `/gallery`, `/contact`, `/privacy`, `/terms` all returned 200. Sitemap returned 200 `application/xml`; robots returned 200 `text/plain`.
- `rg -n '774|313.?967|vercel\.app' src`: no matches.
- Computer-use browser host was unavailable; screenshots were captured via local Playwright CLI for the homepage hero at 1440×900 and 390×844. Mobile screenshot showed no horizontal overflow and both CTAs visible.

## Outstanding phases and gates

- Phase 4: complete route metadata/JSON-LD audit and external-platform/Search Console instruction docs.
- Phase 5: complete security review, npm audit, and record any abuse-protection gaps.
- Phase 6: accessibility/contrast/overflow checks across required routes.
- Phase 7: form and gallery behavior tests, full route/sitemap/schema/content verification; isolated DB tests remain blocked until a non-production Supabase test project is configured.
- Phase 8: deployment checklist and rollback documentation.
- Phase 9: safe migration snapshot/rollback, deployment credentials/settings confirmation, push/deploy and live verification. No migration or deployment until all safety gates pass.
- Analytics remains uninstalled due dependency resolution and must be disclosed.

## Phase 4 — SEO and owner runbooks

- Existing metadata, canonical URLs, shared organization/restaurant/site JSON-LD, sitemap and robots implementation were inspected. Local sitemap and robots checks passed. A complete validator/browser inspection of every metadata field remains pending.
- Added manual owner runbooks for Google Business Profile, Tripadvisor, Instagram/TikTok, and Search Console. No external platform was changed.

## Phase 5 — security review

- `next.config.mjs` has CSP and security headers. No CSP change was made because analytics was not installed and no tested justification for broadening the policy was established.
- `npm audit --omit=dev` found 3 vulnerabilities (2 high, 1 critical) in production dependency tree. npm recommends breaking upgrades (`next@16.5.3`, `sharp@0.35.6`); no upgrade was applied.
- Admin/data access remains on existing Supabase session and role code. No schema or auth changes were made.
- Vercel CLI linked the exact project locally and confirmed production environment variable names. It created a generated local `.env.local`; the file was removed without printing values or committing it. The local `.vercel` project link is ignored by Git.

## Deployment and remote status

- Vercel CLI authenticated as the existing account; `vercel --scope krapay project inspect costa-rica-breeze` confirmed project `prj_aOExCOpj6IRwIVyk8231lQUBVh5u`, repo `krapaydevelop/Costa-Rica-Breeze`, production branch `main`.
- Task branch push succeeded. Remote ref was verified equal to local SHA `7879eba7feafa631abe8116b44b0f330a2c63973` at that check.
- No production deployment or database migration was performed. Isolated tests, exact database snapshot/rollback proof, and post-deploy checks remain gates.
