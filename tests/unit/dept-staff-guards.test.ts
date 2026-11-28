import { describe, it, expect } from "vitest";
import { assertDepartmentOwnership } from "@/lib/auth/department-guard";

describe("assertDepartmentOwnership", () => {
  it("throws when department_staff targets a different department", () => {
    expect(() =>
      assertDepartmentOwnership("department_staff", "dept-a", "dept-b"),
    ).toThrow("You can only modify content for your own department.");
  });

  it("passes when department_staff targets own department", () => {
    expect(() =>
      assertDepartmentOwnership("department_staff", "dept-a", "dept-a"),
    ).not.toThrow();
  });

  it("throws when department_staff has no department_id", () => {
    expect(() =>
      assertDepartmentOwnership("department_staff", null, "dept-a"),
    ).toThrow("Your account has no department assigned");
  });

  it("passes for manager regardless of department", () => {
    expect(() =>
      assertDepartmentOwnership("manager", null, "dept-b"),
    ).not.toThrow();
  });

  it("passes for super_admin regardless of department", () => {
    expect(() =>
      assertDepartmentOwnership("super_admin", null, "dept-b"),
    ).not.toThrow();
  });
});
