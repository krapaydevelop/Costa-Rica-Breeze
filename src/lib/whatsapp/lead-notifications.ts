import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { BUSINESS } from "@/lib/site-settings";
import { buildWaMeLink, buildLeadMessage } from "@/lib/whatsapp/client";
import { enqueueAndTrySendWhatsApp } from "@/lib/whatsapp/outbox";

export async function notifyLead(kind: "booking" | "enquiry", reference: string) {
  const admin = createAdminSupabaseClient();
  const result = kind === "booking"
    ? await admin.from("bookings").select("id,reference_number,customer_name,phone,booking_type,requested_date,requested_time,party_size,customer_message").eq("reference_number", reference).maybeSingle()
    : await admin.from("enquiries").select("id,reference_number,customer_name,phone,subject,message").eq("reference_number", reference).maybeSingle();
  const { data, error } = result;
  if (error || !data) throw new Error("Unable to load lead for notification");

  const row = data as unknown as Record<string, string | number | null>;
  const message = buildLeadMessage({
    kind,
    reference,
    name: String(row.customer_name ?? ""),
    phone: String(row.phone ?? ""),
    service: String(row.booking_type ?? row.subject ?? "general"),
    preferredDate: row.requested_date ? String(row.requested_date) : undefined,
    preferredTime: row.requested_time ? String(row.requested_time) : undefined,
    partySize: row.party_size ? String(row.party_size) : undefined,
    notes: String(row.customer_message ?? row.message ?? "") || undefined,
  });
  const queued = await enqueueAndTrySendWhatsApp({ idempotencyKey: `${kind}:${row.id}`, message });
  return {
    delivered: queued.delivered,
    fallbackUrl: buildWaMeLink(BUSINESS.whatsappE164, `Hello Costa Rica Breeze, I submitted a ${kind} request. Reference: ${reference}.`),
  };
}
