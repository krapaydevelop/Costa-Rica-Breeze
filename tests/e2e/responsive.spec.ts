import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/restaurant",
  "/bar-nightclub",
  "/sauna-steam",
  "/salon-barbershop",
  "/car-wash",
  "/events",
  "/updates",
];

const viewportWidths = [320, 360, 375, 390, 430, 768, 1024, 1440];

for (const route of routes) {
  test(`no horizontal overflow at requested widths: ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();

    const markupAudit = await page.evaluate(() => {
      const controls = Array.from(
        document.querySelectorAll<HTMLElement>("a, button, input, select, textarea, [role='button']"),
      );
      const unnamedControls = controls.filter((control) => {
        const label = control.getAttribute("aria-label") ?? control.textContent ?? "";
        return label.trim().length === 0;
      });
      const focusableInAriaHidden = Array.from(
        document.querySelectorAll<HTMLElement>("[aria-hidden='true']"),
      ).filter((element) =>
        element.matches("a, button, input, select, textarea, [tabindex]:not([tabindex='-1'])")
        || element.querySelector(
          "a, button, input, select, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      );

      return {
        imagesWithoutAlt: document.querySelectorAll("img:not([alt])").length,
        unnamedControls: unnamedControls.length,
        divButtons: document.querySelectorAll("div[role='button']").length,
        focusableInAriaHidden: focusableInAriaHidden.length,
        headerCount: document.querySelectorAll("header").length,
        footerPresent: Boolean(document.querySelector("footer")),
        whatsappPresent: Boolean(
          document.querySelector("a[aria-label='Chat with Costa Rica Breeze on WhatsApp'][href^='https://wa.me/']"),
        ),
      };
    });

    expect(markupAudit).toEqual({
      imagesWithoutAlt: 0,
      unnamedControls: 0,
      divButtons: 0,
      focusableInAriaHidden: 0,
      headerCount: 1,
      footerPresent: true,
      whatsappPresent: route === "/sauna-steam" ? false : true,
    });

    if (route === "/sauna-steam") {
      await expect(page.getByRole("link", { name: "Enquire about this treatment" }).first()).toHaveAttribute("href", /^https:\/\/wa\.me\//);
    }

    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: 900 });
      const documentWidth = await page.evaluate(() => ({
        viewport: window.innerWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(
        documentWidth.content,
        `${route} overflows at ${width}px: ${JSON.stringify(documentWidth)}`,
      ).toBeLessThanOrEqual(documentWidth.viewport);
    }
  });
}
