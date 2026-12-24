# Costa Rica Breeze website backlog

## Owner confirmation and content

- Confirm a fixed privacy-data retention period and obtain local legal review of the privacy notice.
- Supply verified restaurant food and drink menus and prices before publishing them.
- Confirm current sauna, steam, salon, barbershop, and car-wash prices and availability where the site does not already have a verified source.
- Provide a current event calendar and recurring entertainment schedule before publishing dates or times.
- Review supplied older artwork for retired contact details and unverified dates before posting it externally.

## Operations and external listings

- Use `docs/SEARCH-CONSOLE-IMMEDIATE-ACTIONS.md` after deployment.
- Verify/update the Google Business Profile and Tripadvisor listing using the owner guides in `docs/`.
- Update Instagram and TikTok profile links and details using `docs/SOCIAL-MEDIA.md`.
- Configure isolated Supabase test credentials and authenticate Supabase CLI before a future migration or database-backed test run.
- Confirm the production migration history in Supabase before deciding whether the public identity migration is pending.

## Engineering

- Confirm Vercel Analytics page-view requests arrive in the dashboard after the production deployment; this run enables basic page views only and adds no custom events.
- Decide whether custom Vercel Analytics events are needed; the dashboard indicates the Events feature requires a Pro team. No plan change is included in this run.
- Add durable, distributed rate limiting if the public form volume or abuse profile warrants it; current in-memory limits are per serverless instance.
- Review `npm audit` results after the Next.js and Sharp security update and plan remaining dependency work.
- Add an isolated Supabase test environment so the existing Vitest suite can run safely.
- Review Next.js Edge Runtime usage and static-generation implications for routes that opt into Edge.
