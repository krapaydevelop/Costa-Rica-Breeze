import { describe, it, expect } from "vitest";
import { buildPath, bucketFor } from "@/lib/storage/paths";

describe("storage paths", () => {
  it("produces UUID filename and month-partitioned path", () => {
    const p = buildPath("gallery", "webp");
    expect(p).toMatch(/^public-media\/gallery\/\d{4}-\d{2}\/[0-9a-f-]{36}\.webp$/);
  });
  it("two calls produce different paths", () => {
    const p1 = buildPath("gallery", "webp");
    const p2 = buildPath("gallery", "webp");
    expect(p1).not.toBe(p2);
  });
  it("routes private to private-media", () => {
    expect(bucketFor("private")).toBe("private-media");
  });
  it("routes gallery to public-media", () => {
    expect(bucketFor("gallery")).toBe("public-media");
  });
});
