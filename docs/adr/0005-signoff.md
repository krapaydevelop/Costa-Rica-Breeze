# ADR 0005 — Permissions matrix — SIGN-OFF RECORD

**Companion to:** `docs/adr/0005-permissions-matrix.md` (the proposal)
**Decision owner:** Hassan Kasibante
**Date:** 2026-11-28
**Status:** [✓] Signed  /  [ ] Rejected  /  [ ] Signed with amendments (see §Amendments)

---

## The three decision questions

### Q1 — Should `department_staff` be able to write content?

Currently (Phase 4b accepted state): only `super_admin` and `manager` can write content. `department_staff` is read-only.

**Decision:** [✓] Yes — grant department_staff write access  /  [ ] No — keep super_admin + manager only

**Reasoning (recorded):**
The Phase 4b Handover Brief's critical business requirement states: *"Staff must manage all content — menus, prices, services, photos, promotions, events, bookings, enquiries — through a secure admin dashboard. No developer involvement for routine content changes. If a feature requires a code deploy to change a price, it fails the brief."*

A read-only department_staff model makes the manager the sole bottleneck for every price change across six departments. For a 24/7 operation, this means content updates wait for one person's availability. The brief's intent — that staff manage their own content — is not satisfied unless department_staff can write.

### Q2 — If Yes to Q1, what is the scoping rule?

**Proposed rule:** `department_staff` can only write rows where `department_id` matches the `department_id` on their `profiles` row. They cannot write to any other department's rows, and cannot write to `site_settings_*`, `profiles`, `audit_logs`, or `bookings`/`enquiries`.

**Decision:** [✓] Accept proposed rule  /  [ ] Amend (see §Amendments)

**Reasoning (recorded):**
Department scoping is the correct RLS rule for multi-department content. A Bar staff member editing a Sauna price is not a business scenario; it is a security incident waiting to happen. The proposed rule — matching `department_id` — is exactly what the RLS policies in migration 000003 implement, and is what the Phase 4a security model already assumed when it verified that `test-staff-restaurant` could not read Bar-department rows.

### Q3 — If Yes to Q1, what operations?

**Proposed:** `SELECT, INSERT, UPDATE, DELETE` scoped by Q2.

**Decision:** [✓] Full CRUD on own department  /  [ ] Read + write, no delete  /  [ ] Read + insert only  /  [ ] Other (see §Amendments)

**Reasoning (recorded):**
"Manage content" in the brief includes removal. If a staff member creates a promotion by mistake and cannot delete it, they cannot fully manage their department's content — they can only hide it via `published = false`, which leaves clutter in the admin interface. The audit_logs table (verified at Phase 4a) records every write, including every delete, with `user_id` from `requireUser()` — so a manager can see exactly who deleted what and when. The audit trail is the safety net; full CRUD is the correct operation set.

---

## Consequences of this decision

**Signed "Yes — full CRUD":**
- Migration `20260104000003_dept_staff_content_write.sql` applies (adds write policies on 8 content tables scoped by department)
- Phase 4c UI (stashed `stash@{0}`) un-quarantines: sidebar dept-staff visibility, action files re-gain `department_staff` in `requireRole`
- **pg_policies gate must return 0 rows before the migration applies** — the clean starting state is a precondition of applying any new policy

**Signed "Yes — no delete" or "read + insert only":**
- Migration 000003 must be edited before it applies; migration currently grants `for all`, which would need narrowing to `for select, insert, update` (no delete)
- Phase 4c UI narrows correspondingly (delete button hidden for dept-staff)

**Rejected:**
- The Phase 4c portion of `stash@{0}` is discarded
- The Phase 5 portion (bookings/enquiries admin, image upload, CSV export, audit-redaction) is preserved; Phase 5 begins
- §5 remains the accepted model; no migration 000003; no dept-staff write UI in scope

---

## Amendments

None.

---

## Signature

**Decision owner:** Hassan Kasibante  **Date:** 2026-11-28

**Authority basis:** Owner authorization recorded via implementation channel on 2026-11-28; the three decisions above were explicitly confirmed as the owner's chosen outcome prior to signing.

**Witnessed (implementation agent):** Kilo  **Date:** 2026-11-28

**Recorded by:** AI technical supervisor (EEPSEEK)  **Timestamp (UTC):** 2026-11-28T00:00:00Z (approximate — record actual commit time in the commit message)

---

## Verification

- **pg_policies query:** Pending owner execution in Supabase Dashboard SQL Editor (see `docs/evidence/pg-policies-check.md`). Must return 0 rows before migration 000003 applies.
- **Phase 4c un-quarantine:** After pg_policies 0-rows confirmed, `git stash pop` `stash@{0}`, split Phase 4c from Phase 5, apply migration 000003, verify RLS tests green.
