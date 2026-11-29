import { describe, it, expect } from "vitest";
import { validateImage, InvalidImageSignature, ImageTooLarge } from "@/lib/storage/validate";

describe("storage validate", () => {
  it("accepts JPEG signature", () => {
    const buf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
    const r = validateImage(buf, "image/jpeg");
    expect(r.ok).toBe(true);
  });
  it("accepts PNG signature", () => {
    const buf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const r = validateImage(buf, "image/png");
    expect(r.ok).toBe(true);
  });
  it("accepts WebP signature", () => {
    const buf = Buffer.from([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50]);
    const r = validateImage(buf, "image/webp");
    expect(r.ok).toBe(true);
  });
  it("rejects renamed non-image (PE header)", () => {
    const buf = Buffer.from([0x4d, 0x5a, 0x90, 0x00]);
    const r = validateImage(buf, "image/jpeg");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBeInstanceOf(InvalidImageSignature);
  });
  it("rejects oversize before decode", () => {
    const buf = Buffer.alloc(10 * 1024 * 1024 + 1);
    buf[0] = 0xff; buf[1] = 0xd8; buf[2] = 0xff;
    const r = validateImage(buf, "image/jpeg");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toBeInstanceOf(ImageTooLarge);
  });
});
