-- Admin operations, login throttling, and WhatsApp delivery outbox.
-- This migration preserves existing booking/enquiry data and status vocabularies.

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid,
  actor_email text,
  action text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  ip_hash text,
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_logs_created_at_idx
  on public.admin_audit_logs (created_at desc);
create index if not exists admin_audit_logs_entity_idx
  on public.admin_audit_logs (entity_type, entity_id, created_at desc);
alter table public.admin_audit_logs enable row level security;
revoke all on public.admin_audit_logs from anon, authenticated;
grant all on public.admin_audit_logs to service_role;

create table if not exists public.login_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  email_hash text not null,
  success boolean not null default false,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists login_attempts_ip_created_idx
  on public.login_attempts (ip_hash, created_at desc);
create index if not exists login_attempts_email_created_idx
  on public.login_attempts (email_hash, created_at desc);
alter table public.login_attempts enable row level security;
revoke all on public.login_attempts from anon, authenticated;
grant all on public.login_attempts to service_role;

create table if not exists public.login_locks (
  ip_hash text primary key,
  fail_count integer not null default 0 check (fail_count >= 0),
  window_started_at timestamptz not null default now(),
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.login_locks enable row level security;
revoke all on public.login_locks from anon, authenticated;
grant all on public.login_locks to service_role;

create table if not exists public.whatsapp_outbox (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique,
  recipient_phone text not null,
  message_body text not null check (char_length(message_body) <= 4096),
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'sent', 'failed', 'pending_config')),
  attempts integer not null default 0 check (attempts >= 0),
  last_error text,
  next_attempt_at timestamptz not null default now(),
  provider_message_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists whatsapp_outbox_due_idx
  on public.whatsapp_outbox (status, next_attempt_at);
alter table public.whatsapp_outbox enable row level security;
revoke all on public.whatsapp_outbox from anon, authenticated;
grant all on public.whatsapp_outbox to service_role;

