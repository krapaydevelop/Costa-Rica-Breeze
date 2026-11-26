# Row Level Security tests — documented matrix

RLS bugs are invisible to UI-level tests. These tests are documented now
and will be executed in Phase 4+ once authentication and a local Supabase
instance are in place.

## Roles under test

- `anon` — no session
- `department_staff` — one department assigned
- `manager` — all-department staff role
- `super_admin` — full access

## Matrix

| Table | anon | department_staff | manager | super_admin |
|---|---|---|---|---|
| departments | SELECT where published=true | SELECT where published=true | SELECT all; INSERT/UPDATE/DELETE | full |
| profiles | — | SELECT self only | SELECT self only | SELECT all |
| site_settings_public | SELECT | SELECT | SELECT + UPDATE | SELECT + UPDATE |
| site_settings_private | — | — | — | SELECT |
| bookings | — (writes via RPC only) | SELECT/UPDATE own dept only | SELECT/UPDATE all | full |
| enquiries | — (writes via RPC only) | SELECT own dept only | SELECT/UPDATE all | full |
| request_throttle | — | — | — | via SECURITY DEFINER only |
| audit_logs | — | — | — | SELECT only (no UPDATE/DELETE for anyone) |

## Critical assertions

1. `anon` cannot SELECT from `bookings`, `enquiries`, `profiles`,
   `site_settings_private`, `audit_logs`, `request_throttle`.
2. `authenticated` cannot UPDATE `profiles.role` (column revoked).
3. `authenticated` cannot INSERT into `audit_logs`.
4. `department_staff` in department A cannot read department B's bookings.
5. `manager` cannot read `site_settings_private` (super_admin only).
6. `create_booking` RPC is executable by `anon` and `authenticated`, and
   returns a reference for valid payloads.
7. `create_booking` rejects payloads with invalid `booking_type`, missing
   phone, or a honeypot hit (server-side validation matches client-side).
8. `create_booking` rejects the 11th request from the same `ip_hash` in the
   same minute.

## Execution environment (deferred to Phase 4)

```
npx supabase start
npx supabase db reset
# Seed test users of each role via scripts/seed-test-users.ts
# Run tests with vitest in tests/rls/*.test.ts using three Supabase clients
# (anon key, staff JWT, manager JWT, super_admin JWT)
```

## Phase 1 status

Documented. Not executed. Phase 1 acceptance does not require RLS execution.
