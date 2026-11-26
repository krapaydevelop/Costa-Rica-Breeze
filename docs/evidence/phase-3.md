# Phase 3 evidence (retrospective) + Phase 4a opening checklist

## 1. Revoke verification (zero rows)

```
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and grantee = 'anon'
  and table_name in ('profiles','site_settings_private');
```

Result: zero rows.

## 2. Harden migration

`supabase/migrations/20260103000001_harden_anon_grants.sql` pushed successfully (commit 4837349).

## 3. pg_policies

31 rows; see prior pack (audit_logs, bookings, departments, enquiries, events, faqs, gallery_images, menu_categories, menu_items, profiles, promotions, service_categories, service_packages, services, site_settings_private, site_settings_public). No policies for anon on profiles/site_settings_private.

## 4. Homepage wiring

Four section components (restaurant-highlights, bar-entertainment, upcoming-events, gallery-preview) converted to async server components calling readers. PromotionList wired on /events; FaqList wired on /contact.

## 5. Build/lint/typecheck

All pass.

## 6. EOF write mechanism

Root cause: heredoc-terminator (`EOF`) lines were included in Write tool content strings; the tool writes verbatim. Mitigation: never include a heredoc terminator in Write content. No tool defect.