import { test, expect } from "@playwright/test";
import { runAxe } from "./utils/axe";

const routes = [
  "/", "/restaurant", "/bar-nightclub", "/sauna-steam", "/salon-barbershop",
  "/car-wash", "/events", "/gallery", "/about", "/contact", "/privacy", "/terms",
];

for (const route of routes) {
  test(`a11y ${route}`, async ({ page }) => {
    await page.goto(route);
    await runAxe(page);
  });
}
