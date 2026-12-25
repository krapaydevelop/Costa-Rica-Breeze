import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/restaurant",
  "/bar-nightclub",
  "/sauna-steam",
  "/salon-barbershop",
  "/car-wash",
  "/events",
  "/updates",
  "/gallery",
  "/contact",
  "/privacy",
  "/terms",
];

test("all public routes render without a client exception or retired contact details", async ({ page }) => {
  test.setTimeout(120000);
  const pageErrors: string[] = [];
  for (const route of publicRoutes) {
    const routePage = await page.context().newPage();
    routePage.on("pageerror", (error) => pageErrors.push(error.message));
    const response = await routePage.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `${route} response`).toBe(200);
    await expect(routePage.locator("main h1").first(), `${route} heading`).toBeVisible();
    const pageText = await routePage.locator("body").innerText();
    expect(pageText).not.toMatch(/infofizokratel@gmail\.com|\+?256\s*774\s*313\s*967/i);
    await routePage.close();
  }

  expect(pageErrors).toEqual([]);
});

test("homepage hero and contact actions match approved content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Costa Rica Breeze Leisure Hub/i, level: 1 })).toBeVisible();
  await expect(page.getByText("Where Leisure Meets Experience.", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Explore Our Services/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Make a Reservation/i })).toBeVisible();

  const contactPage = await page.context().newPage();
  await contactPage.goto("/contact", { waitUntil: "domcontentloaded" });
  await expect(contactPage.locator('main a[href="tel:+256740517889"]').first()).toBeVisible();
  await expect(contactPage.locator('main a[href^="https://wa.me/256702422156"]').first()).toBeVisible();
  const homepageHtml = await contactPage.locator("html").innerHTML();
  expect(homepageHtml).not.toMatch(/costaricabreeze05@gmail\.com|Amiine Faisal|fizokratelity/);
  expect(homepageHtml).toContain('"telephone":"+256740517889"');
});

test("wellness menu contains the nine confirmed prices", async ({ page }) => {
  await page.goto("/sauna-steam");
  for (const price of ["UGX 50,000", "UGX 60,000", "UGX 70,000", "UGX 80,000", "UGX 100,000", "UGX 200,000"]) {
    await expect(page.getByText(price, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Enquire about this treatment" }).first()).toHaveAttribute("href", /^https:\/\/wa\.me\/256702422156/);
});

test("sitemap and retired promotional artwork safeguards work", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const sitemapXml = await sitemap.text();
  expect((sitemapXml.match(/<loc>/g) ?? []).length).toBe(13);
  expect(sitemapXml).not.toContain("vercel.app");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("https://www.costaricabreeze.club/sitemap.xml");

  const retiredArtworkPaths = [
    "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.webp",
    "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.webp",
    "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.webp",
    "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.jpg",
    "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.webp",
    "/images/car-wash/car-wash-services-bombo-road.png",
  ];
  for (const path of retiredArtworkPaths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(410);
  }

  const correctedPoster = await request.get("/images/events/costa-rica-breeze-bizzy-band-live-music-poster-corrected.webp");
  expect(correctedPoster.status()).toBe(200);

  const updatesSitemap = await request.get("/updates/sitemap.xml");
  expect(updatesSitemap.status()).toBe(200);
  expect(updatesSitemap.headers()["content-type"]).toContain("xml");
  const updatesPage = await request.get("/updates");
  expect(updatesPage.status()).toBe(200);
  const updatesHtml = await updatesPage.text();
  expect(updatesHtml).toContain("Posters &amp; designed artwork");
  for (const path of ["/images/updates/saturday-live-band-bizzy-band.webp", "/images/updates/free-style-night.webp", "/images/updates/saturday-live-band.webp", "/images/updates/tukigale-sauna-steam-offer.webp", "/images/updates/car-wash-services-bombo-road.png"]) {
    expect((await request.get(path)).status(), path).toBe(200);
    expect(updatesHtml).toContain(path);
  }
});

test("car-wash page uses only mapped car-wash photos and keeps bar service imagery on the bar page", async ({ request }) => {
  const carWash = await request.get("/car-wash");
  expect(carWash.status()).toBe(200);
  const carWashHtml = await carWash.text();
  expect(carWashHtml).toContain("car-wash-vehicle-being-washed-outdoors-bombo-road.jpg");
  expect(carWashHtml).toContain("car-wash-car-being-washed-at-a-wash-bay-bombo-road.jpg");
  expect(carWashHtml).not.toContain("car-wash-vehicle-wash-in-progress-bombo-road.jpg");
  expect(carWashHtml).not.toContain("car-wash-services-bombo-road.png");
  expect(carWashHtml).not.toMatch(/774[\s-]?313[\s-]?967/);

  const bar = await request.get("/bar-nightclub");
  expect(bar.status()).toBe(200);
  expect(await bar.text()).toContain("bar-ice-bucket-bottle-service-kampala.jpg");
});
