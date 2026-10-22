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
          {items.map((item) => {
            // The whole card is the link when there is one, since every entry
            // is a pointer to a piece published somewhere else.
            const body = (
              <>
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
                  {item.title}
                </h2>
                {item.description ? (
                  <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                    {stripMarkup(item.description)}
                  </p>
                ) : null}
                <p className="meta mt-4 flex flex-wrap items-center">
                  <span>{label(MEDIA_TYPES, item.type)}</span>
                  {item.expertiseAreas.map((a) => (
                    <span key={a.id}>{a.title}</span>
                  ))}
                  {item.projects.map((project) =>
                    // A link cannot sit inside the card's own link, so the
                    // project name is plain text whenever the card links out.
                    item.url ? (
                      <span key={project.id}>{project.acronym}</span>
                    ) : (
                      <Link
                        key={project.id}
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-rose"
                      >
                        {project.acronym}
                      </Link>
                    ),
                  )}
                </p>
                {item.url ? (
                  <span className="mt-4 inline-block text-sm link-underline">
                    Read the piece
                  </span>
                ) : null}
              </>
            );

            return (
              <li key={item.id}>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    {body}
                  </a>
                ) : (
                  <div>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
