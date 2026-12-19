import { describe, expect, it } from "vitest";
import { assertIsolatedTestEnvironment } from "../test-environment-guard";

describe("isolated Supabase test environment guard", () => {
  const credentials = {
    environment: "isolated",
    anonKey: "test-anon-key",
    serviceRoleKey: "test-service-role-key",
    testUserPassword: "test-only-password",
  };

  it("rejects the production Supabase project even when marked isolated", () => {
    expect(() => assertIsolatedTestEnvironment({
      ...credentials,
      supabaseUrl: "https://uxpkvytqgosbzdemsnvw.supabase.co",
    })).toThrow(/production Supabase project/);
  });

  it("accepts a separate Supabase project when explicitly marked isolated", () => {
    expect(() => assertIsolatedTestEnvironment({
      ...credentials,
      supabaseUrl: "https://crb-staging-test-ref.supabase.co",
    })).not.toThrow();
  });

  it("refuses a separate project without explicit isolation", () => {
    expect(() => assertIsolatedTestEnvironment({
      ...credentials,
      environment: "blocked",
      supabaseUrl: "https://crb-staging-test-ref.supabase.co",
    })).toThrow(/CRB_TEST_ENVIRONMENT=isolated/);
  });
});
