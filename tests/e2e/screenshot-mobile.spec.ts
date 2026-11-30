import { expect, test, devices } from "@playwright/test";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const baseUrl = "https://costa-rica-breeze.vercel.app";
const screenshotDirectory = path.resolve(process.cwd(), "evidence", "screenshots");
const routes = [
  { path: "/", name: "home" },
  { path: "/restaurant", name: "restaurant" },
  { path: "/bar-nightclub", name: "bar-nightclub" },
  { path: "/sauna-steam", name: "sauna-steam" },
  { path: "/salon-barbershop", name: "salon-barbershop" },
  { path: "/car-wash", name: "car-wash" },
  { path: "/events", name: "events" },
  { path: "/privacy", name: "privacy" },
];

test.use({
  ...devices["iPhone 13"],
  viewport: { width: 390, height: 844 },
  screen: { width: 390, height: 844 },
});

test.beforeAll(async () => {
  await mkdir(screenshotDirectory, { recursive: true });
});

for (const route of routes) {
  test(`capture iPhone 13 screenshot: ${route.path}`, async ({ page }) => {
    test.setTimeout(120_000);

    const response = await page.goto(`${baseUrl}${route.path}`, {
      waitUntil: "networkidle",
      timeout: 90_000,
    });

    expect(response, `No response for ${route.path}`).not.toBeNull();
    expect(response!.status(), `${route.path} returned an error`).toBeLessThan(400);
    await expect(page.locator("main")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Chat with Costa Rica Breeze on WhatsApp" }),
    ).toBeVisible();

    if (route.path === "/" || route.path === "/events") {
      await page.waitForTimeout(2_000);
    }

    const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    const deviceScaleFactor = Number(devices["iPhone 13"].deviceScaleFactor ?? 1);
    const screenshotScale = pageHeight * deviceScaleFactor > 32_767 ? "css" : "device";

    await page.screenshot({
      path: path.join(screenshotDirectory, `mobile-${route.name}.png`),
      fullPage: true,
      scale: screenshotScale,
      animations: "disabled",
      timeout: 90_000,
    });
  });
}
