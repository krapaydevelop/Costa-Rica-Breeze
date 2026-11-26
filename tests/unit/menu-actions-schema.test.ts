import { describe, it, expect } from "vitest";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  price: z.coerce.number().min(0),
  published: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
});

describe("menu actions schema", () => {
  it("accepts valid input", () => {
    expect(schema.parse({ name: "Burger", slug: "burger", price: "5000", published: "on" })).toBeTruthy();
  });
  it("rejects empty name", () => {
    expect(() => schema.parse({ name: "", slug: "x", price: "1" })).toThrow();
  });
  it("rejects negative price", () => {
    expect(() => schema.parse({ name: "x", slug: "x", price: "-1" })).toThrow();
  });
  it("published absent -> false", () => {
    expect(schema.parse({ name: "x", slug: "x", price: "1" }).published).toBe(false);
  });
  it("published on -> true", () => {
    expect(schema.parse({ name: "x", slug: "x", price: "1", published: "on" }).published).toBe(true);
  });
});
