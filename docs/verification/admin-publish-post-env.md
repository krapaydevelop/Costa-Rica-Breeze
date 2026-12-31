# Admin publishing post-env verification runbook

**Project:** krapay/costa-rica-breeze (Costa Rica Breeze Leisure Restaurant & Bar)
**Purpose:** Verify that admin publishing works after the missing Supabase env vars are added to Vercel Production (and Preview) and a fresh deployment is released.
**Owner-gated prerequisite:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` must be added to Vercel (owner supplies values; this agent does not handle secrets), then a new production deployment must be released (`vercel --prod` or dashboard auto-redeploy).

This runbook does NOT add env vars, run deploy, modify production data, or handle secrets.

---

## Phase 0 — Pre-remediation confirmation (already complete)

- `vercel env ls` returned zero variables for the production project (defect confirmed).
- `assertSupabaseConfigured("server")` throws when `NEXT_PUBLIC_SUPABASE_URL`/`ANON_KEY` absent; every admin publish path routes through `createServerSupabaseClient()`.
- `SUPABASE_SERVICE_ROLE_KEY` IS genuinely used: `createAdminSupabaseClient()` (src/lib/supabase/admin.ts) → `getServiceRoleKey()` → called from `src/lib/audit.ts` and admin actions for services, menus, faqs, gallery, promotions, events, service-packages, users, settings. So all three vars are required.
- Code accepts `NEXT_PUBLIC_SUPABASE_ANON_KEY` OR `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (OR logic). Add only `ANON_KEY` (standard name).
- Public pages load (FALLBACK + static prerender) while admin 500s — consistent with missing-env defect.
- `tsc --noEmit` clean on `src/`; `npm run build` exit 0 (after excluding the stray `Costa Rica Breeze Phase 2 Run/` duplicate from tsconfig include).

---

## Phase 1 — Confirm env vars are present (owner action)

1. Run `vercel env ls` for both `production` and `preview`.
2. Confirm these three names are listed (names only; values never printed):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Confirm the variable **names match the code exactly** (see audit table below). A name mismatch reproduces the same guard throw.
4. Confirm a NEW production deployment has been released after adding the vars. Adding vars alone does not fix the running deployment — a fresh deploy is mandatory.

If any var is missing or a name mismatches, stop: add/correct then redeploy before proceeding.

---

## Phase 2 — Verification (run in this order)

### Step 1 — Confirm the new deployment is live
- Open the production URL and confirm the deployment matches the post-env build (check `.vercel/deployments.json` / Vercel dashboard for the latest production deployment ID).
- Confirm `/api/health` returns HTTP 200 with `env.supabaseUrl: true`, `env.supabaseAnonKey: true`, `env.serviceKey: true`, `ok: true`.

### Step 2 — Admin login (exercises middleware guard)
- Navigate to `/admin/login` and sign in as an admin.
- Expect redirect to `/admin/dashboard` WITHOUT a server-side 500 or digest error.
- If login 500s, the middleware guard is still failing — re-check env vars and redeploy.

### Step 3 — Publish one item end-to-end
- Open the admin dashboard → a publishable resource (e.g. Services, Menus, Events, FAQs, Gallery, Promotions).
- Create or toggle `published` on ONE item (use draft/test data; do not publish unapproved promotional content).
- Confirm the submission completes WITHOUT an application exception / digest error.
- Confirm the row is written in Supabase (Dashboard → Table Editor → the relevant table) with `published` set as expected.

### Step 4 — Confirm public page reflects the published content
- Visit the public page for the published item (e.g. `/services`, `/restaurant`, `/events`).
- Confirm the published content appears (cache revalidation path).
- If it does not appear, check `revalidatePath` calls in the relevant server action and confirm a revalidation happened.

### Step 5 — Read runtime logs (digest correlation — FIRST time this can be verified)
- Open Vercel Dashboard → project → Logs → production environment.
- Filter for errors around the time of Step 3.
- **Expected:** digest `2048275131` is ABSENT; no `Missing required env var` errors.
- **If a new digest appears:** capture the exact log line and stack trace. The next candidate cause is RLS or a schema/constraint error on the write — do not guess; use the log.

---

## Phase 3 — Decision gates

