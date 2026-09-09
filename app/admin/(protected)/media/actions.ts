"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { resolveUpload } from "@/lib/storage";
import { revalidateSite } from "@/lib/revalidate";

export type FormState = { error?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const opt = (fd: FormData, key: string) => str(fd, key) || null;

export async function saveMediaItem(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const id = str(formData, "id");
  const title = str(formData, "title");
  const date = str(formData, "date");

  if (!title) return { error: "Title is required." };

  const existing = id ? await prisma.mediaItem.findUnique({ where: { id } }) : null;

  // The item image shown on the media page.
  const image = await resolveUpload(
    formData.get("image") as File | null,
    existing?.imagePath ?? null,
    formData.get("imageRemove") === "on",
    "image",
  );
  if ("error" in image) return { error: image.error };

  // The separate outlet logo used only by the homepage press strip.
  const logo = await resolveUpload(
    formData.get("outletLogo") as File | null,
    existing?.outletLogoPath ?? null,
    formData.get("outletLogoRemove") === "on",
    "image",
  );
  if ("error" in logo) return { error: logo.error };

  const areaConnect = formData.getAll("areaIds").map((v) => ({ id: String(v) }));
  const projectConnect = formData
    .getAll("projectIds")
    .map((v) => ({ id: String(v) }));

  const data = {
    title,
    description: opt(formData, "description"),
    url: opt(formData, "url"),
    imagePath: image.value,
    imageAlt: opt(formData, "imageAlt"),
    outlet: opt(formData, "outlet"),
    date: date ? new Date(date) : new Date(),
    type: str(formData, "type") || "press-mention",
    language: str(formData, "language") || "EN",
    outletLogoPath: logo.value,
    featuredLogo: formData.get("featuredLogo") === "on",
    published: formData.get("published") === "on",
  };

  if (existing) {
    await prisma.mediaItem.update({
      where: { id: existing.id },
      data: {
        ...data,
        expertiseAreas: { set: areaConnect },
        projects: { set: projectConnect },
      },
    });
  } else {
    await prisma.mediaItem.create({
      data: {
        ...data,
        expertiseAreas: { connect: areaConnect },
        projects: { connect: projectConnect },
      },
    });
  }

  revalidateSite();
  redirect("/admin/media");
}

export async function deleteMediaItem(formData: FormData) {
  await requireAdmin();
  await prisma.mediaItem.delete({ where: { id: str(formData, "id") } });
  revalidateSite();
  redirect("/admin/media");
}
