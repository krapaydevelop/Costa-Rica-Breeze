# Search Console — sitemap and indexing checklist

Search Console access and property ownership were not exercised during this run. The owner previously supplied a screenshot showing `https://www.costaricabreeze.club/sitemap.xml` as “Couldn't fetch” and the homepage root submitted as a sitemap with an error.

1. In the verified Domain or URL-prefix property for `https://www.costaricabreeze.club`, remove the root URL submission from the Sitemaps page. The homepage is not a sitemap.
2. Verify the live `/sitemap.xml` directly returns HTTP 200 with XML before submitting it again.
3. Submit only `sitemap.xml` (relative to the verified property) and wait for Google to process it.
4. Use URL Inspection on the sitemap URL and representative public pages. Check crawl status, canonical selection and indexing reason; do not infer indexing from sitemap submission alone.
5. Review robots directives and ensure the production robots response allows intended public routes.
6. Recheck the submitted sitemap's last-read date, status and discovered URL count. Save screenshots and dates for comparison.
7. Do not request indexing repeatedly before the underlying fetch/availability issue is resolved.

This run has not changed Search Console or submitted a sitemap. A successful local build does not establish live sitemap availability.
