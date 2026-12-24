// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type EventRow = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  poster_url: string | null;
  category: string | null;
  venue_details: string | null;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  event_status: string;
  ticket_information: string | null;
  booking_contact: string | null;
  published: boolean;
};

export async function getUpcomingEvents(limit = 20): Promise<EventRow[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .eq("event_status", "published")
      .gte("event_date", new Date().toISOString().slice(0, 10))
      .order("event_date", { ascending: true })
      .limit(limit);
    if (error) {
      console.error("getUpcomingEvents", error);
      return [];
    }
    return (data ?? []) as EventRow[];
  } catch (e) {
    console.error("getUpcomingEvents", e);
    return [];
  }
}

export async function getPastEvents(limit = 20): Promise<EventRow[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .lt("event_date", new Date().toISOString().slice(0, 10))
      .order("event_date", { ascending: false })
      .limit(limit);
    if (error) {
      console.error("getPastEvents", error);
      return [];
    }
    return (data ?? []) as EventRow[];
  } catch (e) {
    console.error("getPastEvents", e);
    return [];
  }
}

export async function getEventBySlug(slug: string): Promise<EventRow | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) {
      console.error("getEventBySlug", error);
      return null;
    }
    return (data as EventRow) ?? null;
  } catch (e) {
    console.error("getEventBySlug", e);
    return null;
  }
}
