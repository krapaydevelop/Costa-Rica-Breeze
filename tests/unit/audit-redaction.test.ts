import { describe, it, expect } from "vitest";
import { redactForAudit } from "@/lib/audit";

describe("audit redaction", () => {
  it("redacts phone, email, customer_message, internal_notes", () => {
    const input = {
      phone: "+256700123456",
      email: "customer@example.com",
      customer_message: "I need a table for 4",
      internal_notes: "Called customer, confirmed",
      status: "Confirmed",
      price: 50000,
    };
    const result = redactForAudit(input);
    expect(result).not.toBeNull();
    expect(result!.phone).toBe("***3456");
    expect(result!.email).toBe("***@example.com");
    expect(result!.customer_message).toBeUndefined();
    expect(result!.internal_notes).toBeUndefined();
    expect(result!.status).toBe("Confirmed");
    expect(result!.price).toBe(50000);
  });

  it("returns null for null input", () => {
    expect(redactForAudit(null)).toBeNull();
  });

  it("passes through non-sensitive fields unchanged", () => {
    const input = { status: "Pending", department_id: "abc-123" };
    const result = redactForAudit(input);
    expect(result).toEqual(input);
  });
});
