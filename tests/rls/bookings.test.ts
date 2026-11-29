import { describe, it, expect, beforeAll } from "vitest";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

async function signIn(email: string) {
  await new Promise(r => setTimeout(r, 2000));
  const c = createClient(url, anonKey);
  const { data, error } = await c.auth.signInWithPassword({
    email,
    password: process.env.TEST_USER_PASSWORD!,
  });
  if (error || !data.session) throw new Error(`signIn failed for ${email}: ${error?.message}`);
  return c;
}

async function getDepartmentId(slug: string): Promise<string> {
  const admin = createClient(url, serviceKey);
  const { data, error } = await admin.from("departments").select("id").eq("slug", slug).single();
  if (error || !data) throw new Error(`department not found: ${slug}`);
  return data.id;
}

describe("bookings RLS", () => {
  let staffClient: ReturnType<typeof createClient>;
  let barClient: ReturnType<typeof createClient>;
  let superClient: ReturnType<typeof createClient>;
  let restaurantDeptId: string;
  let barDeptId: string;

  beforeAll(async () => {
    staffClient = await signIn("test-staff-restaurant@costa-rica-breeze.test");
    barClient = await signIn("test-staff-bar@costa-rica-breeze.test");
    superClient = await signIn("test-super@costa-rica-breeze.test");
    [restaurantDeptId, barDeptId] = await Promise.all([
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
    const admin = createClient(url, serviceKey);
    const { data: bookings } = await staffClient.from("bookings").select("id, status").eq("department_id", restaurantDeptId).limit(1);
    if (!bookings || bookings.length === 0) {
      const { data: inserted } = await admin.from("bookings").insert({
        department_id: restaurantDeptId,
        booking_type: "restaurant",
        customer_name: "RLS Test Booking",
        phone: "+256700000001",
        requested_date: "2026-12-15",
        status: "Pending",
      }).select("id, status").single();
      expect(inserted).not.toBeNull();
      const { data: updated, error } = await staffClient.from("bookings").update({ status: "Contacted" }).eq("id", inserted!.id).select();
      expect(error).toBeNull();
      expect((updated ?? []).length).toBe(1);
      await admin.from("bookings").delete().eq("id", inserted!.id);
      return;
    }
    const target = bookings[0];
    const { data: updated, error } = await staffClient.from("bookings").update({ status: "Contacted" }).eq("id", target.id).select();
    expect(error).toBeNull();
    expect((updated ?? []).length).toBe(1);
  }, 30000);

  it("test-staff-restaurant UPDATE on Bar-department booking affects 0 rows", async () => {
    const { data, error } = await staffClient.from("bookings").update({ status: "Contacted" }).eq("department_id", barDeptId).select();
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-super can UPDATE any booking status", async () => {
    const admin = createClient(url, serviceKey);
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
    const c = createClient(url, anonKey);
    const { data } = await c.from("bookings").select("*");
    expect((data ?? []).length).toBe(0);
  }, 15000);
});



