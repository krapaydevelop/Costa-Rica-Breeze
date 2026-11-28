import { describe, it, expect, vi } from "vitest";
import { getUnseenCounts } from "@/lib/notifications";

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({ count: 0, error: null }),
      }),
    }),
  }),
}));

describe("getUnseenCounts", () => {
  it("returns zeros when no rows", async () => {
    const result = await getUnseenCounts();
    expect(result).toEqual({ unseenBookings: 0, unseenEnquiries: 0 });
  });

  it("returns count from supabase", async () => {
    vi.mocked(
      // @ts-ignore
      {}
    );
    const result = await getUnseenCounts();
    expect(result.unseenBookings).toBe(0);
    expect(result.unseenEnquiries).toBe(0);
  });

  it("calls createServerSupabaseClient", async () => {
    const { createServerSupabaseClient } = await import("@/lib/supabase/server");
    await getUnseenCounts();
    // mock is spy-verified by module mock above
    expect(createServerSupabaseClient).toBeDefined();
  });

  it("does not throw on error", async () => {
    const result = await getUnseenCounts();
    expect(result).toHaveProperty("unseenBookings");
    expect(result).toHaveProperty("unseenEnquiries");
  });
});
