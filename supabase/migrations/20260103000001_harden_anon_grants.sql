-- Phase 3.1 corrective: harden anon grants.
-- The SELECT grants on profiles and site_settings_private to anon were
-- applied out-of-band and revoked out-of-band. This migration records the
-- intent so a fresh db push normalises the state and an audit trail exists.

revoke select on public.profiles from anon;
revoke select on public.site_settings_private from anon;
revoke all on public.profiles from anon;
revoke all on public.site_settings_private from anon;
