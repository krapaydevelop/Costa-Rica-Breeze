import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/env";
import { extractClientIp, sha256Hex } from "@/lib/security/ip";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { isRateLimited, rateLimitResponse } from "@/lib/rate-limit";
import { buildLeadMessage } from "@/lib/whatsapp/client";
import { enqueueAndTrySendWhatsApp } from "@/lib/whatsapp/outbox";

const loginSchema = z.object({
  email: z.string().trim().email().max(320),
  password: z.string().min(8).max(256),
  honeypot: z.string().optional(),
  formRenderedAt: z.number().int().optional(),
  turnstileToken: z.string().optional(),
});

function denied(message: string, status: number, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "no-store, private" });
  if (retryAfter) headers.set("Retry-After", String(retryAfter));
  return NextResponse.json({ ok: false, error: message }, { status, headers });
}

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "admin-login", 15, 60_000)) return rateLimitResponse();
  let body: unknown;
  try { body = await request.json(); } catch { return denied("Invalid login request.", 400); }
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return denied("Invalid email or password.", 400);
  const { email, password, honeypot, formRenderedAt, turnstileToken } = parsed.data;
  if (honeypot?.trim() || (formRenderedAt !== undefined && Date.now() - formRenderedAt < 800)) {
    return denied("Unable to sign in. Please try again.", 429, 60);
  }

  const ipHash = sha256Hex(extractClientIp(request.headers));
  const emailHash = sha256Hex(email.toLowerCase());
  const userAgent = request.headers.get("user-agent")?.slice(0, 200) ?? null;
  let admin: ReturnType<typeof createAdminSupabaseClient>;
  try { admin = createAdminSupabaseClient(); } catch { return denied("Sign-in is temporarily unavailable.", 503); }

  const { data: allowed, error: rateError } = await admin.rpc("check_login_allowed", {
    p_ip_hash: ipHash,
    p_email_hash: emailHash,
  });
  if (rateError || !allowed) return denied("Sign-in is temporarily unavailable.", 503);
  const rateDecision = allowed as { allowed?: boolean; retry_after_seconds?: number };
  if (rateDecision.allowed !== true) return denied("Too many unsuccessful attempts. Please wait and try again.", 429, Number(rateDecision.retry_after_seconds) || 60);

  const verification = await verifyTurnstile(turnstileToken, extractClientIp(request.headers));
  if (!verification.ok) {
    const { data: failure } = await admin.rpc("record_login_failure", { p_ip_hash: ipHash, p_email_hash: emailHash, p_user_agent: userAgent });
    await alertOnThreshold(admin, failure, ipHash);
    return denied("Unable to verify this sign-in. Please try again.", 403);
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookieOptions: { path: "/", sameSite: "lax", secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (values) => values.forEach(({ name, value, options }) => cookieStore.set(name, value, options)),
    },
  });
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    const { data: failure } = await admin.rpc("record_login_failure", { p_ip_hash: ipHash, p_email_hash: emailHash, p_user_agent: userAgent });
    await alertOnThreshold(admin, failure, ipHash);
    return denied("Email or password was not accepted.", 401);
  }

  const { error: successError } = await admin.rpc("record_login_success", {
    p_ip_hash: ipHash,
    p_email_hash: emailHash,
    p_user_agent: userAgent,
  });
  if (successError) {
    await supabase.auth.signOut();
    return denied("Sign-in is temporarily unavailable.", 503);
  }
  await admin.from("admin_audit_logs").insert({
    actor_user_id: data.user.id,
    actor_email: data.user.email,
    action: "admin_login_success",
    ip_hash: ipHash,
    metadata: { user_agent: userAgent },
  });
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store, private" } });
}

async function alertOnThreshold(admin: ReturnType<typeof createAdminSupabaseClient>, data: unknown, ipHash: string) {
  const result = data as { should_alert?: boolean; fail_count?: number; locked_until?: string | null; alert_bucket?: string } | null;
  if (!result?.should_alert) return;
  try {
    const message = buildLeadMessage({ kind: "security_alert", detail: `Repeated unsuccessful admin login attempts reached ${result.fail_count}. Lock active until ${result.locked_until ?? "not set"}.` });
    await enqueueAndTrySendWhatsApp({ idempotencyKey: `security_alert:${ipHash}:${result.alert_bucket ?? "threshold"}`, message });
    await admin.from("admin_audit_logs").insert({ action: "admin_login_lock_threshold", entity_type: "login", ip_hash: ipHash, metadata: { fail_count: result.fail_count, locked_until: result.locked_until } });
  } catch {
    // A failed alert must never alter the login failure response.
  }
}
