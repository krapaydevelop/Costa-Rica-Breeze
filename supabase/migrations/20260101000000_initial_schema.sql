-- Phase 1 initial schema.

create extension if not exists pgcrypto;

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  hero_image text,
  display_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'editor'
    check (role in ('super_admin','manager','department_staff','editor')),
  department_id uuid references public.departments(id) on delete set null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings_public (
  id smallint primary key check (id = 1),
  display_name text not null,
  description text,
  phone text,
  whatsapp text,
  address text,
  maps_url text,
  socials jsonb not null default '{}'::jsonb,
  hero_heading text,
  hero_description text,
  hero_images jsonb not null default '[]'::jsonb,
  logo_url text,
  favicon_url text,
  seo jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.site_settings_private (
  id smallint primary key check (id = 1),
  contact_email text,
  integration_config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create sequence public.booking_ref_seq;
create sequence public.enquiry_ref_seq;

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_number text unique not null
    default ('CRB-' || to_char(now(),'YYYYMM') || '-' ||
             lpad(nextval('public.booking_ref_seq')::text, 6, '0')),
  department_id uuid references public.departments(id) on delete restrict,
  booking_type text not null
    check (booking_type in
      ('restaurant','bar','sauna','salon','barbershop','car_wash','event','general')),
  customer_name text not null check (length(trim(customer_name)) between 2 and 100),
  phone text not null check (phone ~ '^[0-9 +()-]{7,20}$'),
  email text,
  requested_date date,
  requested_time time,
  party_size int check (party_size is null or party_size between 1 and 500),
  service_id uuid,
  event_id uuid,
  vehicle_category text
    check (vehicle_category is null or
      vehicle_category in ('saloon','suv','pickup','van','other')),
  budget numeric(12,2) check (budget is null or budget >= 0),
  customer_message text
    check (customer_message is null or length(customer_message) <= 1000),
  dedupe_hash text,
  status text not null default 'Pending'
    check (status in ('Pending','Confirmed','Contacted','Completed','Cancelled','Rejected')),
  internal_notes text,
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((booking_type = 'event') = (event_id is not null) or booking_type = 'general')
);

create index bookings_status_created on public.bookings (status, created_at desc);
create index bookings_phone on public.bookings (phone);
create index bookings_dedupe on public.bookings (dedupe_hash);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_number text unique not null
    default ('CRE-' || to_char(now(),'YYYYMM') || '-' ||
             lpad(nextval('public.enquiry_ref_seq')::text, 6, '0')),
  customer_name text not null check (length(trim(customer_name)) between 2 and 100),
  phone text not null check (phone ~ '^[0-9 +()-]{7,20}$'),
  email text,
  department_id uuid references public.departments(id) on delete restrict,
  subject text,
  message text not null check (length(message) between 1 and 2000),
  status text not null default 'New'
    check (status in ('New','Open','Contacted','Resolved','Closed')),
  assigned_to uuid references public.profiles(id) on delete set null,
  internal_notes text,
  dedupe_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index enquiries_status_created on public.enquiries (status, created_at desc);
create index enquiries_phone on public.enquiries (phone);
create index enquiries_dedupe on public.enquiries (dedupe_hash);

create table public.request_throttle (
  ip_hash text not null,
  endpoint text not null,
  minute_bucket timestamptz not null,
  count int not null default 0,
  primary key (ip_hash, endpoint, minute_bucket)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_entity on public.audit_logs (entity_type, entity_id, created_at desc);
create index audit_logs_user on public.audit_logs (user_id, created_at desc);

create or replace function public.current_user_role()
returns text
language sql stable security definer
set search_path = public, pg_temp
as $$
  select role from public.profiles where id = auth.uid()
$$;
revoke all on function public.current_user_role() from public;
grant execute on function public.current_user_role() to authenticated;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end
$$;

create or replace function public.create_booking(payload jsonb)
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v_type text := payload->>'booking_type';
  v_name text := trim(coalesce(payload->>'customer_name',''));
  v_phone text := trim(coalesce(payload->>'phone',''));
  v_ip text := coalesce(nullif(payload->>'ip_hash',''), 'unknown');
  v_dedupe text;
  v_throttle_count int;
  v_recent public.bookings%rowtype;
  v_new public.bookings%rowtype;
begin
  if v_type is null or v_type not in
     ('restaurant','bar','sauna','salon','barbershop','car_wash','event','general') then
    raise exception 'invalid booking_type';
  end if;
  if length(v_name) < 2 or length(v_name) > 100 then
    raise exception 'invalid customer_name';
  end if;
  if v_phone !~ '^[0-9 +()-]{7,20}$' then
    raise exception 'invalid phone';
  end if;

  insert into public.request_throttle (ip_hash, endpoint, minute_bucket, count)
  values (v_ip, 'create_booking', date_trunc('minute', now()), 1)
  on conflict (ip_hash, endpoint, minute_bucket)
    do update set count = public.request_throttle.count + 1
  returning count into v_throttle_count;
  if v_throttle_count > 10 then
    raise exception 'rate limit exceeded';
  end if;

  v_dedupe := md5(v_phone || '|' || v_type || '|' ||
                  coalesce(payload->>'requested_date','') || '|' ||
                  date_trunc('minute', now())::text);

  select * into v_recent from public.bookings
   where dedupe_hash = v_dedupe
     and created_at > now() - interval '10 minutes'
   limit 1;
  if found then
    return jsonb_build_object('reference', v_recent.reference_number, 'duplicate', true);
  end if;

  insert into public.bookings (
    department_id, booking_type, customer_name, phone, email,
    requested_date, requested_time, party_size,
    service_id, event_id, vehicle_category, budget,
    customer_message, dedupe_hash
  ) values (
    nullif(payload->>'department_id','')::uuid, v_type, v_name, v_phone,
    nullif(payload->>'email',''),
    nullif(payload->>'requested_date','')::date,
    nullif(payload->>'requested_time','')::time,
    nullif(payload->>'party_size','')::int,
    nullif(payload->>'service_id','')::uuid,
    nullif(payload->>'event_id','')::uuid,
    nullif(payload->>'vehicle_category',''),
    nullif(payload->>'budget','')::numeric,
    nullif(payload->>'customer_message',''),
    v_dedupe
  ) returning * into v_new;

  return jsonb_build_object('reference', v_new.reference_number, 'duplicate', false);
end
$$;
revoke all on function public.create_booking(jsonb) from public;
grant execute on function public.create_booking(jsonb) to anon, authenticated;

create or replace function public.create_enquiry(payload jsonb)
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  v_name text := trim(coalesce(payload->>'customer_name',''));
  v_phone text := trim(coalesce(payload->>'phone',''));
  v_msg text := coalesce(payload->>'message','');
  v_ip text := coalesce(nullif(payload->>'ip_hash',''), 'unknown');
  v_dedupe text;
  v_throttle_count int;
  v_recent public.enquiries%rowtype;
  v_new public.enquiries%rowtype;
begin
  if length(v_name) < 2 or length(v_name) > 100 then
    raise exception 'invalid customer_name';
  end if;
  if v_phone !~ '^[0-9 +()-]{7,20}$' then
    raise exception 'invalid phone';
  end if;
  if length(v_msg) < 1 or length(v_msg) > 2000 then
    raise exception 'invalid message';
  end if;

  insert into public.request_throttle (ip_hash, endpoint, minute_bucket, count)
  values (v_ip, 'create_enquiry', date_trunc('minute', now()), 1)
  on conflict (ip_hash, endpoint, minute_bucket)
    do update set count = public.request_throttle.count + 1
  returning count into v_throttle_count;
  if v_throttle_count > 10 then
    raise exception 'rate limit exceeded';
  end if;

  v_dedupe := md5(v_phone || '|enquiry|' ||
                  date_trunc('minute', now())::text);

  select * into v_recent from public.enquiries
   where dedupe_hash = v_dedupe
     and created_at > now() - interval '10 minutes'
   limit 1;
  if found then
    return jsonb_build_object('reference', v_recent.reference_number, 'duplicate', true);
  end if;

  insert into public.enquiries (
    customer_name, phone, email, department_id, subject, message, dedupe_hash
  ) values (
    v_name, v_phone, nullif(payload->>'email',''),
    nullif(payload->>'department_id','')::uuid,
    nullif(payload->>'subject',''),
    v_msg, v_dedupe
  ) returning * into v_new;

  return jsonb_build_object('reference', v_new.reference_number, 'duplicate', false);
end
$$;
revoke all on function public.create_enquiry(jsonb) from public;
grant execute on function public.create_enquiry(jsonb) to anon, authenticated;

create trigger trg_departments_touch
  before update on public.departments
  for each row execute function public.touch_updated_at();

create trigger trg_profiles_touch
  before update on public.profiles
  for each row execute function public.touch_updated_at();

create trigger trg_site_settings_public_touch
  before update on public.site_settings_public
  for each row execute function public.touch_updated_at();

create trigger trg_site_settings_private_touch
  before update on public.site_settings_private
  for each row execute function public.touch_updated_at();

create trigger trg_bookings_touch
  before update on public.bookings
  for each row execute function public.touch_updated_at();

create trigger trg_enquiries_touch
  before update on public.enquiries
  for each row execute function public.touch_updated_at();

alter table public.departments           enable row level security;
alter table public.profiles              enable row level security;
alter table public.site_settings_public  enable row level security;
alter table public.site_settings_private enable row level security;
alter table public.bookings              enable row level security;
alter table public.enquiries             enable row level security;
alter table public.request_throttle      enable row level security;
alter table public.audit_logs            enable row level security;

create policy "departments public read"
  on public.departments for select
  using (published = true);
create policy "departments admin write"
  on public.departments for all
  to authenticated
  using (public.current_user_role() in ('super_admin','manager'))
  with check (public.current_user_role() in ('super_admin','manager'));

create policy "profiles self read"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);
create policy "profiles admin read"
  on public.profiles for select
  to authenticated
  using (public.current_user_role() = 'super_admin');
revoke update (role) on public.profiles from authenticated;

create policy "site_settings_public anon read"
  on public.site_settings_public for select
  to anon, authenticated
  using (true);
create policy "site_settings_public admin write"
  on public.site_settings_public for update
  to authenticated
  using (public.current_user_role() in ('super_admin','manager'))
  with check (public.current_user_role() in ('super_admin','manager'));

create policy "site_settings_private super read"
  on public.site_settings_private for select
  to authenticated
  using (public.current_user_role() = 'super_admin');

create policy "bookings admin all"
  on public.bookings for all
  to authenticated
  using (public.current_user_role() in ('super_admin','manager'))
  with check (public.current_user_role() in ('super_admin','manager'));
create policy "bookings dept_staff read own"
  on public.bookings for select
  to authenticated
  using (
    public.current_user_role() = 'department_staff'
    and department_id = (select department_id from public.profiles where id = auth.uid())
  );
create policy "bookings dept_staff update own"
  on public.bookings for update
  to authenticated
  using (
    public.current_user_role() = 'department_staff'
    and department_id = (select department_id from public.profiles where id = auth.uid())
  )
  with check (
    public.current_user_role() = 'department_staff'
    and department_id = (select department_id from public.profiles where id = auth.uid())
  );

create policy "enquiries admin all"
  on public.enquiries for all
  to authenticated
  using (public.current_user_role() in ('super_admin','manager'))
  with check (public.current_user_role() in ('super_admin','manager'));
create policy "enquiries dept_staff read own"
  on public.enquiries for select
  to authenticated
  using (
    public.current_user_role() = 'department_staff'
    and department_id = (select department_id from public.profiles where id = auth.uid())
  );

create policy "audit_logs super read"
  on public.audit_logs for select
  to authenticated
  using (public.current_user_role() = 'super_admin');
revoke insert, update, delete on public.audit_logs from authenticated, anon;

insert into public.departments (name, slug, description, display_order, published) values
  ('Restaurant',        'restaurant',        'Restaurant and Dining',     1, true),
  ('Bar & Nightclub',   'bar-nightclub',     'Bar and Nightclub',         2, true),
  ('Sauna & Steam',     'sauna-steam',       'Sauna and Steam',           3, true),
  ('Salon & Barbershop','salon-barbershop',  'Salon and Barbershop',      4, true),
  ('Car Wash',          'car-wash',          'Car Wash',                  5, true),
  ('Events',            'events',            'Events and Celebrations',   6, true);

insert into public.site_settings_public (
  id, display_name, description, phone, whatsapp, address,
  hero_heading, hero_description
) values (
  1,
  'Costa Rica Breeze Leisure Restaurant & Bar',
  'Discover Costa Rica Breeze Leisure Restaurant & Bar, your destination for dining, drinks, entertainment and leisure in Makerere Kavule, Kampala.',
  '+256 774 313 967',
  '256774313967',
  'Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda',
  'Eat. Unwind. Celebrate.',
  'Discover Costa Rica Breeze Leisure Restaurant & Bar, your destination for dining, drinks, entertainment and leisure in Makerere Kavule, Kampala.'
);

insert into public.site_settings_private (id) values (1);
