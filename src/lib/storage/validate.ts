export class InvalidImageSignature extends Error {
  constructor() {
    super("Invalid image signature");
    this.name = "InvalidImageSignature";
  }
}

export class ImageTooLarge extends Error {
  constructor() {
    super("Image exceeds the 5 MB limit");
    this.name = "ImageTooLarge";
  }
}

export class EmptyImage extends Error {
  constructor() {
    super("Image file is empty");
    this.name = "EmptyImage";
  }
}

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_BYTES = MAX_IMAGE_BYTES;

export const ACCEPTED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

function checkMagicBytes(buf: Buffer): boolean {
  if (buf.length < 3) return false;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
      buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a) return true;
  // WebP: RIFF at 0, WEBP at 8
  if (buf.length >= 12 && buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
      buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) return true;
  return false;
}

export interface ValidateResult {
  ok: true;
  buffer: Buffer;
}

export interface ValidateError {
  ok: false;
  error: InvalidImageSignature | ImageTooLarge | EmptyImage;
}

export function validateImage(buffer: Buffer, mimeType: string): ValidateResult | ValidateError {
  if (buffer.length === 0) {
    return { ok: false, error: new EmptyImage() };
  }
  if (buffer.length > MAX_BYTES) {
    return { ok: false, error: new ImageTooLarge() };
  }
  if (!checkMagicBytes(buffer)) {
    return { ok: false, error: new InvalidImageSignature() };
  }
  if (!ACCEPTED_MIME.has(mimeType)) {
    return { ok: false, error: new InvalidImageSignature() };
  }
  return { ok: true, buffer };
}
