import { describe, it, expect } from "vitest";
import { buildPath, isImageKind, isManagedPath, pathFromPublicUrl, publicUrlFor } from "@/lib/storage/paths";

const SUPABASE = "https://abc.supabase.co";

describe("storage paths", () => {
  it("produces UUID filename and month-partitioned path", () => {
    expect(buildPath("gallery", "webp")).toMatch(/^gallery\/\d{4}-\d{2}\/[0-9a-f-]{36}\.webp$/);
  });

  it("two calls produce different paths", () => {
    expect(buildPath("gallery", "webp")).not.toBe(buildPath("gallery", "webp"));
  });

  it("accepts only known kinds", () => {
    expect(isImageKind("event-poster")).toBe(true);
    expect(isImageKind("private")).toBe(false);
    expect(isImageKind("../etc")).toBe(false);
  });

  it("round-trips an uploaded path through its public URL", () => {
    const path = buildPath("promotion", "webp");
    expect(isManagedPath(path)).toBe(true);
    expect(pathFromPublicUrl(publicUrlFor(path, SUPABASE), SUPABASE)).toBe(path);
    expect(pathFromPublicUrl(`${publicUrlFor(path, SUPABASE)}?v=2`, SUPABASE)).toBe(path);
  });

  it("ignores external and non-managed URLs", () => {
    expect(pathFromPublicUrl("https://example.com/a.webp", SUPABASE)).toBeNull();
    expect(
      pathFromPublicUrl(`${SUPABASE}/storage/v1/object/public/public-media/../secret.webp`, SUPABASE),
    ).toBeNull();
    expect(
      pathFromPublicUrl(`${SUPABASE}/storage/v1/object/public/public-media/logo.png`, SUPABASE),
    ).toBeNull();
  });
});
