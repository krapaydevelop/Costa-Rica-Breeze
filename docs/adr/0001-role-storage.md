# ADR 0001 — Role storage and `current_user_role()`

**Status:** proposed · **Phase:** 1 (first migration)

## Context

`profiles.role` is the source of truth for authorisation, but reading it inside RLS policies on `profiles` causes infinite recursion, and any `authenticated` user with `UPDATE` on the table can escalate their own role.

## Decision

- `REVOKE UPDATE (role) ON profiles FROM authenticated`; no RLS `UPDATE` policy permits a role change.
- A `SECURITY DEFINER` function `public.current_user_role()` returns the caller's role with `SET search_path = public, pg_temp`; `GRANT EXECUTE` to `authenticated` only.
- Policies call this function; never read `profiles.role` directly.
- Role changes happen only via a service-role server action that also writes `audit_logs`.
- A `BEFORE UPDATE` trigger on `profiles` raises if `NEW.role <> OLD.role` and the session is not the service role.

## Consequences

No recursion; no self-escalation; every role change is audited. Role reads require a function call (small overhead).

## Testing

Each of `anon`, `dept_staff`, `manager`, `super_admin` attempts SELECT/UPDATE on `profiles` — the first three must fail, the fourth succeeds only for self.

## Alternatives

Embed role in JWT claims (faster, but stale until token refresh; rejected — correctness over latency at this scale).
