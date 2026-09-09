import Link from "next/link";
import { AdminHeading, Badge } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { yearRange } from "@/lib/constants";
import { moveProject } from "./actions";

export default async function ProjectsAdminPage() {
  await requireAdmin();
  const projects = await prisma.project.findMany({
    orderBy: { order: "asc" },
    include: {
      expertiseAreas: true,
      _count: { select: { publications: true, mediaItems: true } },
    },
  });

  return (
    <>
      <AdminHeading
        title="Projects"
        description="Order here is the order on the public projects page."
        action={{ href: "/admin/projects/new", label: "Add project" }}
      />

      <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {projects.map((project, index) => (
          <li key={project.id} className="flex items-start gap-4 p-4">
            <div className="flex flex-col gap-1">
              <form action={moveProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="up" />
                <button
                  type="submit"
                  disabled={index === 0}
                  className="border border-neutral-300 px-1.5 text-xs disabled:opacity-30"
                  aria-label="Move up"
                >
                  ↑
                </button>
              </form>
              <form action={moveProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="down" />
                <button
                  type="submit"
                  disabled={index === projects.length - 1}
                  className="border border-neutral-300 px-1.5 text-xs disabled:opacity-30"
                  aria-label="Move down"
                >
                  ↓
                </button>
              </form>
            </div>

            <div className="min-w-0 flex-1">
              <Link
                href={`/admin/projects/${project.id}`}
                className="text-sm font-medium hover:underline"
              >
                {project.acronym}
              </Link>
              <p className="mt-0.5 text-sm text-neutral-600">{project.title}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span>{yearRange(project.yearStart, project.yearEnd)}</span>
                {project.featured ? <Badge>Featured</Badge> : null}
                {!project.published ? <Badge>Draft</Badge> : null}
                {project.expertiseAreas.length === 0 ? <Badge>No area</Badge> : null}
                <Badge>{project._count.publications} publications</Badge>
                {project._count.mediaItems > 0 ? (
                  <Badge>{project._count.mediaItems} media</Badge>
                ) : null}
                {!project.imagePath ? <Badge>No image</Badge> : null}
              </div>
            </div>

            <Link
              href={`/admin/projects/${project.id}`}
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
