import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const SENSITIVE_KEYS = new Set(["phone", "email", "customer_message", "internal_notes"]);

function redactValue(key: string, value: unknown): unknown {
  if (!SENSITIVE_KEYS.has(key)) return value;
  if (key === "phone" && typeof value === "string") {
    return "***" + value.slice(-4);
  }
  if (key === "email" && typeof value === "string") {
    const parts = value.split("@");
    return "***@" + (parts[1] ?? "");
  }
  return undefined;
}

export function redactForAudit(obj: Record<string, unknown> | null): Record<string, unknown> | null {
  if (!obj) return null;
  const result: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    const redacted = redactValue(k, v);
    if (redacted !== undefined) result[k] = redacted;
  }
  return result;
}

export async function writeAuditLog(params: {
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  old_values?: Record<string, unknown> | null;
  new_values?: Record<string, unknown> | null;
}) {
  const admin = createAdminSupabaseClient();
  const { error } = await (admin.from("audit_logs") as any).insert({ // eslint-disable-line @typescript-eslint/no-explicit-any
    user_id: params.user_id,
    action: params.action,
    entity_type: params.entity_type,
    entity_id: params.entity_id,
    old_values: redactForAudit(params.old_values ?? null),
    new_values: redactForAudit(params.new_values ?? null),
  });
  if (error) throw new Error(error.message);
}
