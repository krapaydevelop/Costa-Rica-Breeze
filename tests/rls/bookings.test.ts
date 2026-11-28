import { describe, it, expect } from "vitest";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

async function getDepartmentId(slug: string): Promise<string> {
  const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data, error } = await admin.from("departments").select("id").eq("slug", slug).single();
  if (error || !data) throw new Error(`department not found: ${slug}`);
  return data.id;
}

describe("bookings RLS", () => {
  it("test-staff-restaurant can read own-department booking", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: process.env.TEST_USER_PASSWORD! });
    const deptId = await getDepartmentId("restaurant");
    const { data, error } = await c.from("bookings").select("*").eq("department_id", deptId);
    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
  }, 30000);

  it("test-staff-bar cannot read restaurant-department booking", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-staff-bar@costa-rica-breeze.test", password: process.env.TEST_USER_PASSWORD! });
    const deptId = await getDepartmentId("restaurant");
    const { data, error } = await c.from("bookings").select("*").eq("department_id", deptId);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-staff-restaurant can UPDATE own-department booking status", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: process.env.TEST_USER_PASSWORD! });
    const deptId = await getDepartmentId("restaurant");
    const { data: bookings } = await c.from("bookings").select("id, status").eq("department_id", deptId).limit(1);
    if (!bookings || bookings.length === 0) {
      // No seed data — insert one via service role for the test
      const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
      const { data: inserted } = await admin.from("bookings").insert({
        department_id: deptId,
        booking_type: "restaurant",
        customer_name: "RLS Test Booking",
        phone: "+256700000001",
        requested_date: "2026-12-15",
        status: "Pending",
      }).select("id, status").single();
      expect(inserted).not.toBeNull();
      const { data: updated, error } = await c.from("bookings").update({ status: "Contacted" }).eq("id", inserted!.id).select();
      expect(error).toBeNull();
      expect((updated ?? []).length).toBe(1);
      // cleanup
      await admin.from("bookings").delete().eq("id", inserted!.id);
      return;
    }
    const target = bookings[0];
    const { data: updated, error } = await c.from("bookings").update({ status: "Contacted" }).eq("id", target.id).select();
    expect(error).toBeNull();
    expect((updated ?? []).length).toBe(1);
  }, 30000);

  it("test-staff-restaurant UPDATE on Bar-department booking affects 0 rows", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: process.env.TEST_USER_PASSWORD! });
    const barDeptId = await getDepartmentId("bar-nightclub");
    const { data, error } = await c.from("bookings").update({ status: "Contacted" }).eq("department_id", barDeptId).select();
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-super can UPDATE any booking status", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-super@costa-rica-breeze.test", password: process.env.TEST_USER_PASSWORD! });
    const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const deptId = await getDepartmentId("restaurant");
    const { data: inserted } = await admin.from("bookings").insert({
      department_id: deptId,
      booking_type: "restaurant",
      customer_name: "Super RLS Test",
      phone: "+256700000002",
      requested_date: "2026-12-15",
      status: "Pending",
    }).select("id").single();
    expect(inserted).not.toBeNull();
    try {
      const { error } = await c.from("bookings").update({ status: "Confirmed" }).eq("id", inserted!.id);
      expect(error).toBeNull();
    } finally {
      await admin.from("bookings").delete().eq("id", inserted!.id);
    }
  }, 30000);

  it("anon cannot SELECT any booking", async () => {
    const c = createClient(url, anonKey);
    const { data } = await c.from("bookings").select("*");
    expect((data ?? []).length).toBe(0);
  }, 15000);
});
