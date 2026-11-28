-- Idempotent version: safe to run even if column is already jsonb.
-- Applied manually via SQL Editor on 2026-11-28 (see phase-5.md evidence).

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'bookings'
      and column_name = 'internal_notes' and data_type = 'text'
  ) then
    alter table public.bookings
      alter column internal_notes type jsonb
      using case
        when internal_notes is null or internal_notes = '' then '[]'::jsonb
        else jsonb_build_array(jsonb_build_object(
          'id', gen_random_uuid(),
          'user_id', null,
          'user_name', 'legacy',
          'note', internal_notes,
          'created_at', now(),
          'legacy', true
        ))
      end;
  end if;
end $$;

alter table public.bookings alter column internal_notes set default '[]'::jsonb;
alter table public.bookings alter column internal_notes set not null;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'enquiries'
      and column_name = 'internal_notes' and data_type = 'text'
  ) then
    alter table public.enquiries
      alter column internal_notes type jsonb
      using case
        when internal_notes is null or internal_notes = '' then '[]'::jsonb
        else jsonb_build_array(jsonb_build_object(
          'id', gen_random_uuid(),
          'user_id', null,
          'user_name', 'legacy',
          'note', internal_notes,
          'created_at', now(),
          'legacy', true
        ))
      end;
  end if;
end $$;

alter table public.enquiries alter column internal_notes set default '[]'::jsonb;
alter table public.enquiries alter column internal_notes set not null;

alter table public.profiles
  add column if not exists last_seen_bookings_at timestamptz,
  add column if not exists last_seen_enquiries_at timestamptz;
EOF