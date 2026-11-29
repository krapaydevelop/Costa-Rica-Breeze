import sharp from "sharp";

export interface ReencodeResult {
  buffer: Buffer;
  format: "webp" | "jpeg";
  width: number;
  height: number;
}

export async function reencodeImage(
  input: Buffer,
  bucket: "public-media" | "private-media"
): Promise<ReencodeResult> {
  const isPublic = bucket === "public-media";
  const maxEdge = isPublic ? 2000 : 4096;
  const format = isPublic ? "webp" : "jpeg";

  const pipeline = sharp(input).rotate();
  const metadata = await pipeline.metadata();
  const { width: origW = 0, height: origH = 0 } = metadata;

  let resizeW = origW;
  let resizeH = origH;
  if (origW > maxEdge || origH > maxEdge) {
    if (origW >= origH) {
      resizeW = maxEdge;
      resizeH = Math.round((origH / origW) * maxEdge);
    } else {
      resizeH = maxEdge;
      resizeW = Math.round((origW / origH) * maxEdge);
    }
  }

  let out: Buffer;
  if (format === "webp") {
    out = await sharp(input)
      .rotate()
      .resize(resizeW, resizeH, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } else {
    out = await sharp(input)
      .rotate()
      .resize(resizeW, resizeH, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82 })
      .toBuffer();
  }

  const outMeta = await sharp(out).metadata();
  return {
    buffer: out,
    format,
    width: outMeta.width ?? resizeW,
    height: outMeta.height ?? resizeH,
  };
}
