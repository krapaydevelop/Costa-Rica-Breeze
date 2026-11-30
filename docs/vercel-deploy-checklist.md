# Vercel Deploy Checklist — Costa Rica Breeze

## Environment Variables Required (names only)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `TEST_USER_PASSWORD` (if running tests in preview)
- `TEST_USERS_ALLOWED`
- `NEXT_PUBLIC_GA_ID` (optional, SEO)
- `NEXT_PUBLIC_GTM_ID` (optional, SEO)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (optional, SEO)
- `NEXT_PUBLIC_SITE_URL` (set to preview URL)

## Build Configuration
- Build command: `npm run build`
- Output directory: `.next`
- Node version: 24.x (or 20.x LTS)
- Install command: `npm install`

## Migration Status
- Live DB: `uxpkvytqgosbzdemsnvw` (Supabase cloud)
- Migrations applied: 20260102000000, 20260103000000, 20260103000001, 20260103000002, 20260104000000, 20260104000002, 20260104000003, 20260104000004, 20260129000000
- Migration 000004: applied and verified — do not touch
- New migration 20260129000000 (SEO fields): NOT yet applied to live DB — must apply before deploy

## Vercel-Specific Config
- `vercel.json` (if needed): `{ "framework": "nextjs" }`
- Image domains: configure `next.config.js` `images.remotePatterns` for Supabase storage URL
- `NODE_TLS_REJECT_UNAUTHORIZED`: must NOT be set to 0 in production

## Production Deploy Blockers
1. Owner approval required for production deploy
2. Migration 20260129000000 not yet applied to live DB
3. Owner-pending content (prices, hours, TIN, DPO contact) not yet supplied
4. 45 images not yet uploaded via pipeline
5. Email verification (a)(b) deferred — rate limit reset needed
6. Playwright auth-session issue blocks automated trace

## Preview Deploy (permitted)
- Status: NOT YET EXECUTED — requires owner go-ahead
- Would need: env vars set in Vercel dashboard, migration applied, build verified
EOF
echo "done"