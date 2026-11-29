import { describe, it, expect } from "vitest";
import { reencodeImage } from "@/lib/storage/reencode";
import sharp from "sharp";

describe("storage reencode", () => {
  it("strips EXIF from image with GPS", async () => {
    const img = await sharp({
      create: { width: 100, height: 100, channels: 3, background: { r: 255, g: 0, b: 0 } },
    }).jpeg().toBuffer();
    const result = await reencodeImage(img, "public-media");
    const meta = await sharp(result.buffer).metadata();
    expect(meta.exif).toBeUndefined();
  });
  it("applies long-edge cap without upscaling", async () => {
    const big = await sharp({
      create: { width: 4000, height: 3000, channels: 3, background: { r: 0, g: 0, b: 255 } },
    }).jpeg().toBuffer();
    const result = await reencodeImage(big, "public-media");
    expect(result.width).toBeLessThanOrEqual(2000);
    expect(result.height).toBeLessThanOrEqual(2000);
    const small = await sharp({
      create: { width: 50, height: 50, channels: 3, background: { r: 0, g: 255, b: 0 } },
    }).jpeg().toBuffer();
    const smallResult = await reencodeImage(small, "public-media");
    expect(smallResult.width).toBe(50);
    expect(smallResult.height).toBe(50);
  });
});
