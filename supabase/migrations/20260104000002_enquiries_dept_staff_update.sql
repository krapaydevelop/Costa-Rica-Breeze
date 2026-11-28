-- Phase 5: enquiries dept_staff UPDATE policy (Phase 1 defect fix)
-- Idempotent: guarded by pg_policies check, safe to re-run.
-- See docs/evidence/phase-5.md migration registration section.

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'enquiries'
      and policyname = 'enquiries dept_staff update own'
  ) then
    create policy "enquiries dept_staff update own"
      on public.enquiries for update
      to authenticated
      using (
        public.current_user_role() = 'department_staff'
        and department_id = (select department_id from public.profiles where id = auth.uid())
      )
      with check (
        public.current_user_role() = 'department_staff'
        and department_id = (select department_id from public.profiles where id = auth.uid())
      );
  end if;
end $$;
EOF