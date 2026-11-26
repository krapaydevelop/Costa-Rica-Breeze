# ADR 0005 — Permissions matrix

**Status:** proposed, **pending owner sign-off** · **Phase:** 4 (blocks Phase 4, not Phase 1)

## Context

"Manager — no authority to change super-administrator permissions" implies Managers *can* change other users' roles, which is almost certainly unintended and creates a privilege-escalation path.

## Decision

Matrix per supervisor D.2. Load-bearing rows:

- change any user's role — `super_admin` only
- manage user accounts — `super_admin` only
- edit `site_settings_private` — `super_admin` only
- read `audit_logs` — `super_admin` only

All other rows per D.2.

## Consequences

No path from Manager to Super Admin. If operational coverage becomes a real problem, a follow-up ADR can add "Manager can create Manager".

## Testing

RLS suite asserts `manager` cannot UPDATE `profiles.role`, cannot INSERT `profiles` with `role='super_admin'`, cannot SELECT `site_settings_private`.

## Alternatives

Manager can manage Editors and Department Staff only — rejected for v1 (adds a second permission tier; revisit if needed operationally).
