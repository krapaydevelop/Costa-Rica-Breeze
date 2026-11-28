# Phase 4c — Scoping

**Basis:** ADR 0005 signed 2026-11-28 (hash `d3e2956`). Decisions: Q1 yes, Q2 accept department_id scoping, Q3 full CRUD on own department.

**Prerequisites closed:**
- ADR 0005 signed 2026-11-28 (commit `d3e2956`)
- pg_policies check: 0 rows (commit `08d1e29`)
- Phase 4b closed at `b8e0592`

## Deliverables

### 1. Migration 000003 — dept-staff write policies

- File: `supabase/migrations/20260104000003_dept_staff_content_write.sql`
- Content: write policies on 8 content tables (`menu_categories`, `menu_items`, `service_categories`, `services`, `service_packages`, `gallery_images`, `promotions`, `faqs`), each scoped by `department_id = (select department_id from profiles where id = auth.uid())`, `for all to authenticated`, role check = `department_staff` (or higher)
- Precondition: pg_policies check returned **0 rows** on 2026-11-28 (see `docs/evidence/pg-policies-check.md`)
- Post-condition: re-run pg_policies query — expect **8 rows** (one per table), all with `department_staff` in roles
- Rollback: `drop policy <name> on public.<table>;` for each of the 8 policies

### 2. Action files — restore `department_staff` to `requireRole`

Seven content action files currently `requireRole(["super_admin", "manager"])`. Add `"department_staff"`:
- `src/app/admin/(authenticated)/events/actions.ts`
- `src/app/admin/(authenticated)/faqs/actions.ts`
- `src/app/admin/(authenticated)/gallery/actions.ts`
- `src/app/admin/(authenticated)/promotions/actions.ts`
- `src/app/admin/(authenticated)/service-packages/actions.ts`
- `src/app/admin/(authenticated)/services/actions.ts`
- `src/app/admin/(authenticated)/menus/actions.ts`

Each action must also verify department ownership server-side **before** the write — a `department_staff` user attempting to edit a row from another department must throw, even if the action is called directly (the RLS policy is the second line of defense; the action guard is the first).

### 3. Sidebar — show dept-staff their department's items

- `src/components/admin/sidebar.tsx`: for `department_staff`, show only their department's content sections
- `department_staff` must **not** see: `site_settings_private`, `profiles` / `users`, `audit_logs`
- `department_staff` may see: dashboard, their department's menu_items, services, service_packages, events, faqs, gallery, promotions

### 4. Tests — RLS + action guards

**RLS tests** (`tests/rls/auth-and-rbac.test.ts`), 4 new:
1. `test-staff-restaurant` can write a service in restaurant department
2. `test-staff-restaurant` **cannot** write a service in bar-nightclub department (RLS denies or zero rows)
3. `test-staff-restaurant` can update a menu_item in restaurant department
4. `test-staff-restaurant` **cannot** delete a promotion from bar-nightclub department

**Action-guard tests** (`tests/unit/dept-staff-guards.test.ts`), new file:
1. `assertDepartmentOwnership` throws when actor's dept ≠ target row's dept
2. `assertDepartmentOwnership` passes when actor's dept = target row's dept
3. `assertDepartmentOwnership` throws when actor's profile has no `department_id` (department_staff must always have one)

### 5. Evidence file — `docs/evidence/phase-4c.md`

Sections (same pattern as Phase 4b):
- **Migration applied** — pg_policies before (0 rows), pg_policies after (8 rows), migration SQL pasted
- **Action file changes** — `git diff` for each of the 7 files
- **Sidebar changes** — screenshot for dept-staff login, screenshot for manager login, screenshot for super_admin login
- **Tests** — full `npx vitest run --reporter=verbose` output, expect count rise from 99 to ~110
- **End-to-end dept-staff trace** — sign in as `test-staff-restaurant`, create a menu item, verify it appears only in restaurant sections, verify it cannot be seen or edited by `test-staff-bar`
- **Known gaps** — anything deferred to Phase 5/6

## Definition of done

- Migration 000003 applied to live DB; pg_policies shows exactly 8 dept-staff policies
- All 7 action files updated; action guards tested
- Sidebar scoped by role; dept-staff cannot see private settings or user management
- ~110 tests passing (99 Phase 4b + 4 RLS + 3 action guards + a small number of additional menu-item/update-path tests)
- End-to-end dept-staff trace recorded in evidence file
- `docs/evidence/phase-4c.md` committed with hash referenced in pack message
- pg_policies check documented in evidence file (before/after)

## Out of scope for Phase 4c

- Image upload (Phase 5)
- Bookings/enquiries admin (Phase 5)
- CSV export (Phase 5)
- Website map (Phase 6)
- Turnstile (Phase 6)
- Custom SMTP (Phase 6)
- Any changes to `create_enquiry` or `create_booking` (their validation is the security boundary; not touched)

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Migration 000003 applied but tests fail on department scoping | Migration is reversible (drop 8 policies); investigate before proceeding |
| Dept-staff accidentally sees cross-department rows | RLS is the enforcement; action guard is belt-and-suspenders; test explicitly |
| Sidebar UI incorrectly shows admin routes to dept-staff | Middleware role check; test as `test-staff-restaurant` |
| Migration file referenced by tests does not match live DB | pg_policies before/after recorded in evidence file; if they diverge, that's a finding |

---

**Owner:** Hassan Kasibante (via ADR 0005 sign-off)
**Supervisor:** AI technical supervisor
**Implementation agent:** Kilo
**Status:** APPROVED — pg_policies gate closed 2026-11-28, ADR 0005 signed
