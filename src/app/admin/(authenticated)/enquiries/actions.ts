"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireRole } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { writeAuditLog } from "@/lib/audit";

const idSchema = z.string().uuid();
const notesSchema = z.object({ id: idSchema, internal_notes: z.string().max(5000) });

export async function markEnquirySeen(formData: FormData) {
  const { user } = await requireRole(["manager", "super_admin"]);
  const id = idSchema.parse(String(formData.get("id")));

  const admin = createAdminSupabaseClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (admin.from("enquiries") as any).update({ seen: true }).eq("id", id);
  if (error) throw new Error(error.message);

  await writeAuditLog({
    user_id: user.id,
    action: "enquiry.seen",
    entity_type: "enquiries",
    entity_id: id,
  });
  revalidatePath(`/admin/enquiries/${id}`);
  revalidatePath("/admin/enquiries");
}

// internal_notes is jsonb. We write a plain string; PostgREST coerces to a
// JSON string value. Reading returns a JS string. If structured notes are
// needed later (timestamp, author, edit history), change the write to
// { text: ..., at: ..., by: ... } and extract .text on read.

export async function saveEnquiryNotes(formData: FormData) {
  const { user } = await requireRole(["manager", "super_admin"]);
  const parsed = notesSchema.parse({
    id: formData.get("id"),
    internal_notes: formData.get("internal_notes") ?? "",
  });

  const admin = createAdminSupabaseClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (admin.from("enquiries") as any).update({ internal_notes: parsed.internal_notes }).eq("id", parsed.id);
  if (error) throw new Error(error.message);

  await writeAuditLog({
    user_id: user.id,
    action: "enquiry.notes_updated",
    entity_type: "enquiries",
    entity_id: parsed.id,
  });
  revalidatePath(`/admin/enquiries/${parsed.id}`);
}
