import Link from "next/link";
import { AdminHeading, Card, Warning } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  await requireAdmin();

  const [projects, publications, media, positions, drafts, untaggedProjects, untaggedPublications] =
    await Promise.all([
      prisma.project.count(),
      prisma.publication.count(),
      prisma.mediaItem.count(),
      prisma.position.count(),
      prisma.project.count({ where: { published: false } }),
      prisma.project.findMany({
        where: { expertiseAreas: { none: {} } },
        select: { id: true, acronym: true, title: true },
      }),
      prisma.publication.findMany({
        where: { expertiseAreas: { none: {} } },
        select: { id: true, title: true },
      }),
    ]);

  const counts = [
    { label: "Projects", value: projects, href: "/admin/projects" },
    { label: "Publications", value: publications, href: "/admin/publications" },
    { label: "Media items", value: media, href: "/admin/media" },
    { label: "Positions", value: positions, href: "/admin/positions" },
  ];

  return (
    <>
      <AdminHeading
        title="Dashboard"
        description="Everything on the public site is edited from here."
      />

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {counts.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="block border border-neutral-200 bg-white p-4">
              <p className="text-2xl">{item.value}</p>
              <p className="mt-1 text-sm text-neutral-500">{item.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-4">
        {/* An untagged entry disappears from every filtered view, so it is
            worth surfacing rather than leaving to be discovered. */}
        {untaggedProjects.length > 0 ? (
          <Warning>
            <p className="font-medium">
              {untaggedProjects.length} project
              {untaggedProjects.length === 1 ? "" : "s"} without an expertise area
            </p>
            <ul className="mt-2 space-y-1">
              {untaggedProjects.map((p) => (
                <li key={p.id}>
                  <Link href={`/admin/projects/${p.id}`} className="underline">
                    {p.acronym}: {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Warning>
        ) : null}

        {untaggedPublications.length > 0 ? (
          <Warning>
            <p className="font-medium">
              {untaggedPublications.length} publication
              {untaggedPublications.length === 1 ? "" : "s"} without an expertise area
            </p>
            <p className="mt-1 text-amber-800">
              These do not appear when a visitor filters by area.
            </p>
            <ul className="mt-2 space-y-1">
              {untaggedPublications.map((p) => (
                <li key={p.id}>
                  <Link href={`/admin/publications/${p.id}`} className="underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Warning>
        ) : null}

        {drafts > 0 ? (
          <Warning>
            {drafts} project{drafts === 1 ? " is" : "s are"} unpublished and not visible
            on the site.
          </Warning>
        ) : null}
      </div>

      <div className="mt-8">
        <Card>
          <h2 className="text-sm font-medium">Getting started</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-neutral-600">
            <li>Upload project images and press logos to replace the grey placeholders.</li>
            <li>Add a CV in Settings to turn on the download button on the About page.</li>
            <li>Add media entries to make the Media page appear in the navigation.</li>
            <li>Change the password in Settings.</li>
            <li>
              Links, highlights, subheadings and lists are explained in the{" "}
              <Link href="/admin/guide" className="underline">
                Formatting guide
              </Link>
              .
            </li>
          </ul>
        </Card>
      </div>
    </>
  );
}
