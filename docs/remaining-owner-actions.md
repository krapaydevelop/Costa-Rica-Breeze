# Remaining Owner Actions

Status: PENDING owner input. No values or policy claims are inferred below.

## Business Details

- **Tax Identification Number (TIN):** Supply the verified TIN and confirm whether it should be public. The About page currently has no TIN block; after confirmation, add a clearly labelled block there and in the footer only if the owner approves footer display. Until then, publish no TIN.
- **Menu and prices:** Supply the current approved menu, service/package details, prices, currency, and any applicable conditions for each department. Update the department pages only from the supplied information. Add JSON-LD `menu` or `priceRange` only after the owner confirms the values.

## Profiles and Policy

- **Facebook, X, and YouTube:** Supply the canonical profile URLs for each active account. Add confirmed URLs to `src/lib/social.ts`; the footer links and JSON-LD `sameAs` are derived from that configuration.
- **Privacy policy:** Supply approved policy text, including data collected and purposes, retention periods, user rights, and the scope/contact responsibilities of the Data Protection Officer. Replace the visible `/privacy` placeholder only after review; no retention or DPO-scope claim is currently made.
- **Open Graph image:** Supply an approved 1200x630 image, or approve a composed design using the Costa Rica Breeze logo and the tagline "Eat. Unwind. Celebrate." No OG composition is created from the logo alone.
- **Terms page official domain:** Confirm whether costaricabreezeleisurehub.com is registered and DNS-pointed to Vercel. The Terms page names it as the official website; until confirmed, the live site remains costa-rica-breeze.vercel.app.
- **Terms page management email:** Confirm that manager@costaricabreezeleisurehub.com is provisioned and receives mail, and whether it is the same contact as the DPO address infofizokratel@gmail.com or a separate address.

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
## v1.0.0 release record (2026-11-30)

- Tag: `v1.0.0` (points to release commit `5fbe3104cde5012ceedabbd15f429b97a711f8eb`).
- Release commit: `5fbe3104cde5012ceedabbd15f429b97a711f8eb`; pushed to `origin/main`.
- Production deployment: READY at `costa-rica-breeze-ay93wedck-krapay.vercel.app`; deployed Git SHA `0ea5e0da94ebe7af3be43b6db744caf70b42ce40` (the post-tag handoff documentation commit).
- Production alias: https://costa-rica-breeze.vercel.app (Vercel inspection confirms the alias is attached).
- Production environment variables: previously configured (4 names: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`); values are not recorded here.
- Preview environment variables: previously configured (2 names: `TEST_USER_PASSWORD`, `TEST_USERS_ALLOWED`); values are not recorded here.
- Test accounts: 4 were seeded and sign-in verified in the prior deployment pass.
- Map: Leaflet pin at `0.344596, 32.568965` with the venue popup.
- WhatsApp float: https://wa.me/256774313967 on all routes.
- Security headers: all 5 verified on the live alias: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS.
- `robots.txt`: live HTTP 200; permits normal public crawling, blocks `/admin` and `/api`, and disallows GPTBot, CCBot, and Google-Extended.
- `sitemap.xml`: live HTTP 200 and lists all 8 public routes.
- Open Graph and Twitter metadata: live; 15 matching tags. The existing JPG is 1080x1080 and the declared dimensions match.
- Owner images: 61 photos copied unchanged into category folders plus the TripAdvisor QR image; `docs/image-asset-map.md` records source and destination names. The original `Costa Rica Pic` folder was left intact.
- Logo: automated cutout failed its gate (bottom corners differ from the sampled teal background; transparent area 69.77%, over the 65% limit). The original JPG remains in the header against the requested teal background.
- Lighthouse: skipped because the Lighthouse CLI is not installed locally.
- Regression gates: `npm ci` completed; unit tests 185/185; production build completed; responsive Playwright tests 14/14.
- Live routes: all 8 return HTTP 200 with titles and brand content; no application-error strings. Homepage includes the logo, map coordinates, WhatsApp link, photo hero, and TripAdvisor QR. Direct checks for the hero, Luwombo photo, and TripAdvisor QR returned 200.
- Vercel CLI's two manual `--prod` attempts returned `fetch failed`; the Git integration then deployed the pushed documentation commit automatically. No dashboard or protection changes were made.

### Remaining owner actions

- Deploy Hook: in Vercel project settings, delete the hook whose Branch contains `.vercel.app/`, or change its Branch to `main`.
- Node.js version: set the Vercel project version to 22.x.
- Dedicated 1200x630 Open Graph image, transparent logo, approved privacy policy, TIN/menu/prices/social profile URLs, and verified venue photography remain owner supplied.
