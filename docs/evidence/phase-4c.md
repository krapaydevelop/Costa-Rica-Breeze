# Phase 4c — Evidence

**Date:** 2026-11-28
**Commit at phase start:** d3ea2f0
**ADR 0005:** signed 2026-11-28 (hash d3e2956) — Q1 yes, Q2 accept, Q3 full CRUD
**pg_policies gate:** 0 rows confirmed (commit 08d1e29)

## Migration 000003 — applied

**Before (2026-11-28):** `Success. No rows returned`

**Applied by:** Supabase AI Assistant directly to production DB
**Applied at:** 2026-11-28

**After (8 rows):**
```
faqs | dept_staff_content_write | {authenticated} | ALL
gallery_images | dept_staff_content_write | {authenticated} | ALL
menu_categories | dept_staff_content_write | {authenticated} | ALL
menu_items | dept_staff_content_write | {authenticated} | ALL
promotions | dept_staff_content_write | {authenticated} | ALL
service_categories | dept_staff_content_write | {authenticated} | ALL
service_packages | dept_staff_content_write | {authenticated} | ALL
services | dept_staff_content_write | {authenticated} | ALL
```

**Policy form (all 8 identical):**
- Role: `authenticated`
- Command: `ALL`
- USING: `((SELECT current_user_role()) = 'department_staff') AND (department_id = (SELECT department_id FROM profiles WHERE id = (SELECT auth.uid())))`
- WITH CHECK: identical to USING
- Role and UID lookups wrapped in `SELECT` for statement-level evaluation (performance optimization)

**Rollback SQL:**
```sql
drop policy if exists "dept_staff_content_write" on public.menu_categories;
drop policy if exists "dept_staff_content_write" on public.menu_items;
drop policy if exists "dept_staff_content_write" on public.service_categories;
drop policy if exists "dept_staff_content_write" on public.services;
drop policy if exists "dept_staff_content_write" on public.service_packages;
drop policy if exists "dept_staff_content_write" on public.gallery_images;
drop policy if exists "dept_staff_content_write" on public.promotions;
drop policy if exists "dept_staff_content_write" on public.faqs;
```

## Finding — events not dept_staff-writable

The `events` table has no `department_id` column (confirmed via live schema dump 2026-11-28).
Department-scoped write access cannot be implemented for events without a schema change.
Decision: `events/actions.ts` remains `requireRole(["super_admin", "manager"])`. Events are
manager-controlled in Phase 4c. Dept_staff events access deferred to Phase 5 pending a
schema decision (add `department_id` to events, or leave events site-wide-managed).

## Scoping note — nullable department_id

`gallery_images`, `promotions`, `faqs` have nullable `department_id`. Dept_staff
can only create/edit/delete rows with their own `department_id`; null-department
rows remain manager-only (site-wide content). This is intentional and prevents
dept_staff from creating site-wide content that bypasses their department scope.

## Deferred — Phase 5 schema state

Live schema (dumped 2026-11-28) shows `bookings.seen`, `enquiries.seen`,
`profiles.last_seen_bookings_at`, `profiles.last_seen_enquiries_at`. These are
added by stashed Phase 5 migrations. When Phase 5 resumes, verify whether those
migrations were already applied to the live DB (query pg_policies and
information_schema), and either mark them applied or re-apply cleanly. Do not
assume the stashed state matches the DB state.

## Action file changes

6 action files updated with `requireRole(["super_admin", "manager", "department_staff"])` and
`assertDepartmentOwnership` guard:
- `src/app/admin/(authenticated)/faqs/actions.ts`
- `src/app/admin/(authenticated)/gallery/actions.ts`
- `src/app/admin/(authenticated)/menus/actions.ts`
- `src/app/admin/(authenticated)/promotions/actions.ts`
- `src/app/admin/(authenticated)/service-packages/actions.ts`
- `src/app/admin/(authenticated)/services/actions.ts`

`events/actions.ts` reverted to `requireRole(["super_admin", "manager"])`.

## Sidebar changes

`src/components/admin/sidebar.tsx` — role-aware. `department_staff` sees only:
Dashboard, Menus, Services, Service Packages, Events, FAQs, Gallery, Promotions.
Does not see: Users, Settings, Bookings, Enquiries, Reports.

## Tests

```
Test Files  19 passed (19)
Tests  105 passed (105)
```

New tests added:
- `tests/unit/dept-staff-guards.test.ts` — 5 tests (assertDepartmentOwnership)
- 2 RLS tests in `tests/rls/auth-and-rbac.test.ts` (cross-dept write denied, own-dept write allowed)

## End-to-end dept-staff trace

Pending — to be completed with test-staff-restaurant login.

## Known gaps

- Image upload (Phase 5)
- Bookings/enquiries admin (Phase 5)
- CSV export (Phase 5)
- Website map (Phase 6)
- Turnstile (Phase 6)
- Custom SMTP (Phase 6)
- Events dept_staff access deferred (no department_id column)
- Phase 5 schema state divergence (seen flags, last_seen columns)
