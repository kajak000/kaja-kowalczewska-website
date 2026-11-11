import Link from "next/link";
import { AreaFilter } from "@/components/site/area-filter";
import { Placeholder } from "@/components/site/placeholder";
import { PageHeader } from "@/components/site/section";
import {
  getExpertiseAreas,
  getMediaItems,
  getPageContent,
  pageMetadata,
} from "@/lib/content";
import { MEDIA_TYPES, label } from "@/lib/constants";
import { stripMarkup } from "@/components/site/rich-text";

export const generateMetadata = () => pageMetadata("media");

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  const { area } = await searchParams;
  const [t, areas, all] = await Promise.all([
    getPageContent("media"),
    getExpertiseAreas(),
    getMediaItems(),
  ]);

  const items = area
    ? all.filter((item) => item.expertiseAreas.some((a) => a.slug === area))
    : all;

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      {all.length > 0 ? (
        <div className="py-8 md:py-12">
          <AreaFilter areas={areas} active={area} basePath="/media" />
        </div>
      ) : null}

      {items.length === 0 ? (
        <p className="py-16 text-sm text-ink-faint">
          {area ? "No entries in this area yet." : "No entries yet. Add them from the admin."}
        </p>
      ) : (
        <ul className="grid gap-10 py-10 md:grid-cols-2 md:gap-12 md:py-14 lg:grid-cols-3">
          {items.map((item) => (
            // The whole card opens the piece: the title link is stretched over
            // the card with an ::after. The tag links take their own clicks, so
            // an area filters this page and a project opens its own page
            // instead of every click going out to the source.
            <li key={item.id} className="group relative">
              <Placeholder
                src={item.imagePath}
                alt={item.imageAlt}
                label="Image"
                aspect="aspect-[16/10]"
                fit="contain"
              />
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-faint">
                {item.outlet ? <span className="text-ink-faint">{item.outlet}</span> : null}
                <span>
                  {item.date.toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <h2 className="subheading mt-2 text-xl group-hover:text-rose">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h2>
              {item.description ? (
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {stripMarkup(item.description)}
                </p>
              ) : null}
              {/* The row of tags sits above the card's link layer. Clicks pass
                  through it, so the type and the gaps still open the piece,
                  except on the tag links themselves. */}
              <p className="meta pointer-events-none mt-4">
                <span>{label(MEDIA_TYPES, item.type)}</span>
                {item.expertiseAreas.map((a) => (
                  <Link
                    key={a.id}
                    href={`/media?area=${a.slug}`}
                    className="pointer-events-auto transition-colors hover:text-rose"
                  >
                    {a.title}
                  </Link>
                ))}
                {item.projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="pointer-events-auto transition-colors hover:text-rose"
                  >
                    {project.acronym}
                  </Link>
                ))}
              </p>
              {item.url ? (
                // The card itself is the link; this only says so.
                <span aria-hidden="true" className="mt-4 inline-block text-sm link-underline">
                  Read the piece
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
