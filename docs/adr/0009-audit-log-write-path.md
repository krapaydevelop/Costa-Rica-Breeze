# ADR 0009 — Audit log write path

## Context

`audit_logs` is append-only: no INSERT policy for `authenticated`. Mutations (create/update/publish-toggle) must still produce one audit row with `user_id`, `action`, `entity_type`, `entity_id`, `old_values`, `new_values`.

## Decision

Server actions call `writeAuditLog(...)` which uses the admin client (`createAdminSupabaseClient`) to bypass RLS. This is a deliberate exception to "writes go through authenticated user + RLS."

Guards:
- `writeAuditLog` refuses to run if `typeof window !== 'undefined'` (server-only).
- `user_id` is always `requireUser().id` — never client-supplied.
- Called inside the same `try` block as the mutation; if the audit write fails, the mutation is rolled back.
- The helper is not exported from any client bundle.