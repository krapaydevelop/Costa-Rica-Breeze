# Incident: Admin publishing failure — digest 2048275131

**Date:** 2026-12-31  
**Severity:** High (blocks all admin content publishing)  
**Status:** Fixed at configuration level; pending production runbook verification  
**Discovered:** Production site loads publicly, but publishing content through the admin dashboard returned Next.js 500 with digest `2048275131`.

## Symptom

- `https://www.costaricabreeze.club` public pages load normally.
- Any admin publish operation (toggling `published`, creating/updating content via server actions) returns an application error with digest `2048275131`.
- The digest is a Next.js server-side uncaught-error ID; the named error message lives in Vercel runtime logs, which this CLI could not read (403 Not authorized).

## Root cause

**Env var NAME mismatch — not "zero env vars."**

Production had Supabase env vars configured under the `COSTA_RICA_BREEZE_*` prefix (e.g. `COSTA_RICA_BREEZE_SUPABASE_URL`, `COSTA_RICA_BREEZE_SUPABASE_ANON_KEY`, `COSTA_RICA_BREEZE_SUPABASE_SERVICE_ROLE_KEY`), while the application code reads:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` fallback)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only)

`src/lib/env.ts:assertSupabaseConfigured("server")` throws `Missing required env var: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (...)` whenever any of the names the code reads is absent. Every admin publish path routes through `createServerSupabaseClient()` → `assertSupabaseConfigured("server")`, so the throw becomes an uncaught server error → Next.js 500 with digest `2048275131`.

Public pages were unaffected because they degrade to fallback data (`src/lib/site-settings.ts` `FALLBACK`) and do not hit the guard at request time — explaining the "public works, admin doesn't" asymmetry.

## Evidence

- `/api/health` on production now returns:
  ```json
  {"ok":true,"version":"0.1.0","env":{"supabaseUrl":true,"supabaseAnonKey":true,"serviceKey":true},"node_env":"production"}
  ```
  All three env booleans are `true` after the rename.
- `src/lib/env.ts:6-22` — `assertSupabaseConfigured` reads `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`/`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; `getServiceRoleKey()` (line 48) reads `SUPABASE_SERVICE_ROLE_KEY`.
- Earlier `vercel env ls` output "No Environment Variables found for krapay/costa-rica-browse" was confounded by a Vercel project-name typo in the CLI output ("costa-rica-browse" vs "costa-rica-breeze") plus 403 authorization on this CLI identity, so it could not confirm which project serves `www.costaricabreeze.club` or the exact var names present.

## Fix

The owner renamed/added the three required env vars in Vercel Production (and Preview) under the exact names the code reads:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only, never `NEXT_PUBLIC_`-prefixed)

Then redeployed production. No code change was required — the application code already read the correct names; the production environment simply used different names.

## Verification status

**Configuration fix applied; production verification pending.**

The incident record intentionally does NOT claim the digest-to-cause correlation is proven:
- This CLI receives `403 Not authorized` on `vercel env ls` and `vercel logs runtime` (not a Vercel team owner), so it cannot read runtime logs to confirm digest `2048275131` is absent.
- The owner must complete runbook `docs/verification/admin-publish-post-env.md` steps 2–5: admin login, publish one item, confirm the row in Supabase, confirm the public page reflects it, and read runtime logs to confirm the digest is absent.

Until runbook step 5 passes, status is "fixed at configuration level, pending production verification" — not "closed."

## Timeline

- 2026-11-29: Incident surfaced; initial (incorrect) hypothesis of "zero env vars" formed from incomplete CLI evidence.
- 2026-12-31: Env var name mismatch identified as true root cause; `/api/health` confirms all three vars present under correct names; owner redeployed production.

## Files touched

- `docs/incidents/admin-publish-2048275131.md` — this record (new)
- `docs/verification/admin-publish-post-env.md` — existing runbook (referenced, not modified)

## Lessons

1. Env var presence checks must verify exact names, not just that "some vars exist." A `COSTA_RICA_BREEZE_*` vs `NEXT_PUBLIC_SUPABASE_*` prefix mismatch fails silently until the feature that reads it is used.
2. `assertSupabaseConfigured` throws with a specific named error; this should be surfaced more visibly in admin UI rather than becoming a generic Next.js 500 digest.
3. Vercel CLI `env ls`/`logs` authorization (403) blocked independent verification — runtime-log access should be granted to the deploying identity for future incidents.
