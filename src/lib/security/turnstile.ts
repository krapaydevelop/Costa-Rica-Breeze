export type TurnstileResult = { ok: boolean; skipped: boolean; reason?: string };

export async function verifyTurnstile(token: string | undefined, remoteIp: string): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, skipped: false, reason: "missing_token" };

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: remoteIp }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, skipped: false, reason: "verification_unavailable" };
    const result = (await response.json()) as { success?: boolean };
    return { ok: result.success === true, skipped: false, reason: result.success ? undefined : "verification_failed" };
  } catch {
    return { ok: false, skipped: false, reason: "verification_unavailable" };
  }
}
