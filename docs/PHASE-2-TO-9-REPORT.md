> Historical snapshot; current status is superseded by `docs/DEPLOYMENT-RECORD-2026-12-24.md` and `docs/PHASE-3-TO-9-REPORT.md`.

# Phase 2–9 Run Report

## Current status

- Task branch: `phase-2-to-9-complete-site-run`
- Phase 1 base: `77adc5a8f84f07853ca1f5bd4ae51a54fabc80cc`
- Latest code commit: `0b6943069cea6d620785e3f0ffbbc911f8d7ea44` (route-specific SEO metadata, schema and final QA record).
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
- `rg -n '774|313.967|vercel\.app' src`: no matches.
- Computer-use browser host was unavailable; screenshots were captured via local Playwright CLI for the homepage hero at 1440×900 and 390×844. Mobile screenshot showed no horizontal overflow and both CTAs visible.

## Phase 4 — SEO and owner runbooks

- Added route-specific canonical, OpenGraph and Twitter metadata across the public routes. Added LocalBusiness/Organization/WebSite home graph, service-specific schema for all six departments, and WebPage/BreadcrumbList data for About, Gallery, Contact, Privacy and Terms. Browser verification found the expected titles, descriptions, canonical URLs, social titles and valid JSON-LD on all 12 public routes. Sitemap and robots checks passed. External rich-results validation was not performed.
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

## Remaining work and gates

- Analytics (Phase 3) remains uninstalled: npm returned `ERESOLVE` on the compatible dependency tree. No force install, analytics code, or telemetry claim was made.
- SEO (Phase 4): route-specific titles/descriptions, canonicals, OpenGraph/Twitter metadata, shared home graph, per-department business schemas, and page/breadcrumb schemas are present and browser-verified. No external rich-results tool was used.
- Security (Phase 5): production dependency audit has 3 findings (2 high, 1 critical); npm's suggested automatic fix crosses to breaking Next/sharp versions and was not applied. No auth or database schema change was made.
- Accessibility (Phase 6): shared booking/WhatsApp contrast, DPO link naming, massage-list semantics, hidden honeypot fields, homepage text contrast and closed mobile drawer focusability were corrected. Final Playwright/axe pass after the latest hidden-drawer change is pending.
- QA (Phase 7): twelve public routes plus sitemap and robots returned 200 locally before the last small accessibility markup change. `npm test` is blocked by the safe Supabase isolation guard. Do not set the flag or point tests at production; configure a dedicated Supabase test project first.
- Deployment preparation (Phase 8): checklist, rollback procedure, Search Console guidance and wake-up briefing exist.
- Migration/deploy (Phase 9): not performed. The safe production row snapshot/rollback proof and passing isolated test suite are missing; production is served from `main`, and this run must not push to `main`. Deployment remains blocked by the project command's stated gates.

The user's authorization to commit, push and deploy was recorded. This does not waive the master command's production data and deployment safety gates.

### Final QA follow-up — 24 December 2026

- Final `npm run build`, `npm run typecheck`, and `npm run lint` passed after the latest code changes. Next emitted its existing Edge Runtime/static generation warning.
- All 12 public routes returned HTTP 200 locally; `/sitemap.xml` returned `application/xml` and `/robots.txt` returned `text/plain`.
- Playwright + axe at mobile 390×844 reported zero WCAG 2.1 A/AA findings and no horizontal overflow on `/`, `/gallery`, `/contact`, `/restaurant`, and `/sauna-steam`. There were no client page exceptions on those routes. Gallery open/Escape-close and mobile drawer open/hide were verified.
- Read-only live-site check returned 200 for `/`, `/sitemap.xml`, and `/robots.txt`. The deployed homepage loaded without a browser page exception. These are checks of the current production deployment; this task branch has not been deployed.
- All 12 public routes were checked in Playwright for page status, unique metadata values, canonical/OG URLs, Twitter title and parseable structured data; all returned 200 without page exceptions.
- `git diff 77adc5a8f84f07853ca1f5bd4ae51a54fabc80cc -- public` contained no changed public assets.
