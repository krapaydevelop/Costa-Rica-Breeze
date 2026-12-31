"use client";

import { useId, useRef, useState } from "react";
import type { ImageKind } from "@/lib/storage/paths";

const MAX_BYTES = 5 * 1024 * 1024;
// Vercel rejects request bodies over ~4.5 MB, so larger picks are downscaled in the browser first.
const SHRINK_ABOVE_BYTES = 4 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

type Status = { state: "idle" } | { state: "uploading"; progress: number } | { state: "error"; message: string } | { state: "done" };

async function shrinkIfNeeded(file: File): Promise<Blob> {
  if (file.size <= SHRINK_ABOVE_BYTES) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

function uploadWithProgress(body: FormData, onProgress: (pct: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/uploads");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      let data: { url?: string; error?: string } = {};
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        /* non-JSON response, e.g. platform 413 */
      }
      if (xhr.status >= 200 && xhr.status < 300 && data.url) resolve(data.url);
      else if (xhr.status === 413) reject(new Error("Image is too large to upload."));
      else reject(new Error(data.error ?? `Upload failed (${xhr.status}).`));
    };
    xhr.onerror = () => reject(new Error("Network error during upload."));
    xhr.send(body);
  });
}

export function ImageUploadField({
  name,
  label,
  kind,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  kind: ImageKind;
  defaultValue?: string | null;
  required?: boolean;
}) {
  const id = useId();
  const [url, setUrl] = useState(defaultValue ?? "");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const urlInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function setBlockingMessage(message: string) {
    urlInputRef.current?.setCustomValidity(message);
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setStatus({ state: "error", message: "Only JPEG, PNG or WebP images are allowed." });
      return;
    }
    if (file.size === 0) {
      setStatus({ state: "error", message: "The file is empty." });
      return;
    }
    if (file.size > MAX_BYTES) {
      setStatus({ state: "error", message: "Image is larger than 5 MB." });
      return;
    }

    setStatus({ state: "uploading", progress: 0 });
    setBlockingMessage("Wait for the image upload to finish.");
    try {
      const payload = await shrinkIfNeeded(file);
      const body = new FormData();
      body.append("file", payload, file.name);
      body.append("kind", kind);
      const uploadedUrl = await uploadWithProgress(body, (progress) => setStatus({ state: "uploading", progress }));
      setUrl(uploadedUrl);
      setStatus({ state: "done" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Upload failed." });
    } finally {
      setBlockingMessage("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  const uploading = status.state === "uploading";

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="block text-sm font-medium">{label}</legend>

      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" className="h-40 w-full max-w-sm rounded border object-cover" />
      ) : null}

      <label htmlFor={`${id}-file`} className="text-sm text-muted-foreground">
        Upload from this device (JPEG, PNG or WebP, up to 5 MB)
      </label>
      <input
        ref={fileInputRef}
        id={`${id}-file`}
        type="file"
        accept={ACCEPTED.join(",")}
        disabled={uploading}
        onChange={(e) => handleFile(e.target.files?.[0])}
        className="text-sm file:mr-3 file:rounded file:border file:px-3 file:py-1.5"
      />

      {uploading ? (
        <div className="flex items-center gap-2" aria-live="polite">
          <progress value={status.progress} max={100} className="h-2 w-48" aria-label="Upload progress" />
          <span className="text-sm">{status.progress < 100 ? `${status.progress}%` : "Processing…"}</span>
        </div>
      ) : null}
      {status.state === "done" ? (
        <p className="text-sm" aria-live="polite">Uploaded. Save the form to keep this image.</p>
      ) : null}
      {status.state === "error" ? (
        <p role="alert" className="text-sm text-destructive">{status.message}</p>
      ) : null}

      <label htmlFor={`${id}-url`} className="text-sm text-muted-foreground">
        Or paste an image web address
      </label>
      <input
        ref={urlInputRef}
        id={`${id}-url`}
        name={name}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        readOnly={uploading}
        required={required}
        className="w-full rounded border px-3 py-2"
      />
    </fieldset>
  );
}
