import { describe, expect, it } from "vitest";
import { normalizeIp, extractClientIp, sha256Hex } from "@/lib/security/ip";
import { buildLeadMessage, buildWaMeLink } from "@/lib/whatsapp/client";
import { safeCsv } from "@/lib/csv";
import { canTransitionPipeline, normalizePipelineStatus } from "@/lib/pipeline-status";

describe("client IP helpers", () => {
  it("normalizes mapped IPv4 and loopback addresses", () => {
    expect(normalizeIp("::ffff:203.0.113.5")).toBe("203.0.113.5");
    expect(normalizeIp("::1")).toBe("127.0.0.1");
  });
  it("prefers Vercel's forwarded client IP and uses the first proxy entry", () => {
    expect(extractClientIp(new Headers({ "x-vercel-forwarded-for": "198.51.100.10, 10.0.0.1", "x-forwarded-for": "203.0.113.99" }))).toBe("198.51.100.10");
  });
  it("hashes consistently without exposing the input", () => {
    expect(sha256Hex("203.0.113.5")).toBe(sha256Hex("203.0.113.5"));
    expect(sha256Hex("203.0.113.5")).not.toBe("203.0.113.5");
  });
});

describe("WhatsApp notifications", () => {
  it("formats optional lead fields without undefined values", () => {
    const message = buildLeadMessage({ kind: "booking", name: "Jane Doe", phone: "+256700000001", service: "sauna" });
    expect(message).toContain("NEW BOOKING");
    expect(message).toContain("Service: sauna");
    expect(message).not.toContain("undefined");
  });
  it("encodes manual WhatsApp links and uses the approved business number", () => {
    expect(buildWaMeLink("+256 702 422 156", "Hello & welcome")).toBe("https://wa.me/256702422156?text=Hello%20%26%20welcome");
  });
});

describe("pipeline transitions and CSV safety", () => {
  it("maps legacy statuses and rejects unsupported enquiry confirmation", () => {
    expect(normalizePipelineStatus("booking", "Pending")).toBe("new");
    expect(canTransitionPipeline("booking", "new", "confirmed")).toBe(true);
    expect(canTransitionPipeline("enquiry", "new", "confirmed")).toBe(false);
    expect(canTransitionPipeline("booking", "completed", "new")).toBe(false);
  });
  it("neutralizes formula cells in exported CSV", () => {
    expect(safeCsv(["name"], [["=HYPERLINK(\"x\")"]])).toContain("'=HYPERLINK");
    expect(safeCsv(["name"], [["safe, value"]])).toContain('"safe, value"');
  });
});
