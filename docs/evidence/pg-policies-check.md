# pg_policies check — §5 gate

**Purpose:** confirm no `department_staff` write policies exist on public content tables, per §5 of the Phase 4b Handover Brief (dept-staff writes are gated on ADR 0005 sign-off; the policies must not exist before that sign-off).

**Owner action:** Supabase Dashboard → SQL Editor → New query → paste → Run.

**Query:**

```sql
select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and roles::text ilike '%department_staff%'
order by tablename, policyname;
```

**Result:** [ ] 0 rows — §5 intact  /  [ ] N rows — see output and drop log below

**Output:**

```
<paste query result here — either "Success. No rows returned" or the row list>
```

**If N rows — drops performed:**

```
<paste each `drop policy "<name>" on public."<table>";` and the success confirmation>
```

**Post-drop verification:**

```
<re-run the query, paste the "Success. No rows returned" output>
```

**Status after check:** [ ] Gate closed — 0 rows  /  [ ] Incident opened — see `docs/incidents/dept-staff-policies-live.md`

**Run by:** <name>
**Date/time (UTC):** <ISO timestamp>
