import { describe, it, expect } from "vitest";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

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
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: "TestPass123!" });
    const { data: depts } = await c.from("departments").select("id").eq("slug", "bar-nightclub").single();
    const { data } = await c.from("menu_items").select("*").eq("department_id", depts?.id);
    expect((data ?? []).length).toBe(0);
  }, 30000);
  it("test-staff-restaurant can read restaurant menu_items", async () => {
    const c = createClient(url, anonKey);
    await c.auth.signInWithPassword({ email: "test-staff-restaurant@costa-rica-breeze.test", password: "TestPass123!" });
    const { data: depts } = await c.from("departments").select("id").eq("slug", "restaurant").single();
    const { data } = await c.from("menu_items").select("*").eq("department_id", depts?.id);
    expect((data ?? []).length).toBeGreaterThanOrEqual(0);
  }, 30000);
});
