-- Phase 3.1: grant table-level privileges so RLS policies can be evaluated.
-- anon and authenticated need SELECT on public tables for RLS to apply;
-- without these grants, queries fail with "permission denied" before RLS runs.

grant usage on schema public to anon, authenticated;

-- anon: read published public content only (RLS narrows further)
grant select on public.departments to anon, authenticated;
grant select on public.site_settings_public to anon, authenticated;
grant select on public.menu_categories to anon, authenticated;
grant select on public.menu_items to anon, authenticated;
grant select on public.service_categories to anon, authenticated;
grant select on public.services to anon, authenticated;
grant select on public.service_packages to anon, authenticated;
grant select on public.events to anon, authenticated;
grant select on public.gallery_images to anon, authenticated;
grant select on public.promotions to anon, authenticated;
grant select on public.faqs to anon, authenticated;

-- authenticated: full table access, narrowed by RLS
grant all on public.departments to authenticated;
grant all on public.profiles to authenticated;
grant all on public.site_settings_public to authenticated;
grant all on public.site_settings_private to authenticated;
grant all on public.bookings to authenticated;
grant all on public.enquiries to authenticated;
grant all on public.menu_categories to authenticated;
grant all on public.menu_items to authenticated;
grant all on public.service_categories to authenticated;
grant all on public.services to authenticated;
grant all on public.service_packages to authenticated;
grant all on public.events to authenticated;
grant all on public.gallery_images to authenticated;
grant all on public.promotions to authenticated;
grant all on public.faqs to authenticated;
grant all on public.audit_logs to authenticated;

-- sequences
grant usage, select on all sequences in schema public to anon, authenticated;

-- RPCs
grant execute on function public.create_booking(jsonb) to anon, authenticated;
grant execute on function public.create_enquiry(jsonb) to anon, authenticated;
grant execute on function public.current_user_role() to authenticated;
