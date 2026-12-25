# Wake-up briefing — 25 December 2026

## TL;DR

Costa Rica Breeze updates are live at https://www.costaricabreeze.club. Production deployment `dpl_4qXR6CbdnM8QxNq4RGTkj9rgy2Cw` is Ready from code commit `ce17e271bb435a3cd3d137807d6ab0ab3ea44e78` on `full-run-phases-3-to-10`. All 12 public routes and the post-deploy content checks passed.

## What changed

- Updated approved business contacts and DPO email across public pages.
- Added supplied nightlife and wellness media, and a corrected Bizzy Band poster.
- Preserved old public assets and return 410 for eight retired promotional-art URLs.
- Published the nine confirmed sauna/massage prices as text.
- Kept sitemap and canonical URLs on the custom domain.
- Cleaned invalid shell markers from three SQL migrations and corrected stale SEO unit assertions.

## Verified

- 12 public routes returned 200; sitemap has 12 custom-domain URLs; robots points to the sitemap.
- Call, WhatsApp, DPO email, 24-hour venue wording and all nine massage prices are present.
- Corrected poster returns 200; eight retired promo URLs return 410.
- 188 unit/RLS tests, 46 Playwright checks, lint, typecheck and build passed.
- `npm audit --omit=dev` found zero vulnerabilities.

## Owner follow-ups

1. Check Analytics dashboard ingestion; no traffic counts were verified.
2. Review Search Console sitemap submissions and remove the erroneous root URL submission.
3. Review external business/social listings using the provided runbooks; no external profiles were changed.
4. Review privacy retention and legal wording.
5. The identity migration was applied only to the isolated Preview test database, not Production. Production uses code fallbacks; apply a production DB update only after securely snapshotting the exact existing row and proving rollback.
6. Revoke and rotate the Supabase access token that was pasted into chat.

## Rollback

Use Vercel to restore previous Ready deployment `dpl_GKs56NsVtjCFQf9EHGn3Q1ycQisN` (`https://costa-rica-breeze-kwba2otsd-krapay.vercel.app`). No Production database migration ran.

## Details

See `docs/DEPLOYMENT-RECORD-2026-12-25.md` and `docs/PHASE-2-TO-9-REPORT.md`.
