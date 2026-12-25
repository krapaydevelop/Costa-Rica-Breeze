-- Public updates feed and administration CMS.
create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body text not null,
  cover_image text,
  category text not null default 'announcement'
    check (category in ('announcement','promotion','event','menu_update','service_update','general')),
  status text not null default 'draft'
    check (status in ('draft','published','archived')),
  pinned boolean not null default false,
  published_at timestamptz,
  expires_at timestamptz,
  author_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists updates_status_published_idx
  on public.updates (status, published_at desc nulls last);
create index if not exists updates_pinned_published_idx
  on public.updates (pinned desc, published_at desc nulls last);
create index if not exists updates_slug_idx on public.updates (slug);

drop trigger if exists trg_updates_touch on public.updates;
create trigger trg_updates_touch before update on public.updates
  for each row execute function public.touch_updated_at();

alter table public.updates enable row level security;
drop policy if exists public_read_published_updates on public.updates;
create policy public_read_published_updates on public.updates
  for select to anon, authenticated
  using (status = 'published'
    and (published_at is null or published_at <= now())
    and (expires_at is null or expires_at > now()));
drop policy if exists admin_read_updates on public.updates;
create policy admin_read_updates on public.updates
  for select to authenticated
  using (public.current_user_role() in ('super_admin','manager','department_staff'));
revoke all on public.updates from anon, authenticated;
grant select on public.updates to anon, authenticated, service_role;
grant all on public.updates to service_role;
