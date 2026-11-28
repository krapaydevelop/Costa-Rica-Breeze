import { describe, it, expect } from "vitest";
import { safeCsv } from "@/lib/csv";

describe("safeCsv", () => {
  it("guards formula injection with =", () => {
    expect(safeCsv(["a"], [["=SUM(A1:A2)"]])).toContain("'=SUM(A1:A2)");
  });
  it("guards formula injection with +", () => {
    expect(safeCsv(["a"], [["+cmd"]])).toContain("'+cmd");
  });
  it("quotes cells with commas", () => {
    expect(safeCsv(["a"], [["a,b"]])).toContain('"a,b"');
  });
  it("doubles embedded quotes", () => {
    expect(safeCsv(["a"], [['a"b']])).toContain('"a""b"');
  });
  it("includes BOM", () => {
    expect(safeCsv(["a"], [["x"]]).charCodeAt(0)).toBe(0xfeff);
  });
  it("uses CRLF line endings", () => {
    expect(safeCsv(["a"], [["x"]])).toContain("\r\n");
  });
});
