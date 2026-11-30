import { describe, it, expect } from "vitest";
import robots from "../../src/app/robots";

describe("staging noindex", () => {
  it("robots disallows all on staging", () => {
    const orig = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect((rules as { disallow?: string | string[] }).disallow).toBe("/");
    process.env.NEXT_PUBLIC_SITE_URL = orig;
  });
  it("robots allows public on production", () => {
    const orig = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://costaricabreeze.com";
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect((rules as { allow?: string }).allow).toBe("/");
    process.env.NEXT_PUBLIC_SITE_URL = orig;
  });
});

