"use server";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";
import { resolveUpload } from "@/lib/storage";

export type FormState = { error?: string; ok?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

/// Saves one page's photo. Each page has its own form, because three photos in
/// a single request could go over the upload size limit.
export async function savePhoto(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const page = str(formData, "page");
  if (page !== "home" && page !== "about" && page !== "contact") {
    return { error: "Unknown page." };
  }

  const existing = await prisma.siteSettings.findUnique({ where: { id: "settings" } });
  const current = {
    home: existing?.portraitPath,
    about: existing?.aboutPortraitPath,
    contact: existing?.contactPortraitPath,
  }[page];

  const photo = await resolveUpload(
    formData.get("photo") as File | null,
    current ?? null,
    formData.get("photoRemove") === "on",
    "image",
  );
  if ("error" in photo) return { error: photo.error };

  const path = photo.value;
  const alt = str(formData, "alt") || null;
  const data = {
    home: { portraitPath: path, portraitAlt: alt },
    about: { aboutPortraitPath: path, aboutPortraitAlt: alt },
    contact: { contactPortraitPath: path, contactPortraitAlt: alt },
  }[page];

  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: data,
    create: { id: "settings", ...data },
  });

  revalidateSite();
  return { ok: "Photo saved." };
}
