> Historical snapshot; current status is superseded by `docs/DEPLOYMENT-RECORD-2026-12-24.md` and `docs/PHASE-3-TO-9-REPORT.md`.

# Vercel Environment Variable Checklist — costa-rica-breeze

**Status:** No env vars configured in any Vercel environment (verified 2026-11-29 via `vercel env ls`). Production deploy (Gate A) is blocked until the Owner supplies the vars below. This document lists **names only** — never paste values into tickets, chat, or this file.

## Where to obtain values

Supabase Dashboard → your project → **Project Settings → API**. Reference only; do not paste values here.

---

## Required: Preview environment

| #   | Env var name                    | Type                             | Where obtained                                        | Routes that depend on it                                                                                                                                      | `vercel env add` command                               |
| --- | ------------------------------- | -------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | `NEXT_PUBLIC_SUPABASE_URL`      | `NEXT_PUBLIC_` (build + runtime) | Supabase → Settings → API → Project URL               | All `/admin/*` routes, middleware, `/api/health`, all server actions                                                                                          | `vercel env add NEXT_PUBLIC_SUPABASE_URL preview`      |
| 2   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_` (build + runtime) | Supabase → Settings → API → anon/public key           | All `/admin/*` routes, middleware, `/api/health`, all server actions                                                                                          | `vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview` |
| 3   | `SUPABASE_SERVICE_ROLE_KEY`     | Server-only (runtime)            | Supabase → Settings → API → service_role key (secret) | Admin server actions (audit log, users, gallery, events, menus, faqs, promotions, service-packages, settings, services), `/api/health`, export route handlers | `vercel env add SUPABASE_SERVICE_ROLE_KEY preview`     |

## Required: Production environment

Same three variables, same sources, `production` instead of `preview`:

| #   | Env var name                    | Type                             | Where obtained                                        | Routes that depend on it                                                                                                                                      | `vercel env add` command                                  |
| --- | ------------------------------- | -------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | `NEXT_PUBLIC_SUPABASE_URL`      | `NEXT_PUBLIC_` (build + runtime) | Supabase → Settings → API → Project URL               | All `/admin/*` routes, middleware, `/api/health`, all server actions                                                                                          | `vercel env add NEXT_PUBLIC_SUPABASE_URL production`      |
| 2   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_` (build + runtime) | Supabase → Settings → API → anon/public key           | All `/admin/*` routes, middleware, `/api/health`, all server actions                                                                                          | `vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production` |
| 3   | `SUPABASE_SERVICE_ROLE_KEY`     | Server-only (runtime)            | Supabase → Settings → API → service_role key (secret) | Admin server actions (audit log, users, gallery, events, menus, faqs, promotions, service-packages, settings, services), `/api/health`, export route handlers | `vercel env add SUPABASE_SERVICE_ROLE_KEY production`     |

---

## Optional

| Env var name           | Type                             | Purpose                                                                                                                                                              | `vercel env add` command                         |
| ---------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `NEXT_PUBLIC_GA_ID`    | `NEXT_PUBLIC_` (build + runtime) | Google Analytics — app silently skips GA if absent (`src/lib/analytics/events.ts`)                                                                                   | `vercel env add NEXT_PUBLIC_GA_ID production`    |
| `NEXT_PUBLIC_SITE_URL` | `NEXT_PUBLIC_` (build + runtime) | Canonical URL for sitemap/robots/metadata — defaults to `http://localhost:3000` if absent (`src/app/robots.ts`); must be set to the production domain before go-live | `vercel env add NEXT_PUBLIC_SITE_URL production` |

## Application-wide env var inventory (authoritative)

Source: `grep -rn "process.env" src/` — this is the complete list the application reads.

| Var name                               | Read from                                       | Notes                                                           |
| -------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | `src/lib/env.ts`, `src/app/api/health/route.ts` | Required                                                        |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`        | `src/lib/env.ts`, `src/app/api/health/route.ts` | Required (falls back to `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `src/lib/env.ts`                                | Optional alternate name for the anon key                        |
| `SUPABASE_SERVICE_ROLE_KEY`            | `src/lib/env.ts`, `src/app/api/health/route.ts` | Server-only, required for admin actions                         |
| `NEXT_PUBLIC_GA_ID`                    | `src/lib/analytics/events.ts`                   | Optional                                                        |
| `NEXT_PUBLIC_SITE_URL`                 | `src/app/robots.ts`                             | Optional until go-live                                          |
| `npm_package_version`                  | `src/app/api/health/route.ts`                   | Set by npm runtime, not Owner                                   |
| `NODE_ENV`                             | `src/app/api/health/route.ts`                   | Set by Next.js runtime, not Owner                               |

## Runtime behaviour with vars missing

- Named server-side error thrown by `src/lib/env.ts` → `assertSupabaseConfigured()` — e.g. `Missing required env var: NEXT_PUBLIC_SUPABASE_URL (server)`. Appears in server logs only; the HTTP response is a generic 500 (dev) or redirect/error page (prod).
- `/api/health` returns `503` with `{ ok: false, env: { supabaseUrl: false, supabaseAnonKey: false, serviceKey: false } }` — booleans only, never values.

## Pre-deploy gate (Gate A) — Owner checklist

- [ ] `NEXT_PUBLIC_SUPABASE_URL` added to Preview environment
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` added to Preview environment
- [ ] `SUPABASE_SERVICE_ROLE_KEY` added to Preview environment
- [ ] Same three added to Production environment
- [ ] `vercel env ls` re-run to confirm names only
- [ ] Preview deploy executed and build log checked for zero `Supabase not configured` errors
- [ ] `/api/health` on the preview URL returns 200
- [ ] Only after the above: production deploy (`vercel --prod`)

## Out of scope for this document

- Migration `20260129000000` — unapplied, must not be applied by this deploy.
- `NODE_TLS_REJECT_UNAUTHORIZED=0` — security finding on the dev machine; Owner decision.
- Domain / DNS changes.