create or replace function public.check_login_allowed(p_ip_hash text, p_email_hash text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_lock public.login_locks%rowtype;
  v_email_failures integer;
  v_retry integer := 0;
begin
  perform pg_advisory_xact_lock(hashtext('login-ip:' || coalesce(p_ip_hash, 'unknown')));
  perform pg_advisory_xact_lock(hashtext('login-email:' || coalesce(p_email_hash, 'unknown')));
  select * into v_lock from public.login_locks where ip_hash = p_ip_hash;
  if found and v_lock.locked_until > now() then
    v_retry := greatest(1, ceil(extract(epoch from (v_lock.locked_until - now())))::integer);
  end if;
  select count(*) into v_email_failures
    from public.login_attempts
    where email_hash = p_email_hash
      and not success
      and created_at > greatest(
        now() - interval '30 minutes',
        coalesce((select max(created_at) from public.login_attempts where email_hash = p_email_hash and success), '-infinity'::timestamptz)
      );
  if v_retry = 0 and v_email_failures >= 20 then v_retry := 900; end if;
  return jsonb_build_object(
    'allowed', v_retry = 0,
    'retry_after_seconds', v_retry,
    'fail_count', coalesce(v_lock.fail_count, 0),
    'locked_until', v_lock.locked_until
  );
end;
$$;

create or replace function public.record_login_failure(
  p_ip_hash text, p_email_hash text, p_user_agent text default null
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_lock public.login_locks%rowtype;
  v_count integer;
  v_duration interval;
  v_locked_until timestamptz;
begin
  perform pg_advisory_xact_lock(hashtext('login-ip:' || coalesce(p_ip_hash, 'unknown')));
  perform pg_advisory_xact_lock(hashtext('login-email:' || coalesce(p_email_hash, 'unknown')));
  insert into public.login_attempts (ip_hash, email_hash, success, user_agent)
    values (coalesce(p_ip_hash, 'unknown'), coalesce(p_email_hash, 'unknown'), false, left(p_user_agent, 200));

  select * into v_lock from public.login_locks where ip_hash = coalesce(p_ip_hash, 'unknown') for update;
  if not found or v_lock.window_started_at < now() - interval '15 minutes' then
    v_count := 1;
    v_locked_until := null;
    insert into public.login_locks (ip_hash, fail_count, window_started_at, locked_until, updated_at)
      values (coalesce(p_ip_hash, 'unknown'), 1, now(), null, now())
      on conflict (ip_hash) do update set fail_count = 1, window_started_at = now(), locked_until = null, updated_at = now();
  else
    v_count := v_lock.fail_count + 1;
    v_duration := case when v_count >= 10 then interval '60 minutes'
                       when v_count >= 8 then interval '15 minutes'
                       when v_count >= 5 then interval '1 minute'
                       else null end;
    v_locked_until := case when v_duration is null then v_lock.locked_until else now() + v_duration end;
    update public.login_locks set fail_count = v_count, locked_until = v_locked_until, updated_at = now()
      where ip_hash = coalesce(p_ip_hash, 'unknown');
  end if;
  return jsonb_build_object(
    'fail_count', v_count,
    'locked_until', v_locked_until,
    'should_alert', v_count in (5, 8, 10),
    'alert_bucket', to_char(date_trunc('minute', now()), 'YYYYMMDDHH24MI')
  );
end;
$$;

create or replace function public.record_login_success(
  p_ip_hash text, p_email_hash text, p_user_agent text default null
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  perform pg_advisory_xact_lock(hashtext('login-ip:' || coalesce(p_ip_hash, 'unknown')));
  perform pg_advisory_xact_lock(hashtext('login-email:' || coalesce(p_email_hash, 'unknown')));
  insert into public.login_attempts (ip_hash, email_hash, success, user_agent)
    values (coalesce(p_ip_hash, 'unknown'), coalesce(p_email_hash, 'unknown'), true, left(p_user_agent, 200));
  update public.login_locks set fail_count = 0, window_started_at = now(), locked_until = null, updated_at = now()
    where ip_hash = coalesce(p_ip_hash, 'unknown');
end;
$$;

create or replace function public.claim_whatsapp_outbox(p_id uuid default null, p_limit integer default 20)
returns setof public.whatsapp_outbox
language sql
security definer
set search_path = pg_catalog, public
as $$
  with due as (
    select id from public.whatsapp_outbox
    where status in ('pending', 'failed', 'pending_config')
      and next_attempt_at <= now()
      and (p_id is null or id = p_id)
    order by created_at
    for update skip locked
    limit least(greatest(coalesce(p_limit, 20), 1), 100)
  )
  update public.whatsapp_outbox o
    set status = 'processing', attempts = o.attempts + 1, updated_at = now()
  from due where o.id = due.id
  returning o.*;
$$;

revoke all on function public.check_login_allowed(text, text) from public, anon, authenticated;
revoke all on function public.record_login_failure(text, text, text) from public, anon, authenticated;
revoke all on function public.record_login_success(text, text, text) from public, anon, authenticated;
revoke all on function public.claim_whatsapp_outbox(uuid, integer) from public, anon, authenticated;
grant execute on function public.check_login_allowed(text, text) to service_role;
grant execute on function public.record_login_failure(text, text, text) to service_role;
grant execute on function public.record_login_success(text, text, text) to service_role;
grant execute on function public.claim_whatsapp_outbox(uuid, integer) to service_role;

create or replace view public.admin_unified_pipeline
with (security_invoker = true)
as
  select
    'booking'::text as record_type,
    b.id,
    b.customer_name as name,
    b.phone,
    b.email,
    b.booking_type as service,
    b.requested_date::text as preferred_date,
    b.requested_time::text as preferred_time,
    b.party_size::text as party_size,
    b.customer_message as message,
    case lower(b.status)
      when 'pending' then 'new'
      when 'confirmed' then 'confirmed'
      when 'contacted' then 'contacted'
      when 'completed' then 'completed'
      else 'cancelled'
    end as status,
    b.assigned_to,
    b.internal_notes::text as notes,
    b.created_at,
    b.updated_at,
    b.department_id
  from public.bookings b
  union all
  select
    'enquiry'::text,
    e.id,
    e.customer_name,
    e.phone,
    e.email,
    coalesce(nullif(e.subject, ''), d.name, 'general'),
    null::text,
    null::text,
    null::text,
    e.message,
    case lower(e.status)
      when 'new' then 'new'
      when 'open' then 'contacted'
      when 'contacted' then 'contacted'
      when 'resolved' then 'completed'
      else 'cancelled'
    end,
    e.assigned_to,
    e.internal_notes::text,
    e.created_at,
    e.updated_at,
    e.department_id
  from public.enquiries e
  left join public.departments d on d.id = e.department_id;
grant select on public.admin_unified_pipeline to authenticated, service_role;

-- Correct public contact values in the database-backed site settings.
update public.site_settings_public
set phone = '+256 740 517 889', whatsapp = '256702422156', updated_at = now()
where id = 1;
