> Historical snapshot; current status is superseded by `docs/DEPLOYMENT-RECORD-2026-12-24.md` and `docs/PHASE-3-TO-9-REPORT.md`.

# Security and asset audit — December 2026

## Application and source maps

- Installed Next.js: `14.2.35` (`npm.cmd list next`). The official Next.js December 2025 advisory lists `14.2.35` as the fixed 14.x release for CVE-2025-55184. CVE-2025-55183 affects Next.js 15.x and 16.x App Router versions; stable Next.js 14.x is not listed as affected. See the [Next.js security update](https://nextjs.org/blog/security-update-2025-12-11).
- `next.config.mjs` sets `productionBrowserSourceMaps: false`.
- `package.json` explicitly targets Safari 12 and iOS Safari 12, matching the Next.js 14 browser baseline.
- Vercel project setting `protectedSourcemaps` is enabled.
- A public request to `/_next/static/chunks/main.js.map` returned HTTP `403`; the request was denied. The requested `main.js.map` path did not return source-map content.
- Next.js 14 is outside the currently supported versions listed in the [Next.js support policy](https://nextjs.org/support-policy). The requested CVE patch level is present; a major-version upgrade should be planned separately because it changes the app runtime and React compatibility.

## Environment variable review

The Vercel production environment has these `NEXT_PUBLIC_` names:

| Variable | Classification |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL; not a credential |
| `NEXT_PUBLIC_SUPABASE_URL` | Public Supabase project endpoint; not a credential |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public client key by Supabase design; it is not a service-role secret. Row Level Security and database policies remain the access boundary. |

`SUPABASE_SERVICE_ROLE_KEY` is stored as a Vercel Secret without the `NEXT_PUBLIC_` prefix. `TEST_USER_PASSWORD` is also stored as a Secret and is scoped to Preview. Environment values were not copied into this report.

## Rendered HTML and build

- `npm.cmd run build` completed successfully.
- Eleven generated HTML files were inspected. They contain no `__NEXT_DATA__` script; this App Router build uses the React Server Components payload format instead.
- Scanning generated HTML against local server-only environment values found no matches, including no service-role value. No JWT-shaped token, internal filesystem path, or service-role variable marker was found.
- No production `.map` files were emitted under `.next/static`.

## Vercel access settings

- Vercel Authentication is set to `preview`, protecting preview deployments while leaving production URLs public for visitors.
- Project runtime is set to Node.js `22.x`, matching the repository's declared engine range (`>=22 <25`).
- Vercel Protected Source Maps is enabled.

## Image review

- Added the user-supplied Free Style Night poster (`80693.png`) as a Safari-compatible JPEG at `public/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.jpg` (with WebP retained). The Events hero displays the full poster without cropping.
- Existing WebP files were retained; JPEG copies are now used as compatible fallbacks for older Safari releases. No older image files were deleted. Existing image assets are referenced by site data, page source, or the asset map; deleting them solely by age would remove content the site still uses.
- The remaining supplied ZIP contents were reviewed for duplicates, service relevance, and image quality. Unrelated product images and duplicates were not added.

## Monitoring

No fake credentials or remote-execution decoys were added. The optional honeypot suggestion was not needed for the requested configuration audit.