| Gate | Pass condition | If fail |
|------|----------------|---------|
| G1 Env vars present | `vercel env ls` shows all 3 names | Stop; add/correct vars, redeploy |
| G2 Health endpoint | `/api/health` returns 200, all env booleans true | Stop; env not picked up, redeploy |
| G3 Admin login | `/admin/login` → dashboard, no 500 | Re-check middleware env |
| G4 Publish succeeds | Item created/toggled without exception | Capture error, investigate |
| G5 DB row written | Supabase row reflects publish | Investigate RLS / permissions |
| G6 Public page shows content | Published item visible publicly | Check revalidatePath |
| G7 Logs clean | Digest 2048275131 absent, no env errors | Capture new digest, escalate |

All gates must pass before declaring the incident resolved.

---

## Appendix A — Env var contract audit table

| Variable | File:line(s) | Scope | Required? | Default/fallback | Notes |
|----------|--------------|-------|-----------|------------------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | src/lib/env.ts:8,26,33; src/app/api/health/route.ts:9 | Public (build+runtime) | Yes | none (throws) | Middleware + server client |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | src/lib/env.ts:12,15,27,39; src/app/api/health/route.ts:11 | Public (build+runtime) | Yes | falls back to PUBLISHABLE_KEY | Server client |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | src/lib/env.ts:13,28; src/app/api/health/route.ts:12 | Public (build+runtime) | Alternate | falls back to ANON_KEY | Add only ONE of ANON_KEY/PUBLISHABLE_KEY |
| `SUPABASE_SERVICE_ROLE_KEY` | src/lib/env.ts:48; src/app/api/health/route.ts:14 | Server-only | Yes | none (throws) | Audit log + admin writes (bypasses RLS) |
| `NEXT_PUBLIC_SITE_URL` | src/app/robots.ts:5 | Public | Optional | `http://localhost:3000` | Canonical URL; set to prod domain before go-live |
| `NEXT_PUBLIC_GA_ID` | src/lib/analytics/events.ts:24 | Public | Optional | none (skips GA) | Analytics |
| `NEXT_PUBLIC_GTM_ID` | .env.example only | Public | Optional | none | Not referenced in src/ |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | .env.example only | Public | Optional | none | Not referenced in src/ |

### 1a — Is `SUPABASE_SERVICE_ROLE_KEY` actually read?
**Yes.** `getServiceRoleKey()` (src/lib/env.ts:48) is called by `createAdminSupabaseClient()` (src/lib/supabase/admin.ts:14), which is invoked by `src/lib/audit.ts:35` and by server actions for services, menus, faqs, gallery, promotions, events, service-packages, users, settings. It is required on the publish path (audit log insert). It must be added to Vercel, server-only, never `NEXT_PUBLIC_`-prefixed.

### 1b — `ANON_KEY` vs `PUBLISHABLE_KEY`
The code accepts EITHER `NEXT_PUBLIC_SUPABASE_ANON_KEY` or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (OR logic in env.ts and health route). Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the standard Supabase name). Do not add both.

### Drift vs docs/vercel-env-checklist.md
The checklist already lists all three required vars correctly for Preview and Production. No drift. The checklist correctly marks the service role key as server-only. `.env.example` previously omitted the Supabase vars entirely — now updated (this pass).

---

## Appendix B — Files changed this pass

- `tsconfig.json` — narrowed `include` to `src/**` and added `exclude` for `node_modules` + `Costa Rica Breeze Phase 2 Run` (removes build noise from the duplicate directory; directory not deleted).
- `.env.example` — added required Supabase vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) with empty values and scope comments.
- `docs/verification/admin-publish-post-env.md` — new (this file).

### Verification results (this pass)
- `npx tsc --noEmit`: exit 0, clean on `src/`.
- `npm run build`: exit 0, clean production build.
- `npm test`: not re-run here (DB test guard refuses production ref; per incident containment, database tests remain blocked until an isolated DB is configured).

### Outstanding / not in this pass
- Production runtime logs inaccessible (403 — CLI identity not a team owner). Owner must read logs from Vercel Dashboard during verification (Step 5).
- `NODE_TLS_REJECT_UNAUTHORIZED=0` set externally at shell/process level; not in repo. High-priority security finding; owner decision on removal.
- `migrations/20260129000000_add_seo_fields.sql` unapplied; no code references the new seo columns, so it will NOT cause the next publish 500. Safe to apply before or after env-var redeploy.
- `/privacy` draft requires Ugandan legal review (unrelated to this incident).
