-- Rollback for 20261224000000_update_costa_rica_breeze_public_identity.sql.
-- The number +256 774 313 967 and its WhatsApp form below are obsolete
-- historical seed values; this rollback is not for customer-facing publication.
-- Restores the identity values from the original seed migration. If production
-- had customized these values before applying the forward migration, restore
-- that pre-migration snapshot instead of running this seed-value rollback.
update public.site_settings_public
set
  display_name = 'Costa Rica Breeze Leisure Restaurant & Bar',
  phone = '+256 774 313 967',
  whatsapp = '256774313967',
  address = 'Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda'
where id = 1;
