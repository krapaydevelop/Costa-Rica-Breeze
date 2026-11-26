# ADR 0003 — Public write path via SECURITY DEFINER RPC

**Status:** proposed · **Phase:** 1

## Context

Anonymous users must create bookings and enquiries. Two paths: (a) an API route using the service-role key; (b) a `SECURITY DEFINER` RPC called by `anon`/`authenticated`.

## Decision

`public.create_booking(jsonb) → jsonb` and `public.create_enquiry(jsonb) → jsonb`, both `SET search_path = public, pg_temp`, both validating inside the function with `CHECK`/`RAISE`, both checking a `request_throttle(ip_hash, endpoint, minute_bucket)` table and a 10-minute `dedupe_hash` partial unique index. `GRANT EXECUTE … TO anon, authenticated` (logged-in super-admins submitting a public enquiry must not be denied). The service-role key never appears in a request path.

## Consequences

The function body is the only write surface; RLS still applies everywhere else. Business logic lives in SQL (less testable in JS; covered by pgTAP).

## Testing

pgTAP for each validation branch; one integration test from the Next.js route using the anon key.

## Alternatives

API route + service role (rejected — C3 in the findings register); direct INSERT with anon + RLS (rejected — dedupe/throttle/reference generation are hard to express safely in an INSERT policy).
