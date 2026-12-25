import { describe, it, expect } from "vitest";
import { buildMetadata } from "@/lib/seo/metadata";

describe("seo metadata", () => {
  it("emits title, description, canonical from input", () => {
    const m = buildMetadata({ title: "T", description: "D", canonical: "https://example.com/x" });
    expect(m.title).toBe("T");
    expect(m.description).toBe("D");
    expect(m.alternates?.canonical).toBe("https://example.com/x");
  });
  it("uses site_settings for OG image when path non-empty", () => {
    const m = buildMetadata({ title: "T", description: "D", canonical: "https://example.com/x", image: "https://example.com/img.png" });
    expect(m.openGraph?.images).toEqual([{ url: "https://example.com/img.png" }]);
  });
  it("emits no OG images when no image", () => {
    const m = buildMetadata({ title: "T", description: "D", canonical: "https://example.com/x" });
    expect(m.openGraph?.images).toEqual([]);
  });
});
