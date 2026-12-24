# Deployment checklist — Costa Rica Breeze

## Before deploying

- [ ] Confirm the task branch and commit SHA; keep deployment off `main`.
- [ ] Confirm the Vercel project link and deployment target from the repository's existing configuration.
- [ ] Confirm production environment variable names and availability without printing or copying their values. See `.env.example` and `docs/vercel-env-checklist.md`.
- [ ] Do not run the pending Supabase migration unless the current `site_settings_public` values are backed up securely and the rollback is demonstrated against that snapshot.
- [ ] Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, and `npm test` in the configured isolated environment. Do not bypass the Supabase test guard.
- [ ] Confirm all 12 public routes, `/sitemap.xml`, `/robots.txt`, contact numbers, 24-hour venue hours, DPO email, and massage prices locally.
- [ ] Confirm no secrets or stale host/phone strings are in customer-facing output.
- [ ] Confirm no public image was deleted, renamed or changed.
- [ ] Ensure the current branch has a clean working tree and record the previous production deployment for rollback.

## After deployment

- [ ] Check all 12 public routes return 200 over the custom domain.
- [ ] Check `/sitemap.xml` returns 200 XML and contains only the intended 12 public URLs on the custom domain.
- [ ] Check `/robots.txt` permits intended public crawling and disallows admin/API areas as intended.
- [ ] Inspect browser console and hydration on `/`, `/contact`, and `/restaurant`.
- [ ] Recheck contact numbers, hours, DPO email, metadata and JSON-LD.
- [ ] In Search Console, remove the homepage root from submitted sitemaps, then submit `sitemap.xml` only after verifying live availability.
- [ ] Verify analytics in Vercel only if analytics is eventually installed and configured; current install failed and tracking is absent.

## Rollback

1. If this deployment causes a regression, use the existing Vercel rollback flow to restore the previously recorded production deployment.
2. Do not apply an automatic database rollback against unknown production state. Use the matching secure snapshot and reviewed rollback SQL.
3. Record deployment IDs, commit SHAs, timestamps, and checks in a dated deployment record.

No deployment has been performed by this run.
