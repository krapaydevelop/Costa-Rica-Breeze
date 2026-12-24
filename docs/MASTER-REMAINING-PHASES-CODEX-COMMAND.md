# Costa Rica Breeze — Master Remaining Phases Codex Command

**Prepared:** 24 December 2026  
**Starting point:** Phase 1 commits `47762fa`, `765d5e2`, `e1f4759`  
**Purpose:** One self-contained command for Phases 2–9. The run must honor every gate below, keep changes on an isolated branch, preserve supplied artwork, and leave a wake-up briefing.

## Authority and limits

The owner authorized autonomous implementation, ordinary commits, branch push, Supabase migration, and production deployment in the latest supplied command. Use that authority only for this project and this task. Do not send email, SMS, social posts, listing updates, or other messages. Do not use external services beyond the configured project integrations. Never expose credentials in output or commit them.

Do not fabricate business facts, prices, service details, events, reviews, ratings, staff, awards, credentials, or founding dates. Do not change DNS or Vercel domain configuration. Do not delete, rename, or overwrite files under `public/`. Do not upgrade Next.js or React. Do not force-push, reset hard, rewrite published history, or push to `main`. Do not apply a database migration unless the exact pre-migration row values have been captured to a secure local-only backup and rollback is proven to restore that snapshot. Do not deploy if tests/build fail, the source branch contains unrelated changes, production settings are uncertain, or a data/legal ambiguity remains. Stop before any action outside these limits and report it.

## Confirmed facts

- Business: Costa Rica Breeze Leisure Hub.
- Address: Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda.
- Website: `https://www.costaricabreeze.club`.
- Calls: `+256 702 422 156` (`tel:+256702422156`).
- WhatsApp: `+256 740 517 889` (`https://wa.me/256740517889`).
- Hours: Open 24 hours, every day.
- DPO: `costaricabreeze05@gmail.com`.
- Instagram: `https://www.instagram.com/costaricabreezerestaurant/`.
- TikTok: `https://www.tiktok.com/@costaricabreezeleisure`.
- Confirmed massage prices in UGX: steam/wet scrub 50,000; Swedish 50,000; back 50,000; body scrub 60,000; aromatherapy 70,000; hot towel 80,000; deep tissue 80,000; calabash 100,000; four hands 200,000. No durations are confirmed.
- Retired number `+256 774 313 967` must never appear in customer-facing output.
- Food menu prices, current event schedule, precise treatment durations, legal-entity name, and data retention period are not confirmed. Do not invent them.

## Starting-state gate

1. Inspect `git status --short`, current branch and `git log --oneline -20`. Preserve the known unrelated staged rename/logo and untracked Phase 0 files; do not commit them. Start a new branch from the Phase 1 head in a clean worktree (preferred) or use explicit path-limited commits. Never stash/reset/delete the owner’s work.
2. Confirm the current Phase 1 commit and report. Confirm the Phase 1 migration is present but was **not applied**. Confirm local Playwright showed no client exception on `/`, `/contact`, `/restaurant`; production-browser status is unverified.
3. The Phase 2 gate from the earlier Phase 2 command is not satisfied: there is no Phase 2 commit. Therefore this command starts Phase 2 now, using the facts above and repository evidence. Do not claim Phase 2 was already complete.
4. Run tests only after verifying the test environment is isolated from production. If `.env.local` points to production Supabase, do not run database tests against it or bypass the guard. Record the exact guard output and run non-database checks that are safe.
5. Record the base SHA. Do not make changes until this inventory is saved in the report.

## Phase 2 — service content, gallery and enquiry flow

### 2A. Gallery

- Inspect the existing gallery implementation and all records in `src/lib/owner-photos.json`.
- Build on the existing gallery, keeping all verified original Costa Rica Breeze photos and all nine categories. Add an accessible lightbox only if the current gallery lacks one. Support keyboard open/close, left/right navigation, focus return, sensible mobile controls, and reduced-motion preferences.
- Preserve every image file under `public/`. Keep unverified stock/third-party images out of new featured areas and list them for owner review; do not claim they are original.
- Keep the already flagged promotional files out of public gallery rendering: Bizzy Band poster with the retired number; Saturday band poster with the retired number; sauna offer poster with the retired number; Free Style Night poster with unverified event details/contact. Do not edit the artwork files.

