import { describe, it, expect, vi, beforeEach } from "vitest";

const { mockSupabase } = vi.hoisted(() => {
  const mock = {
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data: null, error: { code: "PGRST116", message: "No rows" } }),
    update: vi.fn().mockReturnThis(),
  };
  return { mockSupabase: mock };
});

vi.mock("@/lib/auth/session", () => ({
  requireUser: vi.fn().mockResolvedValue({
    id: "test-staff-restaurant-id",
    email: "test-staff-restaurant@example.com",
    user_metadata: { full_name: "Restaurant Staff" },
  }),
  requireRole: vi.fn().mockImplementation((roles: string[]) => {
    if (!roles.includes("department_staff")) {
      throw new Error("Forbidden");
    }
  }),
}));

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: vi.fn().mockReturnValue(mockSupabase),
}));

vi.mock("@/lib/audit", () => ({
  writeAuditLog: vi.fn(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

import { addBookingNote, updateBookingStatus, assignBooking } from "@/app/admin/(authenticated)/bookings/actions";
import { addEnquiryNote, updateEnquiryStatus, assignEnquiry } from "@/app/admin/(authenticated)/enquiries/actions";

describe("action-level cross-department", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSupabase.from.mockReturnThis();
    mockSupabase.select.mockReturnThis();
    mockSupabase.eq.mockReturnThis();
    mockSupabase.single.mockResolvedValue({ data: null, error: { code: "PGRST116", message: "No rows" } });
    mockSupabase.update.mockReturnThis();
  });

  it("addBookingNote throws for Bar-department booking (RLS deny)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-booking-id");
    fd.set("note", "test note");
    await expect(addBookingNote(fd)).rejects.toThrow();
  });

  it("updateBookingStatus throws for Bar-department booking (RLS deny)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-booking-id");
    fd.set("status", "Confirmed");
    await expect(updateBookingStatus(fd)).rejects.toThrow();
  });

  it("assignBooking throws for department_staff (role gate)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-booking-id");
    fd.set("assigned_to", "some-user-id");
    await expect(assignBooking(fd)).rejects.toThrow();
  });

  it("addEnquiryNote throws for Bar-department enquiry (RLS deny)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-enquiry-id");
    fd.set("note", "test note");
    await expect(addEnquiryNote(fd)).rejects.toThrow();
  });

  it("updateEnquiryStatus throws for Bar-department enquiry (RLS deny)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-enquiry-id");
    fd.set("status", "Open");
    await expect(updateEnquiryStatus(fd)).rejects.toThrow();
  });

  it("assignEnquiry throws for department_staff (role gate)", async () => {
    const fd = new FormData();
    fd.set("id", "bar-department-enquiry-id");
    fd.set("assigned_to", "some-user-id");
    await expect(assignEnquiry(fd)).rejects.toThrow();
  });
});
