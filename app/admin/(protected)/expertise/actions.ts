"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";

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

  await prisma.expertiseArea.update({
    where: { id },
    data: {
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
