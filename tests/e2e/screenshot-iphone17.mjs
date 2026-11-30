import { devices, expect, webkit } from "@playwright/test";
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

const baseUrl = "https://costa-rica-breeze.vercel.app";
const screenshotDirectory = path.join(homedir(), "Downloads", "Costa Rica Breeze Screenshots");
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

try {
  await mkdir(screenshotDirectory, { recursive: true });
  const context = await browser.newContext(iphone17);
  const page = await context.newPage();
  const captured = [];

  for (const route of routes) {
    const response = await page.goto(`${baseUrl}${route.path}`, {
      waitUntil: "networkidle",
      timeout: 90_000,
    });

    if (!response || response.status() >= 400) {
      throw new Error(`${route.path} returned ${response?.status() ?? "no response"}`);
    }

    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("header")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Chat with Costa Rica Breeze on WhatsApp" }),
    ).toBeVisible();

    if (route.path === "/" || route.path === "/events") {
      await page.waitForTimeout(2_000);
    }

    const name = `iphone17-${route.name}.png`;
    const outputPath = path.join(screenshotDirectory, name);
    await page.screenshot({
      path: outputPath,
      fullPage: false,
      scale: "device",
      animations: "disabled",
      timeout: 90_000,
    });
    captured.push(name);
  }

  await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 90_000 });
  await page.getByRole("button", { name: "Open menu" }).click();
  const navigation = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(navigation).toBeVisible();

  for (const label of [
    "Home",
    "Restaurant",
    "Bar & Nightclub",
    "Sauna & Steam",
    "Salon & Barbershop",
    "Car Wash",
    "Events",
    "Gallery",
    "About",
    "Contact",
  ]) {
    await expect(navigation.getByRole("link", { name: label, exact: true })).toBeVisible();
  }

  const navigationName = "iphone17-navigation-open.png";
  await page.screenshot({
    path: path.join(screenshotDirectory, navigationName),
    fullPage: false,
    scale: "device",
    animations: "disabled",
    timeout: 90_000,
  });
  captured.push(navigationName);

  const pngFiles = (await readdir(screenshotDirectory)).filter((file) => file.endsWith(".png"));
  if (pngFiles.length !== captured.length || captured.length !== routes.length + 1) {
    throw new Error(`Expected ${routes.length + 1} PNGs, found ${pngFiles.length}.`);
  }

  const { viewport, deviceScaleFactor } = iphone17;
  for (const name of captured) {
    const filePath = path.join(screenshotDirectory, name);
    const [fileStat, buffer] = await Promise.all([stat(filePath), readFile(filePath)]);
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);

    if (
      width !== viewport.width * deviceScaleFactor
      || height !== viewport.height * deviceScaleFactor
    ) {
      throw new Error(`${name} has unexpected dimensions ${width}x${height}.`);
    }

    console.log(`${name}: ${fileStat.size.toLocaleString()} bytes (${width}x${height})`);
  }

  console.log(`Saved ${captured.length} iPhone 17 screenshots to ${screenshotDirectory}`);
} finally {
  await browser.close();
}