### 2B. Service pages

- Improve the existing restaurant, bar/nightclub, sauna/steam, salon/barbershop, car-wash and events pages using only verified content already in the repository or above.
- Add consistent call and WhatsApp actions using the central Phase 1 config. State 24-hour venue opening hours while making clear that individual service availability/details should be confirmed when needed.
- Show the confirmed massage price list as text on Sauna & Steam. Do not add durations.
- For restaurant food menu with no verified prices, say the current menu and prices are available in venue or on enquiry. Do not present image-derived food names/prices as confirmed unless a source is verified.
- Do not publish unverified schedules from posters as current events. Use event enquiry copy.
- Preserve useful page content and route URLs. Do not redesign the whole visual identity.

### 2C. Forms

- Preserve existing API contracts, validation, honeypots and Supabase RPC persistence. Do not change database schema.
- Use honest request-received wording; never imply a booking is accepted/confirmed before staff confirms it.
- Provide WhatsApp follow-up links with encoded form details only when users intentionally activate them. Never send PII to analytics.
- Ensure failure states provide the correct call/WhatsApp alternatives.

### 2D. Client exception and artwork inventory

- Recheck `/`, `/contact`, `/restaurant` with local Playwright and collect console/page errors. Fix only a reproduced, clearly scoped defect; otherwise record the result.
- Create a report table of flagged artwork (file path, issue, currently displayed?, recommendation). Do not modify image bytes.

## Phase 3 — analytics

- Add `@vercel/analytics` only; do not add Speed Insights or other packages unless already installed and configured.
- Add the Analytics component and a typed event helper. Track aggregate actions: `tel_click`, `whatsapp_click`, `form_submit_success`, `form_submit_error`, `directions_click`, `service_page_view`, `menu_view`, `gallery_open`, `gallery_filter`.
- Use wrapper links or explicit handlers so call/WhatsApp/map links are covered consistently. Instrument forms and gallery interactions. Avoid sending names, phone numbers, emails, form text, IPs, or other PII.
- Update the privacy notice accurately and add `docs/ANALYTICS.md`. Verify CSP permits the analytics script/endpoint without broadening CSP beyond required origins. If dependency install fails or privacy behavior cannot be verified, document and continue without analytics.

## Phase 4 — SEO and owner instructions

- Audit all 12 public routes for unique titles/descriptions, canonical URLs, OpenGraph and Twitter metadata. Use the custom domain. Add a branded 1200×630 OpenGraph image using existing logo assets only if licensing/ownership is established; otherwise use a text-only image.
- Validate JSON-LD. Keep the truthful Restaurant schema, add WebPage/breadcrumb data where appropriate, and do not assert unsupported business subclasses or attributes. Do not include ratings/reviews, price ranges, founder, or founding date. Ensure phone, address, hours, domain, social links and images are correct.
- Check sitemap/robots: exactly the 12 public URLs, custom-domain hosts, no admin/API routes.
- Check contextual links from service pages to contact and relevant services.
- Create step-by-step docs: `docs/GOOGLE-BUSINESS-PROFILE.md`, `docs/TRIPADVISOR.md`, `docs/SOCIAL-MEDIA.md`, and `docs/SEARCH-CONSOLE.md`. State that external listing/profile status is unverified; do not claim the listings are controlled or current. Do not send or post anything.

## Phase 5 — security

- Review CSP and existing security headers. Preserve current protections and add only justified fixes.
- Audit API input validation, production error responses, logging, auth/role checks and Supabase cookie flags. Do not expose stack traces or log PII.
- Audit `/admin/*` session/role protection. Do not create credentials or alter production auth settings.
- Review abuse protection. Do not add an in-memory-only limiter as if it were reliable across serverless instances. If a correct persistent limiter needs a new service/schema or paid account, document the gap for owner decision.
- Run secret-pattern checks without printing or committing secret values. Run `npm audit --omit=dev` if available; report findings but do not upgrade dependencies.

