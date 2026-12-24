"use server";

import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { validateImage } from "./validate";
import { reencodeImage } from "./reencode";
import { buildPath, bucketFor, type ImageKind } from "./paths";
import { uploadSchema } from "./schema";

export async function uploadImage(formData: FormData) {
  await requireRole(["super_admin", "manager", "department_staff"]);

  const parsed = uploadSchema.parse({
    file: formData.get("file"),
    kind: formData.get("kind"),
  });

  const file = parsed.file;
  const kind = parsed.kind as ImageKind;

  if (kind === "private") {
    await requireRole(["super_admin", "manager"]);
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const validation = validateImage(buffer, file.type);
  if (!validation.ok) {
    throw validation.error;
  }

  const bucket = bucketFor(kind);
  const reencoded = await reencodeImage(validation.buffer, bucket);
  const ext = reencoded.format;
  const path = buildPath(kind, ext);

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, reencoded.buffer, {
      contentType: `image/${ext}`,
      upsert: false,
    });

  if (error) throw new Error(error.message);

  return { path, bucket, width: reencoded.width, height: reencoded.height };
}
