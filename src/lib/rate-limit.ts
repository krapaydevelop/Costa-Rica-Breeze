import { NextResponse, type NextRequest } from "next/server";

type WindowEntry = { count: number; resetAt: number };

const windows = new Map<string, WindowEntry>();

/**
 * Lightweight per-process limit for public form endpoints. On serverless
 * hosts each instance has its own map, so this is a basic abuse brake rather
 * than a globally coordinated quota.
 */
export function isRateLimited(
  request: NextRequest,
  bucket: string,
  limit = 10,
  windowMs = 60_000
): boolean {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = request.headers.get("x-real-ip")?.trim() || forwarded || "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  if (windows.size > 10_000) {
    for (const [entryKey, entry] of windows) {
      if (entry.resetAt <= now) windows.delete(entryKey);
    }
  }

  const entry = windows.get(key);
  if (!entry || entry.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}

export function rateLimitResponse(): NextResponse {
  return NextResponse.json(
    { error: "Too many requests. Please wait a minute and try again." },
    { status: 429, headers: { "Retry-After": "60" } }
  );
}
