import { describe, it, expect, vi } from "vitest";
import { trackEvent } from "@/lib/analytics/events";

describe("analytics events", () => {
  it("no-ops without GA ID", () => {
    const gtag = vi.fn();
    if (typeof globalThis.window === "undefined") {
      (globalThis as unknown as { window: { gtag: typeof gtag } }).window = { gtag };
    }
    trackEvent("click_phone");
    expect(gtag).not.toHaveBeenCalled();
  });
  it("rejects unknown events at compile time", () => {
    // @ts-expect-error
    trackEvent("not_a_real_event");
    expect(true).toBe(true);
  });
});
