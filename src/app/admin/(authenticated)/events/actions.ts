"use server";
import { z } from "zod";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const schema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  poster_url: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  venue_details: z.string().optional().nullable(),
  event_date: z.string(),
  start_time: z.string().optional().nullable(),
  end_time: z.string().optional().nullable(),
  event_status: z.string().default("draft"),
  ticket_information: z.string().optional().nullable(),
  booking_contact: z.string().optional().nullable(),
  published: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
});

export async function createEvent(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("events").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "events", entity_id: data.id, new_values: parsed });
  revalidatePath("/events");
  revalidatePath("/admin/events");
}

export async function updateEvent(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("events").select("*").eq("id", id).single();
  const { error } = await supabase.from("events").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "events", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/events");
  revalidatePath("/admin/events");
}

export async function deleteEvent(id: string) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("events").select("*").eq("id", id).single();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "delete", entity_type: "events", entity_id: id, old_values: old });
  revalidatePath("/events");
  revalidatePath("/admin/events");
}
