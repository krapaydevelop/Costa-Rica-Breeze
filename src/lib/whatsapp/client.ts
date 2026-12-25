import { BUSINESS } from "@/lib/site-settings";

type SendResult = { ok: boolean; notConfigured?: boolean; providerMessageId?: string; error?: string };

export function isWhatsAppConfigured(): boolean {
  return Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

export async function sendWhatsAppText(toPhoneDigits: string, body: string): Promise<SendResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) return { ok: false, notConfigured: true, error: "whatsapp_not_configured" };

  const version = process.env.WHATSAPP_API_VERSION ?? "v20.0";
  try {
    const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to: toPhoneDigits.replace(/\D/g, ""), type: "text", text: { body: body.slice(0, 4096) } }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => ({}))) as { messages?: Array<{ id?: string }> };
    if (!response.ok) return { ok: false, error: `whatsapp_http_${response.status}` };
    return { ok: true, providerMessageId: result.messages?.[0]?.id };
  } catch {
    return { ok: false, error: "whatsapp_network_error" };
  }
}

export function buildWaMeLink(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

type LeadMessage = {
  kind: "booking" | "enquiry" | "security_alert";
  name?: string;
  phone?: string;
  service?: string;
  reference?: string;
  preferredDate?: string;
  preferredTime?: string;
  partySize?: string | number;
  notes?: string;
  detail?: string;
  ip?: string;
};

export function buildLeadMessage(input: LeadMessage): string {
  if (input.kind === "security_alert") {
    return ["COSTA RICA BREEZE — ADMIN SECURITY ALERT", input.detail, `Dashboard: ${BUSINESS.canonicalBaseUrl}/admin/dashboard`].filter(Boolean).join("\n");
  }
  return [
    `NEW ${input.kind.toUpperCase()}`,
    input.reference ? `Reference: ${input.reference}` : undefined,
    input.name ? `Name: ${input.name}` : undefined,
    input.phone ? `Phone: ${input.phone}` : undefined,
    input.service ? `Service: ${input.service}` : undefined,
    input.preferredDate ? `Date: ${input.preferredDate}` : undefined,
    input.preferredTime ? `Time: ${input.preferredTime}` : undefined,
    input.partySize ? `Party size: ${input.partySize}` : undefined,
    input.notes ? `Message: ${input.notes}` : undefined,
    `Dashboard: ${BUSINESS.canonicalBaseUrl}/admin/dashboard`,
  ].filter(Boolean).join("\n");
}
