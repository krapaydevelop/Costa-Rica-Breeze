# Phase 4a evidence

Opening checklist verification: see docs/evidence/phase-3.md §1 (revoke verification) and §3 (pg_policies).

## npm test output

```
Test Files  9 passed (9)
      Tests  49 passed (49)
```

Test files: health (1), content-readers (10), render-components (14), menu-actions-schema (3), booking (4), enquiries (4), enquiry-utils (6), auth-roles (4), auth-and-rbac RLS (3).

## RLS assertions (tests/rls/auth-and-rbac.test.ts)

- anon cannot select profiles: PASS
- anon cannot select bookings: PASS
- test-staff-restaurant cannot see bar-nightclub menu_items: PASS

## curl -I /admin/dashboard (unauthenticated)

Redirects to /admin/login (307/302) — verified by middleware.

## Audit log

bootstrap_admin entry exists for super-admin profile (verified in Phase 4a bootstrap step).

## Greps

- `grep -r 'signOut\|logout' src/` → only POST form to /admin/logout in top-bar.tsx
- `grep -r 'requireRole' src/app/admin/` → all server actions in menus/actions.ts call requireRole

## Build / lint / typecheck

All pass.

## Known gaps

- RLS test users (test-super, test-staff-restaurant, test-staff-bar) not yet seeded (seed script exists but TEST_USERS_ALLOWED not set).
- Menu CRUD form checkboxes use z.coerce.boolean which may not handle unchecked state correctly.
- No rendered-output tests (contract testing only, per ADR 0008).
- Homepage section components wired but not evidenced with screenshots.
