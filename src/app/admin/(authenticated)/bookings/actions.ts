"use server";

import { revalidatePath } from "next/cache";
import { requireUser, requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { writeAuditLog } from "@/lib/audit";
import { canTransitionBooking } from "@/lib/booking-status";
import { statusChangeSchema, noteSchema, assignSchema } from "./schema";

export async function markBookingSeen(id: string) {
  await requireUser();
  const supabase = await createServerSupabaseClient();
  await supabase.from("bookings").update({ seen: true }).eq("id", id);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin/dashboard");
}

export async function addBookingNote(formData: FormData) {
  const user = await requireUser();
  const parsed = noteSchema.parse({
    id: formData.get("id"),
    note: formData.get("note"),
  });

  const supabase = await createServerSupabaseClient();

  const { data: current, error: readError } = await supabase
    .from("bookings")
    .select("internal_notes")
    .eq("id", parsed.id)
    .single();

  if (readError || !current) {
    throw new Error("Booking not found or not accessible");
  }

  const existing = Array.isArray(current.internal_notes) ? current.internal_notes : [];
  const newNote = {
    id: crypto.randomUUID(),
    user_id: user.id,
    user_name: (user.user_metadata?.full_name as string) || user.email || "unknown",
    note: parsed.note,
    created_at: new Date().toISOString(),
  };

  const { error: writeError } = await supabase
    .from("bookings")
    .update({ internal_notes: [...existing, newNote] })
    .eq("id", parsed.id);

  if (writeError) throw writeError;

  await writeAuditLog({
    user_id: user.id,
    action: "note_added",
    entity_type: "bookings",
    entity_id: parsed.id,
    old_values: null,
    new_values: { note_length: parsed.note.length },
  });

  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${parsed.id}`);
}

export async function updateBookingStatus(formData: FormData) {
  const user = await requireUser();
  await requireRole(["super_admin", "manager", "department_staff"]);

  const parsed = statusChangeSchema.parse({
    id: formData.get("id"),
    status: formData.get("status"),
    reason: formData.get("reason") || null,
  });

  const supabase = await createServerSupabaseClient();

  const { data: current, error: readError } = await supabase
    .from("bookings")
    .select("status")
    .eq("id", parsed.id)
    .single();

  if (readError || !current) {
    throw new Error("Booking not found or not accessible");
  }

  if (!canTransitionBooking(current.status as "Pending" | "Contacted" | "Confirmed" | "Completed" | "Cancelled" | "Rejected", parsed.status as "Pending" | "Contacted" | "Confirmed" | "Completed" | "Cancelled" | "Rejected")) {
    throw new Error(`Cannot transition from ${current.status} to ${parsed.status}`);
  }

  const { data: updated, error: writeError } = await supabase
    .from("bookings")
    .update({ status: parsed.status })
    .eq("id", parsed.id)
    .select()
    .single();

  if (writeError) throw writeError;
  if (!updated) throw new Error("Booking not found or not accessible");

  await writeAuditLog({
    user_id: user.id,
    action: "status_change",
    entity_type: "bookings",
    entity_id: parsed.id,
    old_values: { status: current.status },
    new_values: { status: parsed.status, reason: parsed.reason ?? null },
  });

  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${parsed.id}`);
  revalidatePath("/admin/dashboard");
}

export async function assignBooking(formData: FormData) {
  const user = await requireUser();
  await requireRole(["super_admin", "manager"]);

  const parsed = assignSchema.parse({
    id: formData.get("id"),
    assigned_to: formData.get("assigned_to") || null,
  });

  const supabase = await createServerSupabaseClient();

  const { data: current } = await supabase
    .from("bookings")
    .select("assigned_to")
    .eq("id", parsed.id)
    .single();

  if (!current) throw new Error("Booking not found or not accessible");

  const { error } = await supabase
    .from("bookings")
    .update({ assigned_to: parsed.assigned_to ?? null })
    .eq("id", parsed.id);

  if (error) throw error;

  await writeAuditLog({
    user_id: user.id,
    action: "assignment_change",
    entity_type: "bookings",
    entity_id: parsed.id,
    old_values: { assigned_to: current.assigned_to },
    new_values: { assigned_to: parsed.assigned_to ?? null },
  });

  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${parsed.id}`);
}
