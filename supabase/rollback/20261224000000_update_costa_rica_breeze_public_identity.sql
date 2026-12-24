-- Rollback for 20261224000000_update_costa_rica_breeze_public_identity.sql.
-- Do not restore superseded business contact information from historical seeds.
-- This rollback uses the currently approved call and WhatsApp values; if the
-- production row was customized, restore its secured pre-migration snapshot instead.
update public.site_settings_public
set
  display_name = 'Costa Rica Breeze Leisure Hub',
  phone = '+256 702 422 156',
  whatsapp = '256740517889',
  address = 'Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda'
where id = 1;
