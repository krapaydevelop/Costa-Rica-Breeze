# Deployment checklist — Costa Rica Breeze

## Pre-deploy record

- Task branch: `full-run-phases-3-to-10`; production branch remains `main`.
- Existing production deployment before this run: `https://costa-rica-breeze-6svg9meu5-krapay.vercel.app` (Ready in Vercel). Custom domain `https://www.costaricabreeze.club/` returned HTTP 200.
- Confirmed production variable names, with values kept private: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`.
- The public identity migration remains unapplied. No database schema or rows were changed by this run. Supabase CLI access and an isolated test environment are unavailable.
- No public image bytes or paths were changed.

## Checks

- `npm ci --dry-run --ignore-scripts`: passed with the current lockfile.
- `npm run build`: passed on Next.js 15.5.31. Build retains an existing Edge Runtime static-generation warning.
- `npm run lint`: passed; Next reports that `next lint` is deprecated for a future Next major.
- `npm run typecheck`: passed.
- `npm audit --omit=dev`: passed, zero production dependency vulnerabilities.
- `npx playwright test`: passed, 38 tests across mobile and desktop accessibility/responsive cases.
- `npm test`: the Vitest global setup stopped before collecting/running tests because `CRB_TEST_ENVIRONMENT=isolated` and a dedicated non-production Supabase project are not configured. The guard was not bypassed and no test was pointed at production.
- Full dependency audit: 8 development-tool findings (1 low, 3 moderate, 4 critical); no automatic upgrades were applied to the test toolchain.

## Post-deploy checks

- Check all 12 public routes on the custom domain for HTTP 200.
- Check `/sitemap.xml` returns valid XML containing the 12 custom-domain public routes, and `/robots.txt` points to it.
- Check page metadata, JSON-LD, DPO mailbox, 24-hour hours, contact numbers, nine verified massage prices, and absence of the retired phone number.
- Open the homepage and several public routes in a JavaScript-enabled browser. Check console errors and verify the Vercel Analytics page-view request succeeds; then check the Vercel Analytics dashboard. Analytics has been enabled for this project. A local or curl visit does not prove analytics ingestion.
- In Search Console, remove the submitted homepage URL as a sitemap and retain `sitemap.xml` only after the live response has been verified.

## Rollback

If this deployment introduces a production regression, use Vercel's rollback to restore the previous Ready production deployment recorded above. Record the affected deployment ID and rollback deployment ID. The database was not changed, so do not run migration rollback SQL.
