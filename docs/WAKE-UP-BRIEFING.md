# Costa Rica Breeze — current delivery status

## What is ready

The latest site corrections are on task branch `full-run-phases-3-to-10`, based on `b61704033d264030c04f84592eebd63a35e8fe66`. Contact details now follow the supplied current menu: calls `+256 702 422 156`, WhatsApp `+256 740 517 889`, email `costaricabreeze05@gmail.com`. The sauna page uses the nine confirmed massage prices and keeps a WhatsApp enquiry link on every treatment.

The supplied nightlife and wellness images are optimized for site use. The Bizzy Band poster has a separately reviewed corrected copy. Existing public image files are unchanged; exact URLs for flagged older promotional posters return HTTP 410 through middleware so outdated contact/event artwork cannot be served by this release.

## Release status

Implementation commit `6ff2992` is pushed to `full-run-phases-3-to-10`; `main` was untouched. No new production deployment has been run. The live site remains on the prior deployment recorded in `docs/DEPLOYMENT-RECORD-2026-12-24.md`; a fresh read-only check confirms the old mailbox and Bizzy poster are still live there.

The deployment gate is blocked by the missing dedicated non-production Supabase project/branch required by `npm test`. The suite stopped at its configured safety guard. Production credentials were not used for unit tests and the guard was not bypassed. The identity migration also remains unapplied because a secure snapshot of the current production row and a proven exact rollback are not available.

## Checks recorded

- Lint and TypeScript checks pass.
- Production build passes after fixing a server/client analytics handler boundary.
- Playwright public-route, accessibility and responsive checks: 46 passed on mobile and desktop, including 320–1440px layout checks.
- Desktop and iPhone 17 homepage visual capture and WebKit browser smoke check passed locally.
- `npm audit --omit=dev`: zero production dependency findings.
- Full `npm audit`: eight development/test dependency findings (one low, three moderate, four critical); no upgrades applied.
- `npm test`: blocked before test collection by the isolated-Supabase guard.
- Analytics component is present in the app build; dashboard ingestion/counts remain unverified.

## Remaining release steps

1. Configure a dedicated isolated Supabase test project or branch and credentials, then run the guarded test suite.
2. If a production identity migration is still needed, capture the existing row securely and prove the rollback restores it exactly before applying anything.
3. Re-run final build and live preflight checks, then deploy from this task branch only. Do not push to `main` or change DNS/Vercel domain settings.
4. After deployment, verify all 12 public routes, sitemap, robots, corrected contacts and retired artwork responses; then check Analytics in the Vercel dashboard.

No external listings, social profiles, email or messages were changed.
