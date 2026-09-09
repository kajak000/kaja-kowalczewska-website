import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProjectForm } from "./form";

export default async function ProjectEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";

  const [project, areas, publications] = await Promise.all([
    isNew
      ? null
      : prisma.project.findUnique({
          where: { id },
          include: {
            expertiseAreas: { select: { id: true } },
            publications: { select: { id: true } },
          },
        }),
    prisma.expertiseArea.findMany({ orderBy: { order: "asc" } }),
    prisma.publication.findMany({
      orderBy: [{ year: "desc" }, { order: "asc" }],
      select: { id: true, title: true, year: true, authors: true },
    }),
  ]);

  if (!isNew && !project) notFound();

  return (
    <>
      <AdminHeading title={isNew ? "New project" : project!.acronym} />
      <ProjectForm
        project={project}
        areas={areas}
        publications={publications.map((p) => ({
          id: p.id,
          label: p.title,
          sub: `${p.authors} · ${p.year}`,
        }))}
      />
    </>
  );
}