## Phase 6 — performance and accessibility

- Review route bundle sizes, images, lazy loading, layout shift and mobile overflow. Fix clear regressions using existing dependencies.
- Run axe if already available; otherwise do not install it. Perform keyboard/focus, alt text, labels, headings and contrast checks on home, gallery, contact and service pages.
- Test 360px layout on `/`, `/gallery`, `/contact`, `/restaurant`, `/sauna-steam`. Record measured overflow and any unresolved issues.

## Phase 7 — final QA

- Run lint, typecheck, production build, safe test suite and Playwright checks. If tests cannot safely run due production environment guard, do not bypass; list the blocked command verbatim.
- Verify all 12 public routes locally, sitemap XML, robots output, canonical URLs, JSON-LD, contact numbers, hours, DPO email, nine massage prices, form validation and language, no PII analytics payloads, and no stale host in source output.
- Verify no public image file was changed/deleted/renamed. Compare changed paths against the recorded base SHA.
- Fix regressions introduced by this work. Report pre-existing failures separately.

## Phase 8 — deployment preparation

- Write `docs/DEPLOYMENT-CHECKLIST.md` with environment variable names (never values), migration preflight, build/test gates, post-deploy route/sitemap/robots/content checks, Search Console follow-up and rollback instructions.
- Do not change DNS or Vercel domain settings. Do not run a migration or deploy before the final gate below.

## Phase 9 — migration/deploy gate and wrap-up

- Prepare `docs/WAKE-UP-BRIEFING.md`, `docs/PHASE-2-TO-9-REPORT.md`, and a dated deployment record template. Report changed files, checks, known limitations, artwork decisions, test output, and manual tasks.
- Migration: first capture current `site_settings_public` row values securely without logging secrets/PII. Compare to expected values. If production row differs from the old seed, update rollback to restore the exact snapshot without placing sensitive data in git. If safe snapshot/restore cannot be guaranteed, do not apply; tell the owner to apply manually. Never automatically execute rollback over an unknown state.
- Before deploy, require clean isolated worktree, passing build, passing non-production tests, successful sitemap/route checks, no public image mutation, no secrets, and a documented rollback. If any gate fails, stop without deployment and describe why.
- If all gates pass, use the explicitly authorized project deployment path from the current branch; never push to `main`, force-push, alter DNS, or bypass protections. Deploy once, then run the 12 live route checks, sitemap/robots checks, stale-number/content checks and browser console check. If the deployment is broken due to this change and rollback can be safely performed, revert only this run and redeploy the last known-good commit; record both SHAs and results.
- Do not claim analytics data is arriving unless verified in the project dashboard. If the dashboard is inaccessible, list this as an owner check.

## Git handling

- Create branch `phase-2-to-9-complete-site-run` from the Phase 1 head in an isolated clean worktree.
- Commit focused phase commits. Stage explicit project paths only; never use `git add -A` because unrelated staged/untracked user work exists.
- Push only this task branch if remote and authentication are confirmed. Never push to `main`.
- If a protected branch/approval gate blocks push/deploy, stop and report exact evidence. Do not bypass.

## Final deliverables

- `docs/WAKE-UP-BRIEFING.md` (read first; one page)
- `docs/PHASE-2-TO-9-REPORT.md` (full report)
- `docs/DEPLOYMENT-CHECKLIST.md`
- `docs/ANALYTICS.md` if analytics installed
- Four external-platform instruction docs from Phase 4
- Commit SHAs, branch, base SHA, complete test/build output, local and live route results, migration state, and any blocked items

## Stop conditions

Stop without hiding failures if production credentials/settings are ambiguous; production database state cannot be snapshotted safely; build/tests fail after reasonable in-scope fixes; a change requires DNS, external posting, a paid account, unsupported business facts, a new production service, or an unsafe rollback; or Vercel/GitHub protections require a human action. Do not ask for routine implementation preferences; choose defensible in-scope options and record them. Never bypass a security, test, payment, legal, or repository protection.

**Start by verifying the current repository and completing Phase 2. Then continue sequentially through Phases 3–9, stopping only at the stated gates. Do not deploy until all Phase 9 checks pass.**
