import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSupabaseUrl } from "@/lib/env";
import { validateImage, MAX_IMAGE_BYTES, ACCEPTED_MIME } from "@/lib/storage/validate";
import { reencodeImage } from "@/lib/storage/reencode";
import { buildPath, isImageKind, publicUrlFor, PUBLIC_MEDIA_BUCKET } from "@/lib/storage/paths";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOAD_ROLES = new Set(["super_admin", "manager"]);
const MULTIPART_OVERHEAD = 64 * 1024;

function fail(status: number, error: string) {
  return NextResponse.json({ error }, { status });
}

function isSameOrigin(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin";
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return fail(403, "Cross-site upload rejected.");

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail(401, "Please sign in again.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, active")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile?.active || !UPLOAD_ROLES.has(profile.role)) {
    return fail(403, "Only managers and super admins can upload images.");
  }

  const declaredLength = Number(req.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_IMAGE_BYTES + MULTIPART_OVERHEAD) {
    return fail(413, "Image is larger than 5 MB.");
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, "Upload could not be read.");
  }

  const file = form.get("file");
  const kind = form.get("kind");
  if (!(file instanceof File)) return fail(400, "No file was sent.");
  if (!isImageKind(kind)) return fail(400, "Unknown image section.");
  if (file.size === 0) return fail(400, "The file is empty.");
  if (file.size > MAX_IMAGE_BYTES) return fail(413, "Image is larger than 5 MB.");
  if (!ACCEPTED_MIME.has(file.type)) return fail(415, "Only JPEG, PNG or WebP images are allowed.");

  const validation = validateImage(Buffer.from(await file.arrayBuffer()), file.type);
  if (!validation.ok) {
    const status = validation.error.name === "ImageTooLarge" ? 413 : 415;
    return fail(status, validation.error.name === "ImageTooLarge"
      ? "Image is larger than 5 MB."
      : validation.error.name === "EmptyImage"
        ? "The file is empty."
        : "This file is not a valid JPEG, PNG or WebP image.");
  }

  let encoded: Awaited<ReturnType<typeof reencodeImage>>;
  try {
    encoded = await reencodeImage(validation.buffer, PUBLIC_MEDIA_BUCKET);
  } catch {
    return fail(415, "This image could not be processed. Try a different file.");
  }
  if (encoded.buffer.length > MAX_IMAGE_BYTES) return fail(413, "Image is larger than 5 MB after processing.");

  const path = buildPath(kind, encoded.format);
  const { error } = await supabase.storage.from(PUBLIC_MEDIA_BUCKET).upload(path, encoded.buffer, {
    contentType: `image/${encoded.format}`,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    console.error("[uploads] storage upload failed:", error.message);
    return fail(502, "Storage rejected the upload. Check that the public-media bucket migration has been applied.");
  }

  return NextResponse.json({
    url: publicUrlFor(path, getSupabaseUrl()),
    width: encoded.width,
    height: encoded.height,
  });
}
