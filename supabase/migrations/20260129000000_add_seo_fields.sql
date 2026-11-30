-- Add SEO fields to content tables
do $$ begin
  alter table public.menu_items add column if not exists seo_title text;
  alter table public.menu_items add column if not exists seo_description text;
  alter table public.menu_items add column if not exists og_image_url text;
  alter table public.menu_items add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;

do $$ begin
  alter table public.services add column if not exists seo_title text;
  alter table public.services add column if not exists seo_description text;
  alter table public.services add column if not exists og_image_url text;
  alter table public.services add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;

do $$ begin
  alter table public.events add column if not exists seo_title text;
  alter table public.events add column if not exists seo_description text;
  alter table public.events add column if not exists og_image_url text;
  alter table public.events add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;

do $$ begin
  alter table public.promotions add column if not exists seo_title text;
  alter table public.promotions add column if not exists seo_description text;
  alter table public.promotions add column if not exists og_image_url text;
  alter table public.promotions add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;

do $$ begin
  alter table public.gallery_images add column if not exists seo_title text;
  alter table public.gallery_images add column if not exists seo_description text;
  alter table public.gallery_images add column if not exists og_image_url text;
  alter table public.gallery_images add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;

do $$ begin
  alter table public.faqs add column if not exists seo_title text;
  alter table public.faqs add column if not exists seo_description text;
  alter table public.faqs add column if not exists og_image_url text;
  alter table public.faqs add column if not exists noindex boolean not null default false;
exception when others then null;
end $$;
EOF
echo "done"