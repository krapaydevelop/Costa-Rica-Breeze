# ADR 0007 — Content engine

**Status:** accepted · **Phase:** 3

## Context

Phase 3 adds the dynamic content layer: nine tables (menu, services, events,
gallery, promotions, FAQs) plus readers that feed the public site. Phase 2's
empty states remain the default until real content is supplied.

## Decision

### A. Nine tables

`menu_categories`, `menu_items`, `service_categories`, `services`,
`service_packages`, `events`, `gallery_images`, `promotions`, `faqs`. Each
follows Phase 1 conventions: UUID PKs, timestamps, `touch_updated_at`
trigger, RLS enabled, `published`/`active` flags.

### B. Composite FK for `menu_items` and `services`

`menu_items.department_id` duplicates `menu_categories.department_id`. To
prevent drift, a composite FK `(department_id, category_id) →
menu_categories(department_id, id)` is used instead of two independent FKs.
`menu_categories` and `service_categories` gained `unique (department_id, id)`
to satisfy the referenced-key requirement. This is finding H1 from the
supervisor's register.

### C. Query-filter rule for event/promotion expiry

"Completed events must automatically leave the upcoming events section" and
"expired promotions stop displaying" are implemented as query filters
(`event_date >= now() AND event_status = 'published'`; `start_date <= now()
AND (end_date IS NULL OR end_date >= now())`), not cron jobs. Cron is a
correctness dependency; filters are not. This is finding M1.

### D. Reader contract

Every public reader in `src/lib/content/*`:
- Returns `[]` (or `null` for singular) when Supabase is not configured.
- Catches Supabase errors and returns `[]`/`null`; never throws to the page.
- Is server-only (no `"use client"` in the chain).
- Uses the anon-key server client, never the admin client.

## Consequences

- Empty arrays render as Phase 2 empty states — no visual change.
- Adding content in Phase 4 populates pages immediately.
- Schema verified against a real database in Phase 3.

## Testing

- `tests/unit/content-readers.test.ts` — 10 tests, all pass with Supabase absent.
- Migration applied via `npx supabase db push --remote`.
- RLS verified via SQL assertions.
