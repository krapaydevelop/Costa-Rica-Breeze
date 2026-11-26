# ADR 0004 — Settings split (public vs private)

**Status:** proposed · **Phase:** 1

## Context

The spec requires `site_settings` to be admin-editable, but the homepage needs hero copy, phone, socials, and SEO metadata to render anonymously. A single table forces either a service-key read for public pages, or RLS policies that leak private fields.

## Decision

- `site_settings_public` (single row, `id smallint PK CHECK (id=1)`): display name, description, phone, whatsapp, address, `maps_url`, `socials jsonb`, `hero_heading`, `hero_description`, `hero_images jsonb`, `logo_url`, `favicon_url`, `seo jsonb` — `anon` `SELECT` allowed.
- `site_settings_private`: admin email, integration keys, internal defaults — `super_admin` only.
- Writes to public: `super_admin` or `manager` via server action, with `audit_logs` per write.

## Consequences

The homepage renders with the anon key; private fields cannot leak. Two tables, one admin form behind one server action.

## Testing

`anon` `SELECT` returns the public row and zero rows from private; `manager` `UPDATE` on public succeeds, on private fails.

## Alternatives

Single table with a per-row `public/private` flag — rejected (row-level RLS still requires the caller to know which rows are public; a mistaken flag is a silent leak).
