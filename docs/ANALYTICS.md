# Vercel Analytics

The public root layout includes `@vercel/analytics`. The site also records bounded interaction events through `src/lib/analytics/events.ts`: call clicks, WhatsApp clicks, enquiry and booking outcomes, directions, service views, menu views and gallery actions. Event properties use fixed categories and do not include names, phone numbers, email addresses or message text.

The global floating WhatsApp link is hidden on the Sauna & Steam route so it cannot cover treatment prices. Treatment cards provide their own direct WhatsApp enquiry links.

## Verification status

The project build includes the Analytics component. The Vercel dashboard connector currently cannot read the project analytics view, and event ingestion has not been verified. No visitor counts or custom-event reporting are claimed. Check the Vercel Analytics dashboard after the next approved production deployment and normal page navigation.

The CSP permits the exact `https://va.vercel-scripts.com` origin used by the package's development debug script. Analytics collection endpoints remain same-origin; no wildcard script or connection host was added.

## Privacy

The privacy notice describes Vercel Analytics as a site measurement service. Do not add personal information to paths, query strings, analytics properties or error logs. Do not submit real customer information to verify event handling.

The `@vercel/speed-insights` package and component are not included; this project only adds the Analytics integration requested in the phase plan.
