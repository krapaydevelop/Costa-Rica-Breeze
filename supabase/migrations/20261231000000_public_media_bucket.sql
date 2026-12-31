-- Public image bucket for admin device uploads.
-- Anyone can view objects through the public URL; only active super_admin / manager
-- profiles can add, replace or delete them. No SELECT policy is added on purpose:
-- public URLs work without one, and omitting it prevents anonymous bucket listing.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'public-media',
  'public-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.can_manage_media()
returns boolean
language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and active
      and role in ('super_admin', 'manager')
  )
$$;
revoke all on function public.can_manage_media() from public;
grant execute on function public.can_manage_media() to authenticated;

drop policy if exists "public_media_insert_managers" on storage.objects;
drop policy if exists "public_media_update_managers" on storage.objects;
drop policy if exists "public_media_delete_managers" on storage.objects;

create policy "public_media_insert_managers"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'public-media' and public.can_manage_media());

create policy "public_media_update_managers"
  on storage.objects for update to authenticated
  using (bucket_id = 'public-media' and public.can_manage_media())
  with check (bucket_id = 'public-media' and public.can_manage_media());

create policy "public_media_delete_managers"
  on storage.objects for delete to authenticated
  using (bucket_id = 'public-media' and public.can_manage_media());
