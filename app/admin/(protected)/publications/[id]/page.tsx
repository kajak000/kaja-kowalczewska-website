import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PublicationForm } from "./form";

export default async function PublicationEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";

  const [publication, areas, projects] = await Promise.all([
    isNew
      ? null
      : prisma.publication.findUnique({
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

  if (!isNew && !publication) notFound();

  return (
    <>
      <AdminHeading title={isNew ? "New publication" : "Edit publication"} />
      <PublicationForm
        publication={publication}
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
