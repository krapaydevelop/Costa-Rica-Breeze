# Vercel Web Analytics

The root layout includes Vercel's `Analytics` component from `@vercel/analytics/next`. It records aggregate page views and client-side route transitions after the project has Web Analytics enabled in Vercel. No custom events are configured, so booking, enquiry, phone, WhatsApp, gallery, and other interaction details are not sent as custom analytics events.

## Dependency note

`@vercel/analytics` 2.0.1 declares optional peer integrations for several unrelated frameworks. npm's strict peer resolver attempted to install an optional SvelteKit/Vite integration that conflicts with this repository's Vite 5 test tooling. The package was installed with npm's legacy peer resolver for this one install only; no repository-level `legacy-peer-deps` setting was added. The production build and dependency tree must pass before deployment.

## Privacy

Vercel states that Web Analytics does not use third-party cookies and records anonymous aggregate data. Its documentation says visitor distinction uses a hash derived from the incoming request and the visitor session is discarded after 24 hours. Page-view records may include timestamp, URL/path, referrer, filtered query parameters, approximate geography, device/OS/browser information, and script version. Do not add personal information to URLs or query strings. Form contents are not passed to analytics.

The public privacy notice describes this processing. Vercel's current details are documented at [Web Analytics privacy and compliance](https://vercel.com/docs/analytics/privacy-policy).

## Enable and verify in Vercel

1. Web Analytics was enabled for the `costa-rica-breeze` Vercel project on 24 December 2026; CLI returned `enabled: true`.
2. Deploy the integration.
3. Visit the production site and navigate between a few pages. A browser content blocker can prevent collection.
4. In browser developer tools, verify that the Web Analytics script loads and a page-view request succeeds. Then check the Vercel Analytics dashboard. Do not report data as received until it is visible there.

The Vercel dashboard for this project indicates that custom Events require a Pro team. No plan change was made and no custom event helper or click/form/gallery/service event instrumentation was deployed. Basic page views are enabled; custom-event tracking is an owner decision after any plan change.
