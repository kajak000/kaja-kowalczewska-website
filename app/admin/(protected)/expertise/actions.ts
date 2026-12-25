"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";
import { resolveUpload } from "@/lib/storage";

export type FormState = { error?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

export async function saveArea(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const id = str(formData, "id");
  const title = str(formData, "title");
  if (!title) return { error: "Title is required." };

  const existing = await prisma.expertiseArea.findUnique({ where: { id } });
  if (!existing) return { error: "That area no longer exists." };

  const upload = await resolveUpload(
    formData.get("image") as File | null,
    existing.imagePath,
    formData.get("imageRemove") === "on",
    "image",
  );
  if ("error" in upload) return { error: upload.error };

  await prisma.expertiseArea.update({
    where: { id },
    data: {
      imagePath: upload.value,
      imageAlt: str(formData, "imageAlt") || null,
      title,
      hook: str(formData, "hook"),
      cardSummary: str(formData, "cardSummary"),
      lead: str(formData, "lead"),
      body: str(formData, "body"),
      published: formData.get("published") === "on",
    },
  });

  revalidateSite();
  redirect("/admin/expertise");
}

/// Swaps an area with its neighbour. The order drives the homepage cards, the
/// chapter numbers on the Expertise page and the filters.
export async function moveArea(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const direction = str(formData, "direction");

  const all = await prisma.expertiseArea.findMany({ orderBy: { order: "asc" } });
  const index = all.findIndex((a) => a.id === id);
  const target = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || target < 0 || target >= all.length) return;

  await prisma.$transaction([
    prisma.expertiseArea.update({
      where: { id: all[index].id },
      data: { order: all[target].order },
    }),
    prisma.expertiseArea.update({
      where: { id: all[target].id },
      data: { order: all[index].order },
    }),
  ]);

  revalidateSite();
}
