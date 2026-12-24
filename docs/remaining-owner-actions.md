# Remaining owner actions — current handoff

The application is deployed on `https://www.costaricabreeze.club/`. This list records items that require owner confirmation, an external account, paid Vercel capability, or legal review.

## Business information and privacy

- Confirm current menus, prices, service/package details, and any conditions for departments where the site asks visitors to contact the venue. Do not add unverified details.
- Confirm a privacy-data retention period and have the privacy notice reviewed for local legal accuracy. The current notice identifies the user-provided DPO mailbox `infofizokratel@gmail.com` and includes Vercel Web Analytics processing.
- Supply a verified TIN and confirm whether it should be public before publishing it.
- Confirm which classified venue photographs depict the current venue and that identifiable people may be shown. No new public-bucket ingestion was performed in this run.
- Review old promotional artwork before external reuse. Some supplied files contain the retired number `+256 774 313 967`, swapped contact labels, or event claims that are not verified as current. These files remain unmodified; flagged artwork is excluded from the website's current featured/gallery content.

## External profiles and Search Console

- Complete the Google Business Profile and Tripadvisor checks in their guides; listing ownership/control was not verified here.
- Verify the Instagram and TikTok profiles and update their profile details if needed. No external profiles or posts were changed.
- In Search Console, remove the homepage root submission as a sitemap and keep only `https://www.costaricabreeze.club/sitemap.xml`. The live sitemap returned valid XML with 12 custom-domain URLs.

## Vercel Analytics

- Web Analytics is enabled for the Vercel project and the generated script returned HTTP 200 after deployment. Check real visitor page-view data in the Vercel dashboard; automation used for verification is excluded as a bot and cannot validate counts.
- Custom events are not implemented. The Vercel dashboard shown for this project says the Events feature requires a Pro team. No paid plan was selected or upgraded. Basic anonymous page views remain enabled.

## Supabase and tests

- Authenticate/install the Supabase CLI and configure a dedicated non-production test project or branch before running database-backed Vitest tests or applying the public identity migration. No migration or database write was performed during this run.
- Production environment variable names are configured on Vercel, and `/api/health` returns `ok: true`. Values are intentionally omitted from project docs.
- The lightweight booking/enquiry limiter is per serverless instance. Add a distributed limiter only if the owner chooses a suitable service/plan; current protection is not a globally coordinated quota.

## Optional account-wide Vercel integration

The app is set up and deployed using the authenticated Vercel CLI. The separate Vercel MCP team scope returned HTTP 403 and the browser host for interactive team authorization was unavailable. No further account-wide Codex connector integration was performed; it is not required for the deployed site.
