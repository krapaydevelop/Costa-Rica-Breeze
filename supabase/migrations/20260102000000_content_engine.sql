-- Phase 3 content engine.

create table public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete restrict,
  name text not null,
  slug text not null,
  description text,
  image text,
  display_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (department_id, slug),
  unique (department_id, id)
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null,
  category_id uuid,
  name text not null,
  slug text not null,
  description text,
  image_url text,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'UGX',
  availability boolean not null default true,
  featured boolean not null default false,
  dietary_information text,
  allergen_information text,
  display_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (department_id, slug),
  foreign key (department_id, category_id)
    references public.menu_categories (department_id, id)
);

create table public.service_categories (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete restrict,
  name text not null,
  description text,
  display_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (department_id, name),
  unique (department_id, id)
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null,
  category_id uuid,
  name text not null,
  slug text not null,
  description text,
  image_url text,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'UGX',
  duration_minutes int check (duration_minutes is null or duration_minutes > 0),
  availability boolean not null default true,
  display_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (department_id, slug),
  foreign key (department_id, category_id)
    references public.service_categories (department_id, id)
);

create table public.service_packages (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete restrict,
  name text not null,
  description text,
  image_url text,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'UGX',
  duration_minutes int check (duration_minutes is null or duration_minutes > 0),
  available boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  poster_url text,
  category text,
  venue_details text,
  event_date date not null,
  start_time time,
  end_time time,
  event_status text not null default 'draft'
    check (event_status in ('draft','published','postponed','cancelled','completed')),
  ticket_information text,
  booking_contact text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments(id) on delete set null,
  title text,
  description text,
  image_url text not null,
  alt_text text not null,
  display_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.promotions (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments(id) on delete restrict,
  title text not null,
  description text,
  image_url text,
  start_date date not null,
  end_date date,
  status text not null default 'draft',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date is null or end_date >= start_date)
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments(id) on delete set null,
  question text not null,
  answer text not null,
  display_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Triggers
create trigger trg_menu_categories_touch before update on public.menu_categories for each row execute function public.touch_updated_at();
create trigger trg_menu_items_touch before update on public.menu_items for each row execute function public.touch_updated_at();
create trigger trg_service_categories_touch before update on public.service_categories for each row execute function public.touch_updated_at();
create trigger trg_services_touch before update on public.services for each row execute function public.touch_updated_at();
create trigger trg_service_packages_touch before update on public.service_packages for each row execute function public.touch_updated_at();
create trigger trg_events_touch before update on public.events for each row execute function public.touch_updated_at();
create trigger trg_gallery_images_touch before update on public.gallery_images for each row execute function public.touch_updated_at();
create trigger trg_promotions_touch before update on public.promotions for each row execute function public.touch_updated_at();
create trigger trg_faqs_touch before update on public.faqs for each row execute function public.touch_updated_at();

-- RLS
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.service_packages enable row level security;
alter table public.events enable row level security;
alter table public.gallery_images enable row level security;
alter table public.promotions enable row level security;
alter table public.faqs enable row level security;

-- menu_categories
create policy "menu_categories anon read" on public.menu_categories for select to anon, authenticated using (active = true);
create policy "menu_categories admin all" on public.menu_categories for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- menu_items
create policy "menu_items anon read" on public.menu_items for select to anon, authenticated using (published = true);
create policy "menu_items admin all" on public.menu_items for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- service_categories
create policy "service_categories anon read" on public.service_categories for select to anon, authenticated using (active = true);
create policy "service_categories admin all" on public.service_categories for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- services
create policy "services anon read" on public.services for select to anon, authenticated using (published = true);
create policy "services admin all" on public.services for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- service_packages
create policy "service_packages anon read" on public.service_packages for select to anon, authenticated using (published = true and available = true);
create policy "service_packages admin all" on public.service_packages for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- events
create policy "events anon read" on public.events for select to anon, authenticated using (published = true);
create policy "events admin all" on public.events for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- gallery_images
create policy "gallery_images anon read" on public.gallery_images for select to anon, authenticated using (published = true);
create policy "gallery_images admin all" on public.gallery_images for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- promotions
create policy "promotions anon read" on public.promotions for select to anon, authenticated using (published = true);
create policy "promotions admin all" on public.promotions for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));

-- faqs
create policy "faqs anon read" on public.faqs for select to anon, authenticated using (published = true);
create policy "faqs admin all" on public.faqs for all to authenticated using (public.current_user_role() in ('super_admin','manager')) with check (public.current_user_role() in ('super_admin','manager'));
