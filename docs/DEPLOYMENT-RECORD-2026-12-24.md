# Deployment record — 24 December 2026

- Project: `krapay/costa-rica-breeze`
- Task branch: `phase-2-to-9-complete-site-run`
- Latest task commit verified on GitHub: `ed0b8886c30a017f68b02a49372eb1053cea1172` (documentation synchronization; code changes at `104023f10ebfec0bbe5b10e761d2ad938174a109`)
- Production branch: `main`
- Production deployment: not performed
- Production migration: not performed
- Previous production URL: `https://costa-rica-breeze.vercel.app`
- Custom domain: `https://www.costaricabreeze.club` (DNS/domain settings untouched)
- Build: passed locally after SEO and accessibility follow-up; existing Edge Runtime static-generation warning remains
- Tests: blocked by isolated Supabase test environment guard before test discovery
- Local mobile Playwright/axe: zero violations and no horizontal overflow on five public routes
- Read-only current live `/`, `/sitemap.xml`, `/robots.txt`: HTTP 200; live homepage had no Playwright page exception. These responses are from the existing deployment.
- Local sitemap: 12 custom-domain URLs, no Vercel host. `robots.txt` points to the custom-domain sitemap.
- Reason not deployed: Phase 9 isolated-test and safe migration/rollback gates remain unsatisfied.
