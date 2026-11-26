import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: vi.fn(() => {
    throw new Error("must not be called when Supabase is not configured");
  }),
}));

import { getMenuItems, getMenuCategories } from "@/lib/content/menu";
import { getServices, getServicePackages } from "@/lib/content/services";
import { getUpcomingEvents, getPastEvents, getEventBySlug } from "@/lib/content/events";
import { getGalleryImages } from "@/lib/content/gallery";
import { getActivePromotions } from "@/lib/content/promotions";
import { getFaqs } from "@/lib/content/faqs";

describe("content readers (no Supabase)", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
  });

  it("getMenuCategories returns []", async () => {
    expect(await getMenuCategories("restaurant")).toEqual([]);
  });
  it("getMenuItems returns []", async () => {
    expect(await getMenuItems("restaurant")).toEqual([]);
  });
  it("getServices returns []", async () => {
    expect(await getServices("restaurant")).toEqual([]);
  });
  it("getServicePackages returns []", async () => {
    expect(await getServicePackages("restaurant")).toEqual([]);
  });
  it("getUpcomingEvents returns []", async () => {
    expect(await getUpcomingEvents()).toEqual([]);
  });
  it("getPastEvents returns []", async () => {
    expect(await getPastEvents()).toEqual([]);
  });
  it("getEventBySlug returns null", async () => {
    expect(await getEventBySlug("x")).toBeNull();
  });
  it("getGalleryImages returns []", async () => {
    expect(await getGalleryImages()).toEqual([]);
  });
  it("getActivePromotions returns []", async () => {
    expect(await getActivePromotions()).toEqual([]);
  });
  it("getFaqs returns []", async () => {
    expect(await getFaqs()).toEqual([]);
  });
});
