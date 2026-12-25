import Link from "next/link";
import { AdminHeading, Badge } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { moveArea } from "./actions";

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
        description="The three research areas. They also act as the tag that links projects and publications together, so they are not added or removed here. Use the arrows to change their order across the site."
      />

      <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
        {areas.map((area, index) => (
          <li key={area.id} className="flex items-start gap-4 p-4">
            <div className="flex flex-col gap-1">
              <form action={moveArea}>
                <input type="hidden" name="id" value={area.id} />
                <input type="hidden" name="direction" value="up" />
                <button
                  type="submit"
                  disabled={index === 0}
                  className="border border-neutral-300 px-1.5 text-xs disabled:opacity-30"
                  aria-label={`Move ${area.title} up`}
                >
                  ↑
                </button>
              </form>
              <form action={moveArea}>
                <input type="hidden" name="id" value={area.id} />
                <input type="hidden" name="direction" value="down" />
                <button
                  type="submit"
                  disabled={index === areas.length - 1}
                  className="border border-neutral-300 px-1.5 text-xs disabled:opacity-30"
                  aria-label={`Move ${area.title} down`}
                >
                  ↓
                </button>
              </form>
            </div>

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
