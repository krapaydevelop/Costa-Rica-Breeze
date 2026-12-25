import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UPDATE_DOWNLOADS, UPDATE_MEDIA, UPDATE_SLIDE_COUNT, UPDATE_SLIDE_DECKS } from "@/lib/updates/media-catalog";

const publicFile = (urlPath: string) => path.join(process.cwd(), "public", urlPath.replace(/^\/+/, ""));

describe("Updates media catalog", () => {
  it("contains the complete poster and slide inventory with readable captions", () => {
    expect(UPDATE_MEDIA).toHaveLength(54);
    expect(UPDATE_SLIDE_COUNT).toBe(23);
    for (const item of UPDATE_MEDIA) {
      expect(item.title.trim()).not.toBe("");
      expect(item.caption.trim()).not.toBe("");
      expect(item.alt.trim()).not.toBe("");
      expect(existsSync(publicFile(item.src)), "Missing poster asset: " + item.src).toBe(true);
    }
    for (const deck of UPDATE_SLIDE_DECKS) {
      expect(deck.slides.length).toBeGreaterThan(0);
      for (const slide of deck.slides) {
        expect(slide.title.trim()).not.toBe("");
        expect(slide.caption.trim()).not.toBe("");
        expect(slide.alt.trim()).not.toBe("");
        expect(existsSync(publicFile(slide.src)), "Missing slide asset: " + slide.src).toBe(true);
      }
    }
  });

  it("maps the print, editable and source deck files to existing downloads", () => {
    for (const item of UPDATE_DOWNLOADS) {
      expect(item.title.trim()).not.toBe("");
      expect(item.description.trim()).not.toBe("");
      expect(existsSync(publicFile(item.href)), "Missing download asset: " + item.href).toBe(true);
    }
  });

  it("does not index duplicate poster or slide paths", () => {
    const paths = [
      ...UPDATE_MEDIA.map((item) => item.src),
      ...UPDATE_SLIDE_DECKS.flatMap((deck) => deck.slides.map((slide) => slide.src)),
    ];
    expect(new Set(paths).size).toBe(paths.length);
  });
});
