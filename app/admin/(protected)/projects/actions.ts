"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { resolveUpload } from "@/lib/storage";
import { revalidateSite } from "@/lib/revalidate";
import { uniqueSlug } from "@/lib/slug";

export type FormState = { error?: string };

const MAX_FEATURED = 3;

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const opt = (fd: FormData, key: string) => str(fd, key) || null;
const num = (fd: FormData, key: string) => {
  const raw = str(fd, key);
  return raw ? Number(raw) : null;
};

export async function saveProject(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const id = str(formData, "id");
  const title = str(formData, "title");
  const acronym = str(formData, "acronym");
  const yearStart = num(formData, "yearStart");

  if (!title) return { error: "Title is required." };
  if (!acronym) return { error: "Acronym is required. It labels the project everywhere." };
  if (!yearStart) return { error: "Start year is required." };

  const featured = formData.get("featured") === "on";
  if (featured) {
    const others = await prisma.project.count({
      where: { featured: true, ...(id ? { id: { not: id } } : {}) },
    });
    if (others >= MAX_FEATURED) {
      return {
        error: `Only ${MAX_FEATURED} projects can be featured on the homepage. Unfeature another first.`,
      };
    }
  }

  const existing = id
    ? await prisma.project.findUnique({ where: { id } })
    : null;

  const upload = await resolveUpload(
    formData.get("image") as File | null,
    existing?.imagePath ?? null,
    formData.get("imageRemove") === "on",
    "image",
  );
  if ("error" in upload) return { error: upload.error };

  const areaIds = formData.getAll("areaIds").map(String);
  const publicationIds = formData.getAll("publicationIds").map(String);

  const data = {
    title,
    acronym,
    summary: str(formData, "summary"),
    projectType: str(formData, "projectType") || "academic-research",
    yearStart,
    yearEnd: num(formData, "yearEnd"),
    status: str(formData, "status") || "ongoing",
    overview: opt(formData, "overview"),
    researchDesign: opt(formData, "researchDesign"),
    role: opt(formData, "role"),
    team: opt(formData, "team"),
    outputs: opt(formData, "outputs"),
    funder: opt(formData, "funder"),
    programme: opt(formData, "programme"),
    referenceNumber: opt(formData, "referenceNumber"),
    hostInstitution: opt(formData, "hostInstitution"),
    secondment: opt(formData, "secondment"),
    projectLead: opt(formData, "projectLead"),
    totalBudget: opt(formData, "totalBudget"),
    externalUrl: opt(formData, "externalUrl"),
    imagePath: upload.value,
    imageAlt: opt(formData, "imageAlt"),
    metaTitle: opt(formData, "metaTitle"),
    metaDescription: opt(formData, "metaDescription"),
    featured,
    published: formData.get("published") === "on",
  };

  const areaConnect = areaIds.map((areaId) => ({ id: areaId }));
  const publicationConnect = publicationIds.map((pubId) => ({ id: pubId }));

  if (existing) {
    await prisma.project.update({
      where: { id: existing.id },
      // `set` replaces the whole list, so unticking a box removes the link.
      data: {
        ...data,
        expertiseAreas: { set: areaConnect },
        publications: { set: publicationConnect },
      },
    });
  } else {
    const slug = await uniqueSlug(
      str(formData, "slug") || title,
      async (candidate) =>
        (await prisma.project.count({ where: { slug: candidate } })) > 0,
    );
    const last = await prisma.project.findFirst({ orderBy: { order: "desc" } });
    await prisma.project.create({
      data: {
        ...data,
        slug,
        order: (last?.order ?? 0) + 1,
        expertiseAreas: { connect: areaConnect },
        publications: { connect: publicationConnect },
      },
    });
  }

  revalidateSite();
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  await prisma.project.delete({ where: { id: str(formData, "id") } });
  revalidateSite();
  redirect("/admin/projects");
}

/// Swaps a project with its neighbour so the public ordering is editable
/// without a drag and drop dependency.
export async function moveProject(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const direction = str(formData, "direction");

  const all = await prisma.project.findMany({ orderBy: { order: "asc" } });
  const index = all.findIndex((p) => p.id === id);
  const target = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || target < 0 || target >= all.length) return;

  await prisma.$transaction([
    prisma.project.update({
      where: { id: all[index].id },
      data: { order: all[target].order },
    }),
    prisma.project.update({
      where: { id: all[target].id },
      data: { order: all[index].order },
    }),
  ]);

  revalidateSite();
}
