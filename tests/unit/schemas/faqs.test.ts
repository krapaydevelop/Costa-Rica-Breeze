import { describe, it, expect } from "vitest";
import { schema } from "@/app/admin/(authenticated)/faqs/schema";

const valid = { question: "What are your hours?", answer: "We are open daily from 10am to 10pm.", published: false };

describe("faqs schema", () => {
  it("accepts a valid payload", () => expect(schema.safeParse(valid).success).toBe(true));
  it("rejects a missing question", () => {
    const r = schema.safeParse({ ...valid, question: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.some((i) => i.path.includes("question"))).toBe(true);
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
