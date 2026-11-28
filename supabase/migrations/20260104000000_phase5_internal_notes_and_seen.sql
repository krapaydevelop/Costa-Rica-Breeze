-- Phase 5: internal_notes as JSONB array + last_seen fields for notifications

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
alter table public.bookings alter column internal_notes set default '[]'::jsonb;
alter table public.bookings alter column internal_notes set not null;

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
alter table public.enquiries alter column internal_notes set default '[]'::jsonb;
alter table public.enquiries alter column internal_notes set not null;

alter table public.profiles
  add column if not exists last_seen_bookings_at timestamptz,
  add column if not exists last_seen_enquiries_at timestamptz;
EOF