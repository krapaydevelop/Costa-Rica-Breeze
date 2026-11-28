# Incident: Auth hook misbinding — magic-link/recovery HTTP 500

**Date:** 2026-11-28
**Severity:** High (blocks magic-link and password recovery flows)
**Discovered:** During Phase 4b, when testing password recovery end-to-end.

## Symptom
Magic-link and password recovery flows return HTTP 500. Password login (email/password) works fine. Phase 4a verified email/password login but never tested recovery end-to-end.

## Root cause
`public.create_enquiry` (a `SECURITY DEFINER` RPC with `EXECUTE` granted to `anon` and `authenticated`) was bound as a Supabase Auth hook — likely a **Send Email** hook or **Before User Created** hook. Auth events (magic link, recovery) invoke the hook, but `create_enquiry` expects `customer_name`, `phone`, `message` and has throttled, validated signature. Auth events supply none of those fields, so the hook call fails with 500 before Supabase's default mailer runs.

## Origin
Not yet determined. Candidates: leftover from Phase 4a test setup, Dashboard mis-click during bootstrap, or pre-existing since Phase 1. Do not speculate.

## Fix applied
Auth hook binding disabled via Supabase Dashboard → Authentication → Hooks. `public.create_enquiry` was **not** modified — its validation, throttle, and dedupe logic remain intact. The function is still used by the public contact form.

## Log evidence

- **14:12:48 UTC** — `/recover`, Auth action `user_recovery_requested`; hook `pg-functions://postgres/public/create_enquiry` failed with `ERROR: invalid customer_name (SQLSTATE P0001)`. HTTP 500. Request ID: `01a22280-61bd-7a20-8479-b8c9eabb0712`.
- **14:13:11 UTC** — `/magiclink`, same hook and error; HTTP 500. Request ID: `01a22280-bb8b-7cd1-aec3-13b3b80ada27`.

Confirmed: the failing path is the configured Postgres Auth hook, not the Next.js project URL or publishable key. The `auth` schema contains no hook-configuration table — binding is Dashboard-only.
1. Recovery flow: `user_recovery_requested` → HTTP 200 in Auth logs, email dispatched
2. Magic link: `magic_link_requested` → HTTP 200 in Auth logs
3. Contact form: still writes a row to `enquiries` with a `CRB-` reference number

## Guard
Linked from `docs/evidence/phase-4b.md` Carry-forward fixes section.

## Verification note

`.test` addresses are rejected by GoTrue's email validator (`email_address_invalid`) before the hook runs and cannot be used to verify hook status. Verification must use a real inbox (`bookingfarxiyafiska@gmail.com` or another controlled address). Password sign-in (email/password) is unaffected by this validator and works for `.test` accounts.
- `docs/incidents/phase-4b-test-password-exposure.md`
- Phase 4b evidence: `docs/evidence/phase-4b.md`
## Rate limit note

Verification attempts during the fix window were themselves rate-limited by the built-in email provider (2 emails/hour project-wide). Verification must be completed after the bucket refills, using a single attempt per flow against a real inbox (`bookingfarxiyafiska@gmail.com`). `email_address_invalid` 400s on `.test` addresses are expected GoTrue behavior, not hook failures.

EOF