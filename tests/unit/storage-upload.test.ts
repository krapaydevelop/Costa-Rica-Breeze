import { describe, it, expect, vi } from "vitest";
import { uploadImage } from "@/lib/storage/upload";

vi.mock("@/lib/auth/session", () => ({
  requireRole: vi.fn().mockResolvedValue({ user: { id: "u1" }, role: "department_staff" }),
}));

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: () => ({
    storage: {
      from: () => ({
        upload: vi.fn().mockResolvedValue({ error: null }),
      }),
    },
  }),
}));

describe("storage upload", () => {
  it("rejects department_staff writing to private-media", async () => {
    const fd = new FormData();
    const buf = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
    const file = new File([buf], "test.jpg", { type: "image/jpeg" });
    fd.append("file", file);
    fd.append("kind", "private");
    await expect(uploadImage(fd)).rejects.toThrow();
  });
});
