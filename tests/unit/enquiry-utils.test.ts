import { describe, it, expect } from "vitest";
import { applyDepartmentPrefix, departmentNameFromSlug } from "@/lib/enquiry-utils";

describe("applyDepartmentPrefix", () => {
  it("returns subject unchanged when slug is unknown", () => {
    expect(applyDepartmentPrefix("unknown", "Birthday for 20")).toBe("Birthday for 20");
  });

  it("returns subject unchanged when slug is empty", () => {
    expect(applyDepartmentPrefix("", "Birthday for 20")).toBe("Birthday for 20");
    expect(applyDepartmentPrefix(null, "Birthday for 20")).toBe("Birthday for 20");
  });

  it("prefixes subject with department name for a known slug", () => {
    expect(applyDepartmentPrefix("restaurant", "Birthday for 20")).toBe(
      "Restaurant: Birthday for 20"
    );
  });

  it("returns just the department name when subject is empty", () => {
    expect(applyDepartmentPrefix("restaurant", "")).toBe("Restaurant");
    expect(applyDepartmentPrefix("restaurant", null)).toBe("Restaurant");
  });

  it("handles all six department slugs", () => {
    expect(applyDepartmentPrefix("bar-nightclub", "X")).toBe("Bar & Nightclub: X");
    expect(applyDepartmentPrefix("sauna-steam", "X")).toBe("Sauna & Steam: X");
    expect(applyDepartmentPrefix("salon-barbershop", "X")).toBe("Salon & Barbershop: X");
    expect(applyDepartmentPrefix("car-wash", "X")).toBe("Car Wash: X");
    expect(applyDepartmentPrefix("events", "X")).toBe("Events: X");
  });

  it("departmentNameFromSlug returns null for unknown", () => {
    expect(departmentNameFromSlug("nope")).toBeNull();
    expect(departmentNameFromSlug("restaurant")).toBe("Restaurant");
  });
});
