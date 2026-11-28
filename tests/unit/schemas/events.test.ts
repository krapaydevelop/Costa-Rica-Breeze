import { describe, it, expect } from "vitest";
import { schema } from "@/app/admin/(authenticated)/events/schema";

const valid = { title: "Live Music Night", slug: "live-music-night", event_date: "2099-12-31", published: false };

describe("events schema", () => {
  it("accepts a valid payload", () => expect(schema.safeParse(valid).success).toBe(true));
  it("rejects a missing title", () => {
    const r = schema.safeParse({ ...valid, title: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.some((i) => i.path.includes("title"))).toBe(true);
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
