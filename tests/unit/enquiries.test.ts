import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: vi.fn(() => {
    throw new Error("createServerSupabaseClient must not be called in these tests");
  }),
}));

import { POST } from "@/app/api/enquiries/route";

function makeReq(body: unknown): NextRequest {
  return new NextRequest("http://localhost/api/enquiries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/enquiries", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  });

  it("returns 503 when Supabase is not configured", async () => {
    const res = await POST(makeReq({
      customer_name: "Test User",
      phone: "+256700000000",
      message: "Hello",
    }));
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(String(data.error)).toContain("not yet configured");
  });

  it("returns 400 when honeypot is filled", async () => {
    const res = await POST(makeReq({
      customer_name: "Test User",
      phone: "+256700000000",
      message: "Hello",
      website: "spam",
    }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when message is missing", async () => {
    const res = await POST(makeReq({
      customer_name: "Test User",
      phone: "+256700000000",
    }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when body is not valid JSON", async () => {
    const req = new NextRequest("http://localhost/api/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "not-json{",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
