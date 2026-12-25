import { describe, it, expect, beforeAll } from "vitest";
import { signInAs, createAdminClient, getDepartmentId } from "./helpers";

describe("enquiries RLS", () => {
  let staffClient: Awaited<ReturnType<typeof signInAs>>;
  let barClient: Awaited<ReturnType<typeof signInAs>>;
  let superClient: Awaited<ReturnType<typeof signInAs>>;
  let restaurantDeptId: string;
  let barDeptId: string;

  beforeAll(async () => {
    [staffClient, barClient, superClient, restaurantDeptId, barDeptId] = await Promise.all([
      signInAs("test-staff-restaurant@costa-rica-breeze.test"),
      signInAs("test-staff-bar@costa-rica-breeze.test"),
      signInAs("test-super@costa-rica-breeze.test"),
      getDepartmentId("restaurant"),
      getDepartmentId("bar-nightclub"),
    ]);
  }, 30000);

  it("test-staff-restaurant can read own-department enquiry", async () => {
    const { data, error } = await staffClient.from("enquiries").select("*").eq("department_id", restaurantDeptId);
    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
  }, 30000);

  it("test-staff-bar cannot read restaurant-department enquiry", async () => {
    const { data, error } = await barClient.from("enquiries").select("*").eq("department_id", restaurantDeptId);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-staff-restaurant can UPDATE own-department enquiry status", async () => {
    const admin = createAdminClient();
    const { data: inserted, error: insertError } = await admin.from("enquiries").insert({
      department_id: restaurantDeptId,
      customer_name: "RLS Test Enquiry",
      phone: "+256700000001",
      subject: "Test",
      message: "Test message",
      status: "New",
    }).select("id, status").single();
    expect(insertError).toBeNull();
    expect(inserted).not.toBeNull();
    try {
      const { data: updated, error } = await staffClient.from("enquiries").update({ status: "Open" }).eq("id", inserted!.id).select();
      expect(error).toBeNull();
      expect((updated ?? []).length).toBe(1);
      expect(updated![0].status).toBe("Open");
    } finally {
      await admin.from("enquiries").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("test-staff-restaurant UPDATE on Bar-department enquiry affects 0 rows", async () => {
    const admin = createAdminClient();
    const { data: inserted, error: insertError } = await admin.from("enquiries").insert({
      department_id: barDeptId,
      customer_name: "RLS Cross Department Test",
      phone: "+256700000003",
      subject: "Test",
      message: "Test message",
      status: "New",
    }).select("id").single();
    expect(insertError).toBeNull();
    expect(inserted).not.toBeNull();
    try {
      const { data, error } = await staffClient.from("enquiries").update({ status: "Open" }).eq("id", inserted!.id).select();
      expect(error !== null || (data ?? []).length === 0).toBe(true);
    } finally {
      await admin.from("enquiries").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("test-super can UPDATE any enquiry status", async () => {
    const admin = createAdminClient();
    const { data: inserted } = await admin.from("enquiries").insert({
      department_id: restaurantDeptId,
      customer_name: "Super RLS Test",
      phone: "+256700000002",
      subject: "Test",
      message: "Test message",
      status: "New",
    }).select("id").single();
    expect(inserted).not.toBeNull();
    try {
      const { error } = await superClient.from("enquiries").update({ status: "Contacted" }).eq("id", inserted!.id);
      expect(error).toBeNull();
    } finally {
      await admin.from("enquiries").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("anon cannot SELECT any enquiry", async () => {
    const { createClient } = await import("@supabase/supabase-js");
    const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { data } = await c.from("enquiries").select("*");
    expect((data ?? []).length).toBe(0);
  }, 15000);
});
