"use server";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";

/// Saves every field belonging to one page in a single transaction. The set of
/// fields is fixed by the seed, so nothing here can add or remove keys.
export async function savePageContent(formData: FormData) {
  await requireAdmin();
  const page = String(formData.get("page") ?? "");
  if (!page) return;

  const fields = await prisma.pageContent.findMany({ where: { page } });

  // Only fields actually present in the submission are written, so a partial
  // post can never silently blank the rest of the page.
  const updates = fields
    .filter((field) => formData.has(field.key))
    .map((field) =>
      prisma.pageContent.update({
        where: { id: field.id },
        data: { value: String(formData.get(field.key) ?? "").trim() },
      }),
    );

  if (updates.length === 0) return;
  await prisma.$transaction(updates);

  revalidateSite();
}
