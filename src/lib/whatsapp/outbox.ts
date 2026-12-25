import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { BUSINESS } from "@/lib/site-settings";
import { buildWaMeLink, isWhatsAppConfigured, sendWhatsAppText } from "@/lib/whatsapp/client";

type OutboxRow = {
  id: string;
  recipient_phone: string;
  message_body: string;
  attempts: number;
};

export async function enqueueAndTrySendWhatsApp(input: {
  idempotencyKey: string;
  message: string;
  recipient?: string;
}) {
  const recipient = input.recipient ?? BUSINESS.whatsappE164;
  const admin = createAdminSupabaseClient();
  const initialStatus = isWhatsAppConfigured() ? "pending" : "pending_config";
  const { data, error } = await admin.from("whatsapp_outbox").insert({
    idempotency_key: input.idempotencyKey,
    recipient_phone: recipient,
    message_body: input.message.slice(0, 4096),
    status: initialStatus,
  }).select("id").single();

  const outboxId = data?.id as string | undefined;
  if (error?.code === "23505") {
    const existing = await admin.from("whatsapp_outbox").select("id,status").eq("idempotency_key", input.idempotencyKey).maybeSingle();
    return {
      outboxId: existing.data?.id as string | undefined,
      delivered: existing.data?.status === "sent",
      waMeFallbackUrl: buildWaMeLink(recipient, input.message),
    };
  }
  if (error || !outboxId) throw new Error("Unable to queue WhatsApp message");

  const { data: claimed, error: claimError } = await admin.rpc("claim_whatsapp_outbox", { p_id: outboxId, p_limit: 1 });
  if (claimError || !Array.isArray(claimed) || !claimed.length) {
    return { outboxId, delivered: false, waMeFallbackUrl: buildWaMeLink(recipient, input.message) };
  }
  const result = await deliver(admin, claimed[0] as OutboxRow);
  return { outboxId, delivered: result, waMeFallbackUrl: buildWaMeLink(recipient, input.message) };
}

async function deliver(admin: ReturnType<typeof createAdminSupabaseClient>, row: OutboxRow): Promise<boolean> {
  const result = await sendWhatsAppText(row.recipient_phone, row.message_body);
  const nextAttempt = new Date(Date.now() + Math.min(3600, 2 ** Math.min(row.attempts, 6) * 60) * 1000).toISOString();
  await admin.from("whatsapp_outbox").update({
    status: result.ok ? "sent" : result.notConfigured ? "pending_config" : "failed",
    provider_message_id: result.providerMessageId ?? null,
    last_error: result.error ?? null,
    next_attempt_at: nextAttempt,
    updated_at: new Date().toISOString(),
  }).eq("id", row.id);
  return result.ok;
}

export async function retryDueWhatsAppOutbox(limit = 20) {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin.rpc("claim_whatsapp_outbox", { p_id: null, p_limit: Math.min(Math.max(limit, 1), 100) });
  if (error) throw new Error("Unable to claim WhatsApp messages");
  const rows = (data ?? []) as OutboxRow[];
  let sent = 0;
  for (const row of rows) if (await deliver(admin, row)) sent += 1;
  return { processed: rows.length, sent, failed: rows.length - sent };
}
