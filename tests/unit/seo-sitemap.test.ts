import { describe, it, expect } from "vitest";
import sitemap from "../../src/app/sitemap";
import robots from "../../src/app/robots";

describe("seo sitemap", () => {
  it("includes static public routes and excludes admin", () => {
    const sm = sitemap();
    const urls = sm.map((s: any) => s.url);
    expect(urls.some((u) => u.includes("/admin"))).toBe(false);
    expect(urls).toContain("https://costa-rica-breeze.vercel.app");
    expect(urls).toHaveLength(9);
  });
  it("robots disallows admin and api", () => {
    const orig = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://costaricabreeze.com";
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect((rules as { disallow?: string[] }).disallow).toContain("/admin");
    process.env.NEXT_PUBLIC_SITE_URL = orig;
  });
});



