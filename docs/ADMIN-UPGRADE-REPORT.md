# Costa Rica Breeze production upgrade report

## Deployment

- Production URL: <https://www.costaricabreeze.club>
- Vercel deployment: `dpl_CgGBJstswKrxTzcJvz48ZFx6wZtv` (`READY`, Production)
- Source commit: `77644f5e506899c7183160416e8b21817fdce774`
- Source branch: `full-run-phases-3-to-10` (pushed to `origin`)

## Updates media

- 53 poster and menu designs are listed with titles, captions, and alt text.
- 23 massage slides are grouped into portrait, square, and alternate sets with per-slide captions and controls.
- Four supplied source files are available to download: the print PDF, portrait and square slide ZIPs, and editable PowerPoint template.
- Production `/updates` returned HTTP 200 and advertised all 53 posters and 23 slides.
- Production HEAD checks returned HTTP 200 for all 80 poster, slide, and download paths.

## Database migrations

The seven pending migrations were applied to the linked production Supabase project and then verified with `supabase migration list --remote`. All 13 local migration versions now match production:

- `20260103000002_grant_service_role.sql`
- `20260104000002_enquiries_dept_staff_update.sql`
- `20260104000003_dept_staff_content_write.sql`
- `20260129000000_add_seo_fields.sql`
- `20261224000000_update_costa_rica_breeze_public_identity.sql`
- `20261225000000_admin_ops_whatsapp_security.sql`
- `20261225010000_updates_system.sql`

## Verification

- `npm test -- --run`: 39 test files and 198 tests passed.
- `npm run lint`: no ESLint errors or warnings.
- `npm run typecheck`: passed.
- `npm run build`: passed; Next.js reported the existing edge-runtime static-generation notice.
- Production `/updates`: HTTP 200; 53-poster and 23-slide counts present.
- Production poster, slide, and download paths: 80 of 80 returned HTTP 200.
- Production `/api/cron/whatsapp-outbox` without authorization: HTTP 401.
- Production `/admin/login`: HTTP 200 with `Cache-Control: no-store, private` and `X-Robots-Tag: noindex, nofollow`.
- Production homepage: HTTP 200; JSON-LD telephone is `+256740517889`; obsolete phone, retired email, and personal author name are absent.

## Environment configuration

`CRON_SECRET` is configured as a production secret in Vercel. The code defaults `ADMIN_WHATSAPP_NUMBER` to `256702422156`.

Automatic WhatsApp Cloud API delivery is not enabled because these production variables are not configured:

- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`

Until those values are added, queued messages remain in the not-configured state and the application provides a WhatsApp link fallback. `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are optional.

## Rollback

- Application changes from this commit: `git revert 77644f5e506899c7183160416e8b21817fdce774` and push the resulting commit.
- Admin operations schema: review `supabase/rollback/20261225000000_admin_ops_whatsapp_security_rollback.sql` before applying.
- Public Updates schema: review `supabase/rollback/20261225010000_updates_system_rollback.sql` before applying. Export any rows created in `public.updates` before rollback.
- Identity settings: `supabase/rollback/20261224000000_update_costa_rica_breeze_public_identity.sql` contains the corresponding rollback.
- The migrations are separate from the Vercel deployment. Revert application and database changes independently; preserve operational records when deciding whether to run SQL rollback files.

## Files changed by the media integration

- `src/components/updates/media-gallery.tsx`
- `src/components/updates/slide-deck-viewer.tsx`
- `src/lib/updates/media-catalog.ts`
- `tests/unit/updates-media-catalog.test.ts`
- `vercel.json` and `docs/VERCEL-SETUP.md`
- `public/images/updates/posters/`, `public/images/updates/slides/`, and `public/downloads/updates/`
