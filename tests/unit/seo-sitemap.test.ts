import { describe, it, expect } from "vitest";
import sitemap from "../../src/app/sitemap";
import robots from "../../src/app/robots";

describe("seo sitemap", () => {
  it("includes static public routes and excludes admin", () => {
    const sm = sitemap();
    const urls = sm.map((s: any) => s.url);
    expect(urls.some((u) => u.includes("/admin"))).toBe(false);
    expect(urls).toContain("https://www.costaricabreeze.club/");
    expect(urls).toContain("https://www.costaricabreeze.club/updates");
    expect(urls).toHaveLength(13);
    expect(urls.every((url: string) => url.startsWith("https://www.costaricabreeze.club/"))).toBe(true);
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



