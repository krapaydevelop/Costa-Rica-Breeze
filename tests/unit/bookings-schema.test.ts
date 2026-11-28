import { describe, it, expect } from "vitest";
import { statusChangeSchema, noteSchema, assignSchema } from "@/app/admin/(authenticated)/bookings/schema";

describe("bookings schema", () => {
  it("statusChangeSchema accepts valid input", () => {
    const r = statusChangeSchema.safeParse({ id: "123e4567-e89b-12d3-a456-426614174000", status: "Contacted", reason: null });
    expect(r.success).toBe(true);
  });
  it("statusChangeSchema rejects invalid status", () => {
    const r = statusChangeSchema.safeParse({ id: "123e4567-e89b-12d3-a456-426614174000", status: "Invalid", reason: null });
    expect(r.success).toBe(false);
  });
  it("noteSchema rejects empty note", () => {
    const r = noteSchema.safeParse({ id: "123e4567-e89b-12d3-a456-426614174000", note: "" });
    expect(r.success).toBe(false);
  });
  it("noteSchema accepts valid note", () => {
    const r = noteSchema.safeParse({ id: "123e4567-e89b-12d3-a456-426614174000", note: "hello" });
    expect(r.success).toBe(true);
  });
  it("assignSchema accepts null assigned_to", () => {
    const r = assignSchema.safeParse({ id: "123e4567-e89b-12d3-a456-426614174000", assigned_to: null });
    expect(r.success).toBe(true);
  });
  it("assignSchema rejects invalid uuid", () => {
    const r = assignSchema.safeParse({ id: "not-a-uuid", assigned_to: null });
    expect(r.success).toBe(false);
  });
});
