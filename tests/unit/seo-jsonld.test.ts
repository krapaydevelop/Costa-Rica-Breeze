import { describe, it, expect } from "vitest";
import { buildRestaurantJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

describe("seo jsonld", () => {
  it("emits openingHoursSpecification from 24/7 input", () => {
    const r = buildRestaurantJsonLd({
      name: "Test", url: "https://example.com", description: "desc",
      openingHoursSpecification: [{ dayOfWeek: ["Monday"], opens: "00:00", closes: "23:59" }],
    });
    expect(r.openingHoursSpecification).toEqual([{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday"], opens: "00:00", closes: "23:59" }]);
  });
  it("emits sameAs array", () => {
    const r = buildRestaurantJsonLd({ name: "Test", url: "https://example.com", description: "desc", sameAs: ["https://tiktok.com/@x"] });
    expect(r.sameAs).toEqual(["https://tiktok.com/@x"]);
  });
  it("omits openingHoursSpecification when undefined", () => {
    const r = buildRestaurantJsonLd({ name: "Test", url: "https://example.com", description: "desc" });
    expect(r).not.toHaveProperty("openingHoursSpecification");
  });
  it("omits sameAs when undefined", () => {
    const r = buildRestaurantJsonLd({ name: "Test", url: "https://example.com", description: "desc" });
    expect(r).not.toHaveProperty("sameAs");
  });
  it("rejects review at compile time", () => {
    // @ts-expect-error
    buildRestaurantJsonLd({ name: "Test", url: "https://example.com", description: "desc", review: "bad" });
    expect(true).toBe(true);
  });
  it("BreadcrumbList emits itemListElement with position starting at 1", () => {
    const r = buildBreadcrumbJsonLd({ items: [{ name: "Home", url: "https://example.com" }] });
    expect((r.itemListElement as any[])[0].position).toBe(1);
  });
});
