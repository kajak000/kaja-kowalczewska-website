"use server";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

export async function savePosition(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const title = str(formData, "title");
  const institution = str(formData, "institution");
  if (!title || !institution) return;

  if (id) {
    await prisma.position.update({ where: { id }, data: { title, institution } });
  } else {
    const last = await prisma.position.findFirst({ orderBy: { order: "desc" } });
    await prisma.position.create({
      data: { title, institution, order: (last?.order ?? 0) + 1 },
    });
  }
  revalidateSite();
}

export async function deletePosition(formData: FormData) {
  await requireAdmin();
  await prisma.position.delete({ where: { id: str(formData, "id") } });
  revalidateSite();
}
