import { describe, it, expect, afterEach } from "vitest";
import { GET } from "@/app/api/health/route";

const ENV_KEYS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
] as const;

const saved = new Map<string, string | undefined>();

afterEach(() => {
  for (const [k, v] of saved) {
    if (v === undefined) {
      delete process.env[k];
    } else {
      process.env[k] = v;
    }
  }
  saved.clear();
});

function unsetEnvVars() {
  for (const key of ENV_KEYS) {
    saved.set(key, process.env[key]);
    delete process.env[key];
  }
}

describe("GET /api/health", () => {
  it("returns 503 with ok=false and boolean env readiness when env vars are missing", async () => {
    unsetEnvVars();
    const res = await GET();
    expect(res.status).toBe(503);
    const data = (await res.json()) as {
      ok: boolean;
      version: string;
      env: {
        supabaseUrl: boolean;
        supabaseAnonKey: boolean;
        serviceKey: boolean;
      };
      node_env: string;
    };
    expect(data.ok).toBe(false);
    expect(typeof data.version).toBe("string");
    expect(typeof data.env.supabaseUrl).toBe("boolean");
    expect(typeof data.env.supabaseAnonKey).toBe("boolean");
    expect(typeof data.env.serviceKey).toBe("boolean");
    expect(typeof data.node_env).toBe("string");
  });

  it("never returns env var values", async () => {
    const res = await GET();
    const body = JSON.stringify(await res.json());
    // Values would only appear if the route leaked them; assert the body
    // contains no long key-like strings (a real Supabase key is long).
    const longKeys = body.match(/[A-Za-z0-9_-]{40,}/g) ?? [];
    expect(longKeys).toEqual([]);
  });
});
