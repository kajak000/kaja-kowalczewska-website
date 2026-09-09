import Link from "next/link";
import { AdminHeading, Badge } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ExpertiseAdminPage() {
  await requireAdmin();
  const areas = await prisma.expertiseArea.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { projects: true, publications: true } } },
  });

  return (
    <>
      <AdminHeading
        title="Expertise"
        description="The three research areas. They also act as the tag that links projects and publications together, so they are not added or removed here."
      />

      <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {areas.map((area) => (
          <li key={area.id} className="flex items-start gap-4 p-4">
            <div className="min-w-0 flex-1">
              <Link
                href={`/admin/expertise/${area.id}`}
                className="text-sm font-medium hover:underline"
              >
                {area.title}
              </Link>
              <p className="mt-1 text-sm text-neutral-600">{area.cardSummary}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge>{area._count.projects} projects</Badge>
                <Badge>{area._count.publications} publications</Badge>
                {!area.published ? <Badge>Hidden</Badge> : null}
              </div>
            </div>
            <Link
              href={`/admin/expertise/${area.id}`}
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
