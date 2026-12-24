-- Prepared for management review. Do not apply until the production database
-- change is explicitly scheduled and the rollback is available.
update public.site_settings_public
set
  display_name = 'Costa Rica Breeze Leisure Hub',
  phone = '+256 740 517889',
  whatsapp = '256702422156',
  address = 'Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda'
where id = 1;
