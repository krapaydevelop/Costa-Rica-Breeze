import { describe, it, expect } from "vitest";
import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  it("returns 200 with ok=true and expected check keys", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      ok: boolean;
      version: string;
      checks: Record<string, unknown>;
    };
    expect(data.ok).toBe(true);
    expect(typeof data.version).toBe("string");
    expect(data.checks).toHaveProperty("supabase_url");
    expect(data.checks).toHaveProperty("supabase_anon");
    expect(data.checks).toHaveProperty("supabase_service");
    expect(data.checks).toHaveProperty("node_env");
  });
});
