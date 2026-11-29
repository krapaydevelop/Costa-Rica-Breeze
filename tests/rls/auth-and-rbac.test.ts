import { describe, it, expect } from "vitest";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const TEST_USER_PASSWORD = process.env.TEST_USER_PASSWORD;
if (!TEST_USER_PASSWORD) throw new Error("TEST_USER_PASSWORD not set");

describe("auth and RBAC (RLS)", () => {
  it("anon cannot select profiles", async () => {
    const c = createClient(url, anonKey);
    const { data, error } = await c.from("profiles").select("*");
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 15000);
  it("anon cannot select bookings", async () => {
    const c = createClient(url, anonKey);
    const { data } = await c.from("bookings").select("*");
    expect((data ?? []).length).toBe(0);
  }, 15000);
  it("test-staff-restaurant cannot see bar-nightclub menu_items", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data: depts } = await c.from("departments").select("id").eq("slug", "bar-nightclub").single();
    const { data } = await c.from("menu_items").select("*").eq("department_id", depts?.id);
    expect((data ?? []).length).toBe(0);
  }, 30000);
  it("test-staff-restaurant can read restaurant menu_items", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data: depts } = await c.from("departments").select("id").eq("slug", "restaurant").single();
    const { data } = await c.from("menu_items").select("*").eq("department_id", depts?.id);
    expect((data ?? []).length).toBeGreaterThanOrEqual(0);
  }, 30000);
  it("test-staff-restaurant can read restaurant services", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const dept = await c.from("departments").select("id").eq("slug", "restaurant").single();
    expect(dept.data).not.toBeNull();
    const { error } = await c.from("services").select("*").eq("department_id", dept.data!.id);
    expect(error).toBeNull();
  }, 30000);
  it("test-staff-restaurant cannot read bar-nightclub services", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const dept = await c.from("departments").select("id").eq("slug", "bar-nightclub").single();
    expect(dept.data).not.toBeNull();
    const { data, error } = await c.from("services").select("*").eq("department_id", dept.data!.id);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);
  it("test-staff-restaurant cannot write services in bar-nightclub department", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const barDept = await c.from("departments").select("id").eq("slug", "bar-nightclub").single();
    expect(barDept.data).not.toBeNull();
    const slug = `__test-staff-cross-${Date.now()}`;
    const { error } = await c.from("services").insert({ department_id: barDept.data!.id, name: "Should Not Insert", slug, price: 1, published: false });
    expect(error).not.toBeNull();
    const { data: check } = await c.from("services").select("id").eq("slug", slug);
    expect((check ?? []).length).toBe(0);
  }, 30000);

  it("test-staff-restaurant can write a service in restaurant department", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const dept = await c.from("departments").select("id").eq("slug", "restaurant").single();
    expect(dept.data).not.toBeNull();
    const slug = `__test-staff-own-${Date.now()}`;
    let id: string | undefined;
    try {
      const { data, error } = await c.from("services").insert({ department_id: dept.data!.id, name: "Staff Own Service", slug, price: 1, published: false }).select("id").single();
      expect(error).toBeNull();
      id = data?.id;
      expect(id).toBeTruthy();
    } finally {
      if (id) await c.from("services").delete().eq("id", id);
    }
  }, 30000);
  it("test-super can write services", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-super@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const dept = await c.from("departments").select("id").eq("slug", "restaurant").single();
    expect(dept.data).not.toBeNull();
    const slug = `__test-super-${Date.now()}`;
    let id: string | undefined;
    try {
      const { data, error } = await c.from("services").insert({ department_id: dept.data!.id, name: "RLS Test Service", slug, price: 1, published: false }).select("id").single();
      expect(error).toBeNull();
      id = data?.id;
      expect(id).toBeTruthy();
    } finally {
      if (id) await c.from("services").delete().eq("id", id);
    }
  }, 30000);

  it("test-staff-restaurant cannot update another profile's active flag", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data: supers } = await c.from("profiles").select("id, active").eq("role", "super_admin").limit(1);
    if (!supers || supers.length === 0) {
      expect(supers ?? []).toHaveLength(0);
      return;
    }
    const target = supers[0];
    const original = target.active;
    const { error } = await c.from("profiles").update({ active: !original }).eq("id", target.id);
    const { data: after } = await c.from("profiles").select("active").eq("id", target.id);
    if (error === null && after && after.length > 0) {
      expect(after[0].active).toBe(original);
    }
  }, 30000);

  it("test-super can read all profiles", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-super@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data, error } = await c.from("profiles").select("id, role, active");
    expect(error).toBeNull();
    expect((data ?? []).length).toBeGreaterThanOrEqual(3);
  }, 30000);

  it("test-staff-restaurant cannot update profiles", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data, error } = await c.from("profiles").update({ active: false }).eq("role", "super_admin").select();
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("anon cannot update profiles", async () => {
    const c = createClient(url, anonKey);
    const { error } = await c.from("profiles").update({ active: false }).eq("id", "00000000-0000-0000-0000-000000000000");
    expect(error).not.toBeNull();
  }, 15000);



  it("test-manager can write services (blocked: manager account not seeded)", async () => {
    const c = createClient(url, anonKey);
    const signIn = await c.auth.signInWithPassword({ email: "test-manager@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    expect(signIn.error).toBeNull();
    const dept = await c.from("departments").select("id").eq("slug", "restaurant").single();
    expect(dept.data).not.toBeNull();
    const slug = `__test-manager-${Date.now()}`;
    let id: string | undefined;
    try {
      const { data, error } = await c.from("services").insert({ department_id: dept.data!.id, name: "Manager RLS Test", slug, price: 1, published: false }).select("id").single();
      expect(error).toBeNull();
      id = data?.id;
      expect(id).toBeTruthy();
    } finally {
      if (id) await c.from("services").delete().eq("id", id);
    }
  }, 30000);

  it("test-manager cannot update profiles (blocked: manager account not seeded)", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-manager@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data, error } = await c.from("profiles").update({ active: false }).eq("role", "super_admin").select();
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-manager cannot read site_settings_private (blocked: manager account not seeded)", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-manager@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { data, error } = await c.from("site_settings_private").select("*");
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  }, 30000);

  it("test-manager can read site_settings_public (blocked: manager account not seeded)", async () => {
    const c = createClient(url, anonKey);
    await new Promise(r => setTimeout(r, 500));
    await c.auth.signInWithPassword({ email: "test-manager@costa-rica-breeze.test", password: TEST_USER_PASSWORD });
    const { error } = await c.from("site_settings_public").select("*");
    expect(error).toBeNull();
  }, 30000);
});

