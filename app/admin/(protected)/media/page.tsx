import Link from "next/link";
import { AdminHeading, Badge, Card } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MEDIA_TYPES, label } from "@/lib/constants";

export default async function MediaAdminPage() {
  await requireAdmin();
  const items = await prisma.mediaItem.findMany({ orderBy: { date: "desc" } });

  return (
    <>
      <AdminHeading
        title="Media"
        description="News about Kaja. Each entry is an image, a title, a description and a link."
        action={{ href: "/admin/media/new", label: "Add media item" }}
      />

      {items.length === 0 ? (
        <Card>
          <p className="text-sm text-neutral-600">
            No entries yet. The Media page is in the site navigation and will
            show an empty state until the first entry is published.
          </p>
        </Card>
      ) : (
        <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-4 p-4">
              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/media/${item.id}`}
                  className="text-sm font-medium hover:underline"
                >
                  {item.title}
                </Link>
                {item.outlet ? (
                  <p className="mt-0.5 text-sm text-neutral-600">{item.outlet}</p>
                ) : null}
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span>{item.date.toLocaleDateString("en-GB")}</span>
                  <Badge>{label(MEDIA_TYPES, item.type)}</Badge>
                  {!item.imagePath ? <Badge>No image</Badge> : null}
                  {!item.url ? <Badge>No link</Badge> : null}
                  {item.featuredLogo ? (
                    <Badge>{item.outletLogoPath ? "Homepage logo" : "Homepage logo: no file yet"}</Badge>
                  ) : null}
                  {!item.published ? <Badge>Draft</Badge> : null}
                </div>
              </div>
              <Link
                href={`/admin/media/${item.id}`}
                className="shrink-0 border border-neutral-300 px-3 py-1.5 text-sm"
              >
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
