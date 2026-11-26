import { describe, it, expect } from "vitest";
import { isAdminRole } from "@/lib/auth/roles";

describe("auth roles", () => {
  it("super_admin is admin", () => expect(isAdminRole("super_admin")).toBe(true));
  it("manager is admin", () => expect(isAdminRole("manager")).toBe(true));
  it("department_staff is not admin", () => expect(isAdminRole("department_staff")).toBe(false));
  it("null is not admin", () => expect(isAdminRole(null)).toBe(false));
});
