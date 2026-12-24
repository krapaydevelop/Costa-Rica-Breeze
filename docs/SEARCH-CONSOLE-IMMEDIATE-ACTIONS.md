# Search Console immediate actions

Search Console actions require the site owner's Google account. No Search Console property was modified by this run.

1. Open [Google Search Console](https://search.google.com/search-console) and select the verified `https://www.costaricabreeze.club/` property.
2. Open **Indexing → Sitemaps**. Remove the submitted homepage URL `/` because a normal page is not a sitemap.
3. Submit `sitemap.xml`. The full URL is `https://www.costaricabreeze.club/sitemap.xml`.
4. Use the URL inspection field to test the live versions of `/`, `/about`, `/restaurant`, `/bar-nightclub`, `/sauna-steam`, `/salon-barbershop`, `/car-wash`, `/events`, `/gallery`, `/contact`, `/privacy`, and `/terms`; request indexing for each important public page.
5. After Google processes the crawl, review **Indexing → Pages** and **Enhancements** for crawl, canonical, and structured-data issues.
6. If the sitemap reports a fetch failure, open the sitemap URL in a browser and use URL Inspection's live test before resubmitting. A browser response alone does not confirm Googlebot access.

Expected sitemap: 12 canonical public URLs on the custom domain, with no admin or API routes.
