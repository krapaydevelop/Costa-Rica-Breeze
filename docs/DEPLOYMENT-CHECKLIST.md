# Deployment checklist — Costa Rica Breeze

## Current gate status

- Task branch: `full-run-phases-3-to-10`; do not push to `main`.
- Production is still the previously recorded Vercel deployment. No new deployment has been run.
- `npm test` is blocked by the global guard because there is no dedicated isolated Supabase test project/branch and its local test credentials are not configured.
- The public identity migration is not applied. Do not apply it until the exact current row is captured in a secure local-only snapshot and rollback restoration is proven.
- Stop here until both data/test gates are satisfied. Do not weaken the guard, use production as a test target or change DNS/Vercel domain settings.

## Required environment variable names

Check names and presence only; never copy values into Git or project docs:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`

## Pre-deploy checks after gates clear

1. Confirm a clean task branch and review `git diff --check` and `git status --short`.
2. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and the Playwright public-route/accessibility/responsive suite.
3. Confirm no public image file was edited/deleted/renamed; confirm supplied additions and the corrected Bizzy poster render.
4. Confirm the exact old promo artwork URLs return 410 and the corrected replacement URL returns 200. The un-deployed branch currently passes this check locally; the live site still serves the old poster until deployment.
5. Confirm all 12 public routes, unique metadata, schema, call/WhatsApp links, business email, 24-hour hours and all nine massage prices. Check sitemap has only the 12 custom-domain public URLs and robots references that sitemap.
6. Verify the rollback deployment ID and steps from the active Vercel project before deployment. No database rollback SQL is run automatically.
7. Commit and push only this task branch, after tests pass and changes are reviewed. Deploy this branch using the project’s approved Vercel CLI workflow; never deploy by pushing to `main`.

## Post-deploy checks

- Check HTTP 200 and rendered main content for all 12 public pages.
- Check `/sitemap.xml` and `/robots.txt` response types/content.
- Check updated Call `+256 702 422 156`, WhatsApp `+256 740 517 889`, and `costaricabreeze05@gmail.com`; search for the retired number and old email.
- Check old promotional image URLs return 410 and the corrected poster loads.
- Check page errors and console errors in desktop and mobile browsers; inspect 320px and 390px widths.
- Verify analytics ingestion only in the Vercel dashboard after ordinary page navigation. Do not claim counts until seen.

## Rollback

If the deployment itself regresses, use the Vercel deployment rollback UI/CLI to restore the exact prior Ready deployment documented in `docs/DEPLOYMENT-RECORD-2026-12-24.md`. Record affected and rollback deployment IDs and repeat route checks. Do not run database rollback SQL unless the known applied migration and exact snapshot restore are verified.
