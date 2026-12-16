import { devices, expect, webkit } from "@playwright/test";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "https://costa-rica-breeze.vercel.app";
const screenshotDirectory = path.join(process.cwd(), "evidence", "iphone17-pages");
const routes = [
  { path: "/", name: "home" },
  { path: "/restaurant", name: "restaurant" },
  { path: "/bar-nightclub", name: "bar-nightclub" },
  { path: "/sauna-steam", name: "sauna-steam" },
  { path: "/salon-barbershop", name: "salon-barbershop" },
  { path: "/car-wash", name: "car-wash" },
  { path: "/events", name: "events" },
  { path: "/gallery", name: "gallery" },
  { path: "/about", name: "about" },
  { path: "/contact", name: "contact" },
  { path: "/privacy", name: "privacy" },
  { path: "/terms", name: "terms" },
];

const { defaultBrowserType: _defaultBrowserType, ...iphone17 } = devices["iPhone 17"];
const browser = await webkit.launch({ headless: true });
const results = [];

try {
  await mkdir(screenshotDirectory, { recursive: true });

  // WebKit desktop coverage represents Safari on macOS; captures below use iPhone 17.
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const route of routes) {
    const page = await desktopContext.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => {
      errors.push(`${request.url()}: ${request.failure()?.errorText ?? "request failed"}`);
    });

    const response = await page.goto(`${baseUrl}${route.path}`, {
      waitUntil: "networkidle",
      timeout: 90_000,
    });
    if (!response || response.status() >= 400) {
      throw new Error(`Desktop Safari ${route.path} returned ${response?.status() ?? "no response"}`);
    }
    await expect(page.locator("main")).toBeVisible();
    const layout = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    if (layout.scrollWidth > layout.width + 1) {
      errors.push(`horizontal overflow ${layout.scrollWidth}px > ${layout.width}px`);
    }
    if (errors.length) throw new Error(`Desktop Safari ${route.path}: ${errors.join(" | ")}`);
    await page.close();
  }
  await desktopContext.close();

  const context = await browser.newContext(iphone17);
  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => {
      errors.push(`${request.url()}: ${request.failure()?.errorText ?? "request failed"}`);
    });

    const response = await page.goto(`${baseUrl}${route.path}`, {
      waitUntil: "networkidle",
      timeout: 90_000,
    });
    if (!response || response.status() >= 400) {
      throw new Error(`iPhone 17 Safari ${route.path} returned ${response?.status() ?? "no response"}`);
    }
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("header")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Chat with Costa Rica Breeze Leisure Hub on WhatsApp" }),
    ).toBeVisible();

    // Force lazy imagery to load before capturing the long page.
    const imageFailures = await page.evaluate(async () => {
      const images = [...document.images];
      for (const image of images) image.loading = "eager";
      await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
      return images.filter((image) => image.naturalWidth === 0).map((image) => image.currentSrc);
    });
    if (imageFailures.length) errors.push(`images failed: ${imageFailures.join(", ")}`);

    const layout = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    if (layout.scrollWidth > layout.width + 1) {
      errors.push(`horizontal overflow ${layout.scrollWidth}px > ${layout.width}px`);
    }
    if (errors.length) throw new Error(`iPhone 17 Safari ${route.path}: ${errors.join(" | ")}`);

    const screenPath = path.join(screenshotDirectory, `iphone17-${route.name}-screen.png`);
    const fullPath = path.join(screenshotDirectory, `iphone17-${route.name}-full-page.png`);
    await page.screenshot({ path: screenPath, fullPage: false, scale: "device", animations: "disabled" });
    await page.screenshot({ path: fullPath, fullPage: true, scale: "device", animations: "disabled", timeout: 90_000 });

    const { viewport, deviceScaleFactor } = iphone17;
    const screenBuffer = await readFile(screenPath);
    const expectedWidth = viewport.width * deviceScaleFactor;
    const expectedHeight = viewport.height * deviceScaleFactor;
    const dimensions = {
      width: screenBuffer.readUInt32BE(16),
      height: screenBuffer.readUInt32BE(20),
    };
    if (dimensions.width !== expectedWidth || dimensions.height !== expectedHeight) {
      throw new Error(`${route.path} viewport screenshot is ${dimensions.width}x${dimensions.height}`);
    }

    for (const outputPath of [screenPath, fullPath]) {
      const file = await stat(outputPath);
      results.push({ file: path.basename(outputPath), bytes: file.size });
      console.log(`${outputPath}: ${file.size.toLocaleString()} bytes`);
    }
    await page.close();
  }
  await context.close();

  const manifest = {
    baseUrl,
    browser: "WebKit (Playwright iPhone 17 device profile)",
    viewport: iphone17.viewport,
    deviceScaleFactor: iphone17.deviceScaleFactor,
    pages: routes.map(({ path: routePath, name }) => ({
      path: routePath,
      screenshots: [`iphone17-${name}-screen.png`, `iphone17-${name}-full-page.png`],
    })),
    screenshotCount: results.length,
    screenshots: results,
  };
  await writeFile(path.join(screenshotDirectory, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Saved ${results.length} iPhone 17 screenshots to ${screenshotDirectory}`);
  console.log("All 12 public pages passed iPhone 17 and desktop WebKit navigation, image, and layout checks.");
} finally {
  await browser.close();
}
