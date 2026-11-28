import { describe, it, expect } from "vitest";
import { schema } from "@/app/admin/(authenticated)/services/schema";

const valid = {
  department_id: "550e8400-e29b-41d4-a716-446655440000",
  name: "Signature Massage",
  slug: "signature-massage",
  description: "60-minute full-body massage",
  price: 120000,
  currency: "UGX",
  duration_minutes: 60,
  display_order: 1,
  availability: false,
  published: false,
};

describe("services schema", () => {
  it("accepts a valid payload", () => {
    expect(schema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing name", () => {
    const r = schema.safeParse({ ...valid, name: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.error.issues.some((i) => i.path.includes("name"))).toBe(true);
    }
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
