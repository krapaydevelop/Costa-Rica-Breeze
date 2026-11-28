-- Phase 4c: dept-staff write access to content tables scoped to own department
-- Idempotent: guarded by pg_policies check.
-- Policy name: dept_staff_content_write (applied directly to live DB 2026-11-28)
-- Note: role and UID lookups are wrapped in statement-level SELECTs for
-- performance (avoids per-row evaluation flagged by Supabase advisor).

do $$
begin
  -- menu_categories
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='menu_categories' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.menu_categories for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- menu_items
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='menu_items' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.menu_items for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- service_categories
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='service_categories' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.service_categories for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- services
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='services' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.services for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- service_packages
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='service_packages' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.service_packages for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- gallery_images: department_id must match (no null bypass)
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='gallery_images' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.gallery_images for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- promotions: department_id must match (no null bypass)
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='promotions' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.promotions for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;

  -- faqs: department_id must match (no null bypass)
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='faqs' and policyname='dept_staff_content_write') then
    create policy "dept_staff_content_write" on public.faqs for all to authenticated
      using ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())))
      with check ((select public.current_user_role()) = 'department_staff' and department_id = (select department_id from public.profiles where id = (select auth.uid())));
  end if;
end $$;
