import { describe, it, expect } from "vitest";
import { schema } from "@/app/admin/(authenticated)/gallery/schema";

const valid = { image_url: "https://example.com/img.jpg", alt_text: "A scenic view", published: false };

describe("gallery schema", () => {
  it("accepts a valid payload", () => expect(schema.safeParse(valid).success).toBe(true));
  it("rejects a missing image_url", () => {
    const r = schema.safeParse({ ...valid, image_url: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.some((i) => i.path.includes("image_url"))).toBe(true);
  });
  it("coerces absent published to false", () => {
    const { published, ...rest } = valid;
    const r = schema.safeParse(rest);
    expect(r.success && r.data.published === false).toBe(true);
  });
  it("coerces published='on' to true", () => {
    const r = schema.safeParse({ ...valid, published: "on" });
    expect(r.success && r.data.published === true).toBe(true);
  });
});
