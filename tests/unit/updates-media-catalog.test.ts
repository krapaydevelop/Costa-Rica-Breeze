import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { UPDATE_MEDIA } from "../../src/lib/updates/media-catalog";
import { filterPublicUpdates } from "../../src/lib/updates/queries";

describe("Updates media catalog", () => {
  it("covers every designed poster with a caption, accessible alt text and a resolving local path", () => {
    expect(UPDATE_MEDIA).toHaveLength(5);
    for (const item of UPDATE_MEDIA) {
      expect(item.caption.length).toBeGreaterThan(40);
      expect(item.alt.length).toBeGreaterThan(10);
      expect(item.src).toMatch(/^\/images\//);
      expect(existsSync(resolve(process.cwd(), "public", item.src.slice(1))), item.src).toBe(true);
    }
  });

  it("hides future-scheduled and expired updates from the public feed", () => {
    const now = Date.parse("2026-12-25T00:00:00.000Z");
    const base = { id: "1", slug: "notice", title: "Notice", excerpt: null, body: "A sufficiently long notice body.", cover_image: null, category: "announcement", pinned: false, updated_at: "2026-12-25T00:00:00.000Z", created_at: "2026-12-25T00:00:00.000Z", status: "published" };
    const visible = { ...base, published_at: "2026-12-24T00:00:00.000Z", expires_at: null };
    const scheduled = { ...base, id: "2", published_at: "2026-12-26T00:00:00.000Z", expires_at: null };
    const expired = { ...base, id: "3", published_at: "2026-12-24T00:00:00.000Z", expires_at: "2026-12-24T23:00:00.000Z" };
    expect(filterPublicUpdates([visible, scheduled, expired], now).map((item) => item.id)).toEqual(["1"]);
  });
});
