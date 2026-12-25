# Production deployment record — 25 December 2026

- Project: `krapay/costa-rica-breeze`
- Branch: `full-run-phases-3-to-10`
- Code SHA: `ce17e271bb435a3cd3d137807d6ab0ab3ea44e78`
- Deployment ID: `dpl_4qXR6CbdnM8QxNq4RGTkj9rgy2Cw`
- Deployment URL: `https://costa-rica-breeze-4zoo2dsi5-krapay.vercel.app`
- Status: Production / Ready; aliased to `https://www.costaricabreeze.club`
- Created: 2026-12-25 03:15 UTC
- Database: Production migration not applied. An isolated Supabase Free resource is connected to Preview only; Production variables were not changed.
- DNS and Vercel domain settings: unchanged.
- Previous production deployment for rollback: `dpl_GKs56NsVtjCFQf9EHGn3Q1ycQisN` (`https://costa-rica-breeze-kwba2otsd-krapay.vercel.app`).

## Post-deploy verification

- All 12 public routes returned HTTP 200.
- Sitemap returned 200 XML with exactly 12 custom-domain URLs and no `vercel.app` host.
- Robots returned 200 and references the custom-domain sitemap.
- Homepage has 24-hour wording and current call contact; no retired `+256 774 313 967`.
- Contact page has Call `+256 702 422 156` and WhatsApp `+256 740 517 889`.
- Privacy page has `costaricabreeze05@gmail.com`; old DPO address absent.
- Sauna page contains all nine confirmed treatment prices.
- Corrected Bizzy Band poster returned 200; obsolete guessed poster path returned 404.
- All eight exact retired artwork URLs returned 410.
- Headless desktop browser visited all 12 public routes: zero page or console errors.
- Analytics dashboard ingestion was not verified; no counts are claimed.

## Checks before deploy

- `npm test`: 37 files, 188 tests passed, including RLS tests against the isolated Preview database.
- `npm run lint`: passed; Next deprecation notice remains.
- `npm run typecheck`: passed.
- `npm run build`: passed; existing Edge Runtime/static-generation warning remains.
- `npm audit --omit=dev`: zero vulnerabilities.
- Playwright: 46 passed on production build locally, desktop and mobile.
- No public image was modified, deleted, or renamed.

## Rollback

If a regression is confirmed, restore `dpl_GKs56NsVtjCFQf9EHGn3Q1ycQisN` using Vercel deployment rollback and repeat the route, sitemap, robots, asset, and browser checks. No Production database migration ran, so no database rollback is required.
