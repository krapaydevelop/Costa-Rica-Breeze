import { describe, it, expect, beforeAll } from "vitest";
import { signInAs, createAdminClient, getDepartmentId } from "./helpers";

describe("bookings RLS", () => {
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

  it("test-staff-restaurant can read own-department booking", async () => {
    const { data, error } = await staffClient.from("bookings").select("*").eq("department_id", restaurantDeptId);
    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
  }, 30000);

  it("test-staff-bar cannot read restaurant-department booking", async () => {
    const { data, error } = await barClient.from("bookings").select("*").eq("department_id", restaurantDeptId);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-staff-restaurant can UPDATE own-department booking status", async () => {
    const admin = createAdminClient();
    const { data: inserted, error: insertError } = await admin.from("bookings").insert({
      department_id: restaurantDeptId,
      booking_type: "restaurant",
      customer_name: "RLS Test Booking",
      phone: "+256700000001",
      requested_date: "2026-12-15",
      status: "Pending",
    }).select("id, status").single();
    expect(insertError).toBeNull();
    expect(inserted).not.toBeNull();
    try {
      const { data: updated, error } = await staffClient.from("bookings").update({ status: "Contacted" }).eq("id", inserted!.id).select();
      expect(error).toBeNull();
      expect((updated ?? []).length).toBe(1);
      expect(updated![0].status).toBe("Contacted");
    } finally {
      await admin.from("bookings").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("test-staff-restaurant UPDATE on Bar-department booking affects 0 rows", async () => {
    const admin = createAdminClient();
    const { data: inserted, error: insertError } = await admin.from("bookings").insert({
      department_id: barDeptId,
      booking_type: "restaurant",
      customer_name: "RLS Cross Department Test",
      phone: "+256700000003",
      requested_date: "2026-12-15",
      status: "Pending",
    }).select("id").single();
    expect(insertError).toBeNull();
    expect(inserted).not.toBeNull();
    try {
      const { data, error } = await staffClient.from("bookings").update({ status: "Contacted" }).eq("id", inserted!.id).select();
      expect(error !== null || (data ?? []).length === 0).toBe(true);
    } finally {
      await admin.from("bookings").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("test-super can UPDATE any booking status", async () => {
    const admin = createAdminClient();
    const { data: inserted } = await admin.from("bookings").insert({
      department_id: restaurantDeptId,
      booking_type: "restaurant",
      customer_name: "Super RLS Test",
      phone: "+256700000002",
      requested_date: "2026-12-15",
      status: "Pending",
    }).select("id").single();
    expect(inserted).not.toBeNull();
    try {
      const { error } = await superClient.from("bookings").update({ status: "Confirmed" }).eq("id", inserted!.id);
      expect(error).toBeNull();
    } finally {
      await admin.from("bookings").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("anon cannot SELECT any booking", async () => {
    const { createClient } = await import("@supabase/supabase-js");
    const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { data } = await c.from("bookings").select("*");
    expect((data ?? []).length).toBe(0);
  }, 15000);
});
