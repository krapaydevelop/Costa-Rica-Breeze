import { describe, it, expect } from "vitest";
import { schema } from "@/app/admin/(authenticated)/settings/schema";

const valid = { display_name: "Costa Rica Breeze" };

describe("settings schema", () => {
  it("accepts a valid payload", () => expect(schema.safeParse(valid).success).toBe(true));
  it("accepts empty payload (all optional)", () => {
    const r = schema.safeParse({});
    expect(r.success).toBe(true);
  });
  it("accepts a payload with all fields", () => {
    const r = schema.safeParse({ ...valid, phone: "123", address: "Main St", hero_heading: "Welcome" });
    expect(r.success).toBe(true);
  });
  it("rejects non-string phone", () => {
    const r = schema.safeParse({ ...valid, phone: 123 });
    expect(r.success).toBe(false);
  });
});
