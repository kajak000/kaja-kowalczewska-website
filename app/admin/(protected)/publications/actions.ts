"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate";

export type FormState = { error?: string };

const MAX_FEATURED = 5;

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const opt = (fd: FormData, key: string) => str(fd, key) || null;

export async function savePublication(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const id = str(formData, "id");
  const title = str(formData, "title");
  const authors = str(formData, "authors");
  const year = Number(str(formData, "year"));

  if (!title) return { error: "Title is required." };
  if (!authors) return { error: "Authors are required." };
  if (!year) return { error: "Year is required." };

  const featured = formData.get("featured") === "on";
  if (featured) {
    const others = await prisma.publication.count({
      where: { featured: true, ...(id ? { id: { not: id } } : {}) },
    });
    if (others >= MAX_FEATURED) {
      return {
        error: `Only ${MAX_FEATURED} publications can be featured. Unfeature another first.`,
      };
    }
  }

  const areaIds = formData.getAll("areaIds").map(String);
  const projectIds = formData.getAll("projectIds").map(String);

  const data = {
    title,
    authors,
    venue: opt(formData, "venue"),
    year,
    type: str(formData, "type") || "journal-article",
    language: str(formData, "language") || "EN",
    doi: opt(formData, "doi"),
    url: opt(formData, "url"),
    openAccess: formData.get("openAccess") === "on",
    abstract: opt(formData, "abstract"),
    featured,
    published: formData.get("published") === "on",
  };

  const areaConnect = areaIds.map((areaId) => ({ id: areaId }));
  const projectConnect = projectIds.map((projectId) => ({ id: projectId }));

  if (id) {
    // `set` replaces the whole list, so unticking a box removes the link.
    await prisma.publication.update({
      where: { id },
      data: {
        ...data,
        expertiseAreas: { set: areaConnect },
        projects: { set: projectConnect },
      },
    });
  } else {
    await prisma.publication.create({
      data: {
        ...data,
        expertiseAreas: { connect: areaConnect },
        projects: { connect: projectConnect },
      },
    });
  }

  revalidateSite();
  redirect("/admin/publications");
}

export async function deletePublication(formData: FormData) {
  await requireAdmin();
  await prisma.publication.delete({ where: { id: str(formData, "id") } });
  revalidateSite();
  redirect("/admin/publications");
}
