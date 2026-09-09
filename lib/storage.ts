import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";

/// Upload driver.
///
/// In production this writes to Vercel Blob, which injects
/// BLOB_READ_WRITE_TOKEN automatically. Without that token, as on a developer
/// machine, it falls back to writing into public/uploads so the admin still
/// works offline. Either way a model only ever stores the returned URL string,
/// so nothing else in the app knows which path was taken.

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const DOC_TYPES = ["application/pdf"];
// Vercel caps the body of a request to a function at 4.5 MB, and every upload
// goes through a server action, so anything larger fails at the platform level
// with an unhelpful error. Refuse it here instead, with a message that says
// what to do.
const MAX_BYTES = 4 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
  "application/pdf": ".pdf",
};

export async function store(
  file: File,
  kind: "image" | "document",
): Promise<{ path: string } | { error: string }> {
  const allowed = kind === "image" ? IMAGE_TYPES : DOC_TYPES;
  if (!allowed.includes(file.type)) {
    return { error: `Unsupported file type: ${file.type || "unknown"}.` };
  }
  if (file.size > MAX_BYTES) {
    return {
      error:
        "File is larger than 4 MB. Save it at a smaller size and try again.",
    };
  }

  const name = `${randomUUID()}${EXTENSIONS[file.type] ?? ""}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`uploads/${name}`, file, {
        access: "public",
        contentType: file.type,
      });
      return { path: blob.url };
    } catch {
      return { error: "Upload failed. Try again in a moment." };
    }
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(
    path.join(UPLOAD_DIR, name),
    Buffer.from(await file.arrayBuffer()),
  );
  return { path: `/uploads/${name}` };
}

/// Returns the stored URL when a real file was submitted, the existing value
/// when the field was left empty, and null when the editor cleared it.
export async function resolveUpload(
  file: File | null,
  existing: string | null,
  remove: boolean,
  kind: "image" | "document",
): Promise<{ value: string | null } | { error: string }> {
  if (remove) return { value: null };
  if (!file || file.size === 0) return { value: existing };
  const result = await store(file, kind);
  if ("error" in result) return result;
  return { value: result.path };
}
