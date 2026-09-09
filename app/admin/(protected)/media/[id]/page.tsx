import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MediaForm } from "./form";

export default async function MediaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";
  const [item, areas, projects] = await Promise.all([
    isNew
      ? null
      : prisma.mediaItem.findUnique({
          where: { id },
          include: {
            expertiseAreas: { select: { id: true } },
            projects: { select: { id: true } },
          },
        }),
    prisma.expertiseArea.findMany({ orderBy: { order: "asc" } }),
    prisma.project.findMany({
      orderBy: { order: "asc" },
      select: { id: true, acronym: true, title: true },
    }),
  ]);

  if (!isNew && !item) notFound();

  return (
    <>
      <AdminHeading title={isNew ? "New media item" : "Edit media item"} />
      <MediaForm
        item={item}
        areas={areas}
        projects={projects.map((p) => ({
          id: p.id,
          label: p.acronym,
          sub: p.title,
        }))}
      />
    </>
  );
}
