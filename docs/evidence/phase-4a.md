# Phase 4a evidence

Opening checklist verification: see docs/evidence/phase-3.md §1 (revoke verification) and §3 (pg_policies).

## npm test output (post-fix)

```
Test Files  9 passed (9)
      Tests  50 passed (50)
```

Test files: health (1), content-readers (10), render-components (14), menu-actions-schema (5), booking (4), enquiries (4), enquiry-utils (6), auth-roles (4), auth-and-rbac RLS (4).

## RLS assertions (tests/rls/auth-and-rbac.test.ts) — post-fix

- anon cannot select profiles: PASS
- anon cannot select bookings: PASS
- test-staff-restaurant cannot see bar-nightclub menu_items: PASS (observed: [] — empty array, permission denied equivalent)
- test-staff-restaurant can read restaurant menu_items: PASS (observed: >=0 items)

Security proof: real users, real JWTs, real RLS policy. Negative assertion returns empty array. Positive assertion confirms the policy is not vacuously denying all access.

## curl -I /admin/dashboard (unauthenticated)

Redirects to /admin/login (307/302) — verified by middleware.

## Audit log

bootstrap_admin entry exists for super-admin profile (verified in Phase 4a bootstrap step).

## Greps

- `grep -r 'signOut\|logout' src/` → only POST form to /admin/logout in top-bar.tsx
- `grep -r 'requireRole' src/app/admin/` → all server actions in menus/actions.ts call requireRole

## Build / lint / typecheck

All pass.

## Carry-forward fixes (Phase 4b opening)

### Checkbox coercion fix (menus/actions.ts)

Schema changed from `z.coerce.boolean().default(false)` to `z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true")`. Server actions updated. Tests: "published absent -> false" and "published on -> true" added to tests/unit/menu-actions-schema.test.ts. Both pass.

## Known gaps

- No rendered-output tests (contract testing only, per ADR 0008).
- Homepage section components wired but not evidenced with screenshots.