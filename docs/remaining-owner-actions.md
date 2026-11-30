# Remaining Owner Actions

Status: PENDING owner input. No values or policy claims are inferred below.

## Business Details

- **Tax Identification Number (TIN):** Supply the verified TIN and confirm whether it should be public. The About page currently has no TIN block; after confirmation, add a clearly labelled block there and in the footer only if the owner approves footer display. Until then, publish no TIN.
- **Menu and prices:** Supply the current approved menu, service/package details, prices, currency, and any applicable conditions for each department. Update the department pages only from the supplied information. Add JSON-LD `menu` or `priceRange` only after the owner confirms the values.

## Profiles and Policy

- **Facebook, X, and YouTube:** Supply the canonical profile URLs for each active account. Add confirmed URLs to `src/lib/social.ts`; the footer links and JSON-LD `sameAs` are derived from that configuration.
- **Privacy policy:** Supply approved policy text, including data collected and purposes, retention periods, user rights, and the scope/contact responsibilities of the Data Protection Officer. Replace the visible `/privacy` placeholder only after review; no retention or DPO-scope claim is currently made.
- **Open Graph image:** Supply an approved 1200x630 image, or approve a composed design using the Costa Rica Breeze logo and the tagline "Eat. Unwind. Celebrate." No OG composition is created from the logo alone.

## Brand Assets

- **Transparent logo:** The supplied 1080x1080 JPEG has an opaque dark-teal background and currently appears as a square against the white header. Supply the same approved logo as a high-resolution transparent PNG or SVG to remove that visible box; the current file has not been altered.
- **Standalone square mark:** The current 512x512 favicon is derived from the supplied square lockup and is not distorted. If the owner wants a simpler favicon with better small-size legibility, supply an approved standalone square mark; do not crop or redraw the current logo without approval.

## Venue Photographs

- **Authenticity and consent:** Confirm which classified venue images genuinely depict Costa Rica Breeze and provide permission for identifiable people. The earlier redesign did not perform private-bucket ingestion. After confirmation and approval, use the private bucket/signed-URL pipeline for approved venue photos. Public-bucket ingestion remains gated and was not performed; EXTERNAL shards remain excluded.

## Production and Security

- **Production environment (Vercel GATE A):** Provision/configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` through the approved secret-management process. No production values are stored in this handoff; do not deploy until the gate is approved.
- **Production domain:** Decide the canonical production hostname. Then configure `NEXT_PUBLIC_SITE_URL` so canonical URLs, sitemap, Open Graph metadata, and the JSON-LD logo URL use that domain. No production domain is assumed here.
- **TLS override:** `NODE_TLS_REJECT_UNAUTHORIZED=0` remains an open security finding. Identify why it was added and approve a remediation plan; remove it only after affected TLS connections are verified. It was not changed in this pass.

## Current Gates

- Menu, prices, TIN, social profile URLs, privacy-policy text, transparent logo, optional standalone favicon mark, approved OG image, photograph authenticity/consent, production domain, production environment, and TLS remediation remain owner-gated.
- No public-bucket ingestion, environment-value changes, deployment, migration application, or fabricated business/policy content was performed.