# Costa Rica Breeze — wake-up briefing

## Status

This run has not deployed to production. The task branch contains the Phase 2 gallery/service/form work and the homepage hero change. The latest documented QA build passed, but deployment gates remain open.

## Action required before deployment

- Configure an isolated, non-production Supabase test project in `.env.test`; `npm test` currently stops at the repository safety guard.
- Review the three findings from `npm audit --omit=dev` (two high, one critical). The suggested automatic fix requires breaking dependency upgrades; no upgrades were applied.
- Analytics was not installed because npm failed with `ERESOLVE`; no Vercel analytics events are being sent.
- Confirm production settings and safely snapshot current `site_settings_public` values before considering the existing migration.
- Review the full report in `docs/PHASE-2-TO-9-REPORT.md` and deployment gates in `docs/DEPLOYMENT-CHECKLIST.md`.

## Owner tasks

1. Provide/configure isolated Supabase test credentials without sharing secrets in source or chat.
2. Review older artwork for outdated phone labels or unverified event dates before it is published.
3. Use `docs/GOOGLE-BUSINESS-PROFILE.md`, `docs/TRIPADVISOR.md`, `docs/SOCIAL-MEDIA.md`, and `docs/SEARCH-CONSOLE.md` for manual platform checks. No external profile was changed by this run.
4. Verify the live sitemap from the custom domain and remove the homepage root from Search Console's sitemap submissions.

## Rollback

No production deployment or database migration has occurred, so this run has nothing to roll back in production. Local commits are on `phase-2-to-9-complete-site-run`.

## Latest follow-up

The task branch has been pushed and the remote ref was verified at commit `7879eba`. The Vercel CLI confirms the project and Git repository, but the Vercel MCP connector returned a 403 for the `krapay` team scope. No deployment occurred. Project environment variable values were not saved or exposed in Git; the CLI-generated `.env.local` was removed.
