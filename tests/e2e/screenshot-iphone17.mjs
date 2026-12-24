import { devices, expect, webkit } from "@playwright/test";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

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
const selectedRoutes = process.env.SCREENSHOT_ROUTE_FILTER
  ? routes.filter(({ name, path: routePath }) => name === process.env.SCREENSHOT_ROUTE_FILTER || routePath === process.env.SCREENSHOT_ROUTE_FILTER)
  : routes;

const { defaultBrowserType: _defaultBrowserType, ...iphone17 } = devices["iPhone 17"];
const browser = await webkit.launch({ headless: true });
const results = [];

async function captureFullPage(page, outputPath) {
  const dimensions = await page.evaluate(() => ({
    pageHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
  }));

  if (dimensions.pageHeight <= 30_000) {
    await page.screenshot({ path: outputPath, fullPage: true, type: "jpeg", quality: 88, scale: "css", animations: "disabled", timeout: 90_000 });
    return;
  }

  // WebKit limits any single screenshot dimension to 32,767 pixels.
  // Capture viewport-height strips and assemble one full-page image for very long galleries.
  await page.addStyleTag({
    content: `header { position: static !important; } [aria-label="Chat with Costa Rica Breeze on WhatsApp"] { display: none !important; }`,
  });
  const strips = [];
  for (let top = 0; top < dimensions.pageHeight; top += dimensions.viewportHeight) {
    await page.evaluate((scrollTop) => window.scrollTo(0, scrollTop), top);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const viewport = await page.screenshot({ fullPage: false, type: "jpeg", quality: 88, scale: "css", animations: "disabled" });
    const height = Math.min(dimensions.viewportHeight, dimensions.pageHeight - top);
    strips.push({
      input: await sharp(viewport).extract({ left: 0, top: 0, width: dimensions.viewportWidth, height }).png().toBuffer(),
      left: 0,
      top,
    });
  }
  await sharp({
    create: {
      width: dimensions.viewportWidth,
      height: dimensions.pageHeight,
      channels: 3,
      background: "#ffffff",
    },
  }).composite(strips).jpeg({ quality: 88, mozjpeg: true }).toFile(outputPath);
  await page.evaluate(() => window.scrollTo(0, 0));
}

try {
  await mkdir(screenshotDirectory, { recursive: true });

  // WebKit desktop coverage represents Safari on macOS; captures below use iPhone 17.
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const route of selectedRoutes) {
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
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    await page.screenshot({
      path: path.join(screenshotDirectory, `desktop-${route.name}-screen.png`),
      fullPage: false,
      scale: "css",
      animations: "disabled",
    });
    await page.close();
  }
  await desktopContext.close();

  const context = await browser.newContext(iphone17);
  for (const route of selectedRoutes) {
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
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Chat with Costa Rica Breeze on WhatsApp" }),
    ).toBeVisible();
    await expect(page.locator("footer")).toContainText("Costa Rica Breeze Leisure Hub");
    await expect(page.locator("footer")).toContainText("Krapay Tech");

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

    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const screenPath = path.join(screenshotDirectory, `iphone17-${route.name}-screen.png`);
    const fullPath = path.join(screenshotDirectory, `iphone17-${route.name}-full-page.jpg`);
    await page.screenshot({ path: screenPath, fullPage: false, scale: "device", animations: "disabled" });
    await captureFullPage(page, fullPath);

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
    pages: selectedRoutes.map(({ path: routePath, name }) => ({
      path: routePath,
      screenshots: [`desktop-${name}-screen.png`, `iphone17-${name}-screen.png`, `iphone17-${name}-full-page.jpg`],
    })),
    screenshotCount: results.length,
    screenshots: results,
  };
  await writeFile(path.join(screenshotDirectory, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Saved ${results.length} iPhone 17 screenshots to ${screenshotDirectory}`);
  console.log(`All ${selectedRoutes.length} selected public pages passed iPhone 17 and desktop WebKit navigation, image, and layout checks.`);
} finally {
  await browser.close();
}
