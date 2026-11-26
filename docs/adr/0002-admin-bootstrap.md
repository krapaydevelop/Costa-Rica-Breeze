# ADR 0002 — Admin bootstrap (CLI only)

**Status:** proposed · **Phase:** 1

## Context

Exactly one mechanism may create the first `super_admin`, and it must not be reachable over HTTP. A `/admin/bootstrap` endpoint is the single highest-value target in the application.

## Decision

`scripts/bootstrap-admin.ts` run with `SUPABASE_SERVICE_ROLE_KEY` is the only mechanism. It:

1. Refuses to run if any `super_admin` exists.
2. Creates the auth user via `supabase.auth.admin.createUser` using `ADMIN_BOOTSTRAP_EMAIL`.
3. Inserts `profiles(role='super_admin')` and writes `audit_logs(action='bootstrap_admin')`.
4. Prints a `generateLink` password-reset URL — never a password.

No HTTP endpoint, no UI button, no magic link that creates users.

## Consequences

Bootstrap is unreachable to attackers. Operator needs Node + service role + shell once.

## Testing

Running the script twice must exit non-zero on the second run.

## Alternatives

Supabase dashboard "invite user" + manual `profiles` insert — rejected (two manual steps, orderable incorrectly; the script is idempotent and self-guarding).
