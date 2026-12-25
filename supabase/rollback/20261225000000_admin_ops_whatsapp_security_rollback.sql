-- Rollback for 20261225000000_admin_ops_whatsapp_security.sql.
-- This removes only the newly created pipeline/security/outbox objects.

drop view if exists public.admin_unified_pipeline;
drop function if exists public.claim_whatsapp_outbox(uuid, integer);
drop function if exists public.record_login_success(text, text, text);
drop function if exists public.record_login_failure(text, text, text);
drop function if exists public.check_login_allowed(text, text);
drop table if exists public.whatsapp_outbox;
drop table if exists public.login_locks;
drop table if exists public.login_attempts;
drop table if exists public.admin_audit_logs;

update public.site_settings_public
set phone = '+256 702 422 156', whatsapp = '256740517889', updated_at = now()
where id = 1;
