import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getUnseenCounts(): Promise<{
  unseenBookings: number;
  unseenEnquiries: number;
}> {
  const supabase = await createServerSupabaseClient();

  const [bookingsResult, enquiriesResult] = await Promise.all([
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("seen", false),
    supabase.from("enquiries").select("*", { count: "exact", head: true }).eq("seen", false),
  ]);

  return {
    unseenBookings: bookingsResult.count ?? 0,
    unseenEnquiries: enquiriesResult.count ?? 0,
  };
}
