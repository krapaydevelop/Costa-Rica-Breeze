import { describe, it, expect, vi } from "vitest";
import { trackEvent } from "@/lib/analytics/events";
import { track } from "@vercel/analytics";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

describe("analytics events", () => {
  it("sends a typed event with coarse, non-identifying properties", () => {
    vi.stubGlobal("window", {});
    trackEvent("tel_click", { location: "header" });
    expect(track).toHaveBeenCalledWith("tel_click", { location: "header" });
  });
  it("rejects unknown events at compile time", () => {
    // @ts-expect-error
    trackEvent("not_a_real_event", {});
    // @ts-expect-error analytics parameters do not accept personal fields
    trackEvent("form_submit_success", { form: "booking", email: "private@example.com" });
    expect(true).toBe(true);
  });
});
