import Link from "next/link";
import { AdminHeading, Badge } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PUBLICATION_TYPES, label } from "@/lib/constants";

export default async function PublicationsAdminPage() {
  await requireAdmin();
  const publications = await prisma.publication.findMany({
    orderBy: [{ year: "desc" }, { order: "asc" }],
    include: { expertiseAreas: true, projects: { select: { id: true, acronym: true } } },
  });

  return (
    <>
      <AdminHeading
        title="Publications"
        description="Sorted by year automatically. Newest first."
        action={{ href: "/admin/publications/new", label: "Add publication" }}
      />

      <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {publications.map((publication) => (
          <li key={publication.id} className="flex items-start gap-4 p-4">
            <p className="w-12 shrink-0 text-sm text-neutral-500">{publication.year}</p>
            <div className="min-w-0 flex-1">
              <Link
                href={`/admin/publications/${publication.id}`}
                className="text-sm hover:underline"
              >
                {publication.title}
              </Link>
              <p className="mt-1 text-xs text-neutral-500">{publication.authors}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <Badge>{label(PUBLICATION_TYPES, publication.type)}</Badge>
                <Badge>{publication.language}</Badge>
                {publication.spotlight ? <Badge>Spotlight</Badge> : null}
                {publication.featured ? <Badge>Featured</Badge> : null}
                {!publication.published ? <Badge>Draft</Badge> : null}
                {publication.expertiseAreas.length === 0 ? <Badge>No area</Badge> : null}
                {publication.projects.map((project) => (
                  <Badge key={project.id}>{project.acronym}</Badge>
                ))}
              </div>
            </div>
            <Link
              href={`/admin/publications/${publication.id}`}
              className="shrink-0 border border-neutral-300 px-3 py-1.5 text-sm"
            >
              Edit
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
