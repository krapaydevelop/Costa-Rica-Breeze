# ADR 0005 — Permissions matrix — SIGN-OFF RECORD

**Companion to:** `docs/adr/0005-permissions-matrix.md` (the proposal)
**Decision owner:** <name>
**Date:** <ISO date>
**Status:** [ ] Signed  /  [ ] Rejected  /  [ ] Signed with amendments (see §Amendments)

---

## The three decision questions

### Q1 — Should `department_staff` be able to write content?

Currently (Phase 4b accepted state): only `super_admin` and `manager` can write content. `department_staff` is read-only.

**Decision:** [ ] Yes — grant department_staff write access  /  [ ] No — keep super_admin + manager only

**If Yes — proceed to Q2. If No — the stashed Phase 4c code and migration 000003 are discarded; Q2 and Q3 are moot.**

### Q2 — If Yes to Q1, what is the scoping rule?

**Proposed rule:** `department_staff` can only write rows where `department_id` matches the `department_id` on their `profiles` row. They cannot write to any other department's rows, and cannot write to `site_settings_*`, `profiles`, `audit_logs`, or `bookings`/`enquiries`.

**Decision:** [ ] Accept proposed rule  /  [ ] Amend (see §Amendments)

### Q3 — If Yes to Q1, what operations?

**Proposed:** `SELECT, INSERT, UPDATE, DELETE` scoped by Q2 — i.e. department_staff can create, edit, and delete items in their own department.

**Alternatives to consider:**
- Read + write but **no delete** (safer — staff can add/edit, only managers can delete)
- Read + insert only (very restrictive — staff can propose items, manager publishes)

**Decision:** [ ] Full CRUD on own department  /  [ ] Read + write, no delete  /  [ ] Read + insert only  /  [ ] Other (see §Amendments)

---

## Consequences of this decision

**If signed "Yes — full CRUD":**
- Migration `20260104000003_dept_staff_content_write.sql` applies (adds write policies on 8 content tables scoped by department)
- Phase 4c UI (stashed) un-quarantines: sidebar dept-staff visibility, action files re-gain `department_staff` in `requireRole`
- pg_policies gate must return 0 rows **before** the migration applies (clean start)

**If signed "Yes — no delete" or "read + insert only":**
- Migration 000003 must be edited to reflect the narrower operation set
- Phase 4c UI narrows correspondingly (delete button hidden for dept-staff, etc.)

**If rejected:**
- `stash@{0}` — the Phase 4c portion is discarded
- The Phase 5 portion (bookings/enquiries admin, image upload, CSV export, audit-redaction) is preserved and Phase 5 begins
- §5 remains the accepted model; no migration 000003; no dept-staff write UI in scope

---

## Amendments

<if any Q1/Q2/Q3 answer requires amendment, describe it here; otherwise write "None">

---

## Signature

**Decision owner:** ____________________________  **Date:** __________

**Witnessed (implementation agent):** Kilo  **Date:** __________

**Recorded by:** <agent name>  **Timestamp (UTC):** <ISO>
