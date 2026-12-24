# Remaining owner actions — current handoff

The live site still runs its previously recorded production deployment. The current implementation branch is not deployed because the release safety gates below are open.

## Business information and privacy

- Confirm current menus, prices, service/package details and availability wherever the site asks visitors to enquire. Do not add unverified details.
- Confirm a privacy-data retention period and arrange local legal review of the privacy notice.
- Supply a verified TIN and confirm whether it should be public before publishing it.
- Confirm permission to republish identifiable people in owner-supplied photos and treatment/nightlife artwork before using those assets outside the website.
- Confirm event availability before sharing time-sensitive artwork. Flagged old poster URLs are configured to return HTTP 410 once this code is deployed; their stored bytes are preserved.

## External profiles and Search Console

- Complete the Google Business Profile and Tripadvisor checks in their guides; ownership/control was not verified here.
- Verify Instagram and TikTok profiles and update profile details if needed. No external profiles or posts were changed.
- In Search Console, remove the homepage root submission as a sitemap and keep only `https://www.costaricabreeze.club/sitemap.xml` after checking the live XML response.

## Vercel Analytics

- The Analytics component and bounded interaction events are in the implementation branch. Dashboard ingestion/counts have not been verified; no analytics data claims are made.
- `@vercel/speed-insights` is not included in this implementation.

## Supabase, tests and release

- Configure a dedicated non-production Supabase test project or branch and local credentials, then rerun the guarded `npm test` suite. Its safety guard was not bypassed.
- If a production identity migration is needed, capture the exact current row securely and prove the rollback restores that snapshot before applying the migration. No migration or database write was performed.
- After gates pass, run the full checklist in `docs/DEPLOYMENT-CHECKLIST.md`, then deploy from the task branch. Do not push to `main` or change DNS/Vercel domain settings.
- Booking/enquiry abuse limiting remains per serverless instance. A distributed limiter would require a suitable persistent service and owner choice.

## Optional Vercel connector

The Vercel CLI was available for project inspection. The separate Vercel MCP team connector returned HTTP 403; no account-wide connector changes were made and none are required for the code deployment path.
