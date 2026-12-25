# Car-wash image and sitemap correction

## Car-wash page

- Kept the two verified Costa Rica Breeze wash-bay photos as the car-wash hero and gallery images.
- Removed the misclassified ice-bucket photo from Car Wash and listed it under Bar & Nightclub.
- Removed the old car-wash poster from the public assets because it displays outdated numbers (`0700 417 783`, `0774 313 967`, and `+256 751 595 566`).
- The poster's former public URL now returns HTTP 410, consistent with the older retired event and sauna posters.
- Archived the poster and four generic or unrelated wash photos outside `public/`. Originals are retained in `assets/archive/car-wash/`.
- Checked the shared photo mapping: the supplied Bizzy Band poster entry is the corrected version, and the remaining category mappings match their labels.

## Search Console sitemap

The screenshot shows that Search Console submitted `https://www.costaricabreeze.club/`, which is the HTML homepage. That submission is the source of the “Sitemap is HTML” error. The website's separate sitemap endpoint is `https://www.costaricabreeze.club/sitemap.xml`; it returns XML with 12 canonical URLs and is declared in `robots.txt`.

The submission list belongs to the Google Search Console account and is not stored in this repository. In the `costaricabreeze.club` property, remove the erroneous `/` sitemap entry and submit `sitemap.xml`. Then inspect the homepage and request indexing if the live test is available. Google controls recrawl timing and result selection.

## Verification to run before production publish

- `npm run build`
- `npm run typecheck`
- `npm test`
- Confirm `/car-wash` contains no beer-bucket or retired-poster asset references.
- Confirm `/sitemap.xml` is XML and `/robots.txt` points to it.
