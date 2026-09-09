/// Shrinks an oversized photo in the browser before it is uploaded.
///
/// This keeps large camera images under the request size limit, and it also
/// keeps the public site fast: a 4000px photo displayed in a 600px slot is
/// wasted bandwidth for every visitor.
///
/// Vector and document files are returned untouched, since rasterising an SVG
/// or a PDF would destroy it.

const MAX_DIMENSION = 2000;
const TARGET_BYTES = 1.5 * 1024 * 1024;
const QUALITY_STEPS = [0.85, 0.7, 0.55];

const RESIZABLE = ["image/jpeg", "image/png", "image/webp"];

export type ResizeResult = {
  file: File;
  resized: boolean;
  fromBytes: number;
  toBytes: number;
};

export async function resizeImage(file: File): Promise<ResizeResult> {
  const unchanged: ResizeResult = {
    file,
    resized: false,
    fromBytes: file.size,
    toBytes: file.size,
  };

  if (!RESIZABLE.includes(file.type)) return unchanged;
  if (typeof createImageBitmap !== "function") return unchanged;

  let bitmap: ImageBitmap;
  try {
    // from-image respects the EXIF rotation phones write, so portraits taken
    // sideways do not come out sideways.
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return unchanged;
  }

  const scale = Math.min(
    1,
    MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
  );
  const needsResize = scale < 1 || file.size > TARGET_BYTES;
  if (!needsResize) {
    bitmap.close();
    return unchanged;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    return unchanged;
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // WebP keeps transparency, which matters for outlet logos, and is smaller
  // than JPEG at the same quality.
  for (const quality of QUALITY_STEPS) {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality),
    );
    if (!blob) break;
    if (blob.size <= TARGET_BYTES || quality === QUALITY_STEPS.at(-1)) {
      // Only accept the result if it actually helped.
      if (blob.size >= file.size && scale === 1) return unchanged;
      const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
      return {
        file: new File([blob], name, { type: "image/webp" }),
        resized: true,
        fromBytes: file.size,
        toBytes: blob.size,
      };
    }
  }

  return unchanged;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
