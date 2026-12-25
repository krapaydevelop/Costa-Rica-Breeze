import { createHash } from "node:crypto";

export function normalizeIp(raw: string | null | undefined): string {
  const first = (raw ?? "").split(",", 1)[0]?.trim().toLowerCase() ?? "";
  if (!first) return "unknown";
  if (first.startsWith("::ffff:")) return first.slice(7);
  if (first === "::1") return "127.0.0.1";
  return first;
}

export function extractClientIp(headers: Headers): string {
  return normalizeIp(
    headers.get("x-vercel-forwarded-for") ??
      headers.get("x-forwarded-for") ??
      headers.get("x-real-ip"),
  );
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}
