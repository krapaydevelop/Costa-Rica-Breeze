# pg_policies check — §5 gate

**Purpose:** confirm no `department_staff` write policies exist on public content tables, per §5 of the Phase 4b Handover Brief.

**Owner action:** Supabase Dashboard → SQL Editor → New query → paste → Run.

**Query:**

```sql
select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and roles::text ilike '%department_staff%'
order by tablename, policyname;
```

**Result:** [✓] 0 rows — §5 intact  /  [ ] N rows — see output and drop log below

**Output:**

```
Success. No rows returned
```

**Post-drop verification:** N/A — no drops required

**Status after check:** [✓] Gate closed — 0 rows  /  [ ] Incident opened — see `docs/incidents/dept-staff-policies-live.md`

**Run by:** Hassan Kasibante
**Date/time (UTC):** 2026-11-28

## Interpretation

Zero department_staff write policies exist on public content tables. The Phase 4b security model is intact — dept-staff is read-only in the accepted schema, as §5 requires. Migration 000003 (in stash@{0}) was never applied to the live database. Phase 4c may now proceed: migration 000003 applies to a clean state, and the Phase 4c UI un-quarantines per ADR 0005 (hash d3e2956).
