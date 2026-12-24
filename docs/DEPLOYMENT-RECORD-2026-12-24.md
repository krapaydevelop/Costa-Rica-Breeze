# Production deployment record — 24 December 2026

- Project: `krapay/costa-rica-breeze`
- Task branch: `full-run-phases-3-to-10`
- Code SHA deployed: `d42f102fac18e8631da2ae618ce1587954b63600`
- Deployment ID: `dpl_usuHaXiGXSizdwioaEwFP38BiaDV`
- Deployment URL: `https://costa-rica-breeze-medneal4w-krapay.vercel.app`
- Target/status: Production / Ready
- Created: 2026-12-24 04:56:01 UTC
- Custom-domain alias: `https://www.costaricabreeze.club/` (also `https://costaricabreeze.club/`)
- Prior Ready production deployment for rollback: `dpl_GHkG24pFQCFga9Zu1519HMmTcCTU` (`https://costa-rica-breeze-3qz81xvjl-krapay.vercel.app`)
- DNS and Vercel domain settings: unchanged.
- Supabase migration/database: unchanged; the identity migration remains unapplied because Supabase CLI access and a verified rollback snapshot were not available.
- Recovery tag: `backup-pre-deploy-20261224-070530` (pushed to origin).

## Post-deployment verification

| Check | Result |
| --- | --- |
| Homepage `/` | HTTP 200 |
| All 12 public routes | HTTP 200; live fetch found titles and H1s. The 38-check local Playwright suite passed. |
| Sitemap | HTTP 200; valid XML; exactly 12 URLs; all use the custom domain; no Vercel host |
| Robots | HTTP 200; references the custom-domain sitemap |
| `/api/health` | HTTP 200, `ok: true`; response exposed only configuration-presence booleans |
| Retired `+256 774 313 967` | Absent from live homepage and contact HTML |
| Confirmed call and WhatsApp contacts | Both present on live contact page |
| DPO mailbox | `costaricabreeze05@gmail.com` present on live privacy page |
| Massage menu | All nine confirmed treatment names and listed prices present on `/sauna-steam` |
| Opening hours | “24 hours” present on live homepage |
| Analytics enablement | Vercel CLI confirmed `enabled: true`; generated script returned HTTP 200 in browser |
| Analytics page-view ingestion | Not verified. Headless Chromium is detected by Vercel's script and does not generate an eligible visitor event; the Vercel MCP dashboard request is blocked by team-scope HTTP 403. No Analytics counts are claimed. |
| Service contact CTA | "Contact the team" link present on all six department pages, including events |

## QA before deployment

- `npm run build`: passed; existing Edge Runtime/static-generation warning remains.
- `npm run lint`: passed; `next lint` deprecation notice remains.
- `npm run typecheck`: passed.
- `npm audit --omit=dev`: zero vulnerabilities.
- `npx playwright test`: 38 passed (mobile and desktop responsive/accessibility suite).
- `npm test`: stopped in global setup before tests ran because the isolated Supabase test project and `CRB_TEST_ENVIRONMENT=isolated` are not configured. The safety guard was not bypassed.
- Full `npm audit`: 8 development dependency findings (1 low, 3 moderate, 4 critical); no test-stack bulk upgrade was applied.
- No `public/` file was modified, deleted, or renamed.

## Rollback

If a regression is confirmed, restore prior deployment `dpl_GHkG24pFQCFga9Zu1519HMmTcCTU` through Vercel's rollback flow and re-run the route, sitemap, robots, API health and browser checks. No database rollback is needed because this deployment did not apply a migration.

## Follow-up task work — not deployed

On 24 December 2026 the task branch `full-run-phases-3-to-10` was continued from `b61704033d264030c04f84592eebd63a35e8fe66`. Implementation commit `6ff2992` was pushed to that branch; `main` was not changed. Local lint, typecheck, production build, production dependency audit, 46 Playwright checks, and desktop/iPhone 17 homepage visual captures passed after the latest changes. `npm test` remains blocked by its configured guard requiring an isolated Supabase project or branch. This follow-up was not deployed and does not change the production deployment above.

Read-only live recheck during this follow-up found all 12 public routes, sitemap and robots returning HTTP 200. The live Contact, Privacy and Terms pages still include the old mailbox and do not yet use the approved contact destinations. The live old Bizzy Band WebP still returns HTTP 200; the corrected replacement returns HTTP 404 because this follow-up is not deployed. These results remain outstanding production fixes until the release gate clears.
