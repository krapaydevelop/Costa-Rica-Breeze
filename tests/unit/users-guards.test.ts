import { describe, it, expect } from "vitest";
import { assertCanToggleActive } from "@/app/admin/(authenticated)/users/guards";

describe("toggleUserActive guards", () => {
  it("blocks self-deactivation", () => {
    expect(() =>
      assertCanToggleActive({ id: "u1" }, { id: "u1", role: "super_admin" }, false, 5),
    ).toThrow("You cannot deactivate your own account.");
  });

  it("blocks deactivating the last active super administrator", () => {
    expect(() =>
      assertCanToggleActive({ id: "u2" }, { id: "u3", role: "super_admin" }, false, 0),
    ).toThrow("Cannot deactivate the last active super administrator.");
  });

  it("allows deactivating a super_admin when another active SA exists", () => {
    expect(() =>
      assertCanToggleActive({ id: "u2" }, { id: "u3", role: "super_admin" }, false, 1),
    ).not.toThrow();
  });

  it("allows deactivating a non-SA regardless of SA count", () => {
    expect(() =>
      assertCanToggleActive({ id: "u2" }, { id: "u3", role: "department_staff" }, false, 0),
    ).not.toThrow();
  });
});
