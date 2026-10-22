import Link from "next/link";
import { Suspense } from "react";
import { AreaFilter } from "@/components/site/area-filter";
import { BookSpotlight } from "@/components/site/book-spotlight";
import { CopyButton } from "@/components/site/copy-button";
import { PageHeader, Paragraphs } from "@/components/site/section";
import { TypeFilter } from "@/components/site/type-filter";
import {
  getExpertiseAreas,
  getPageContent,
  getPublications,
  getSettings,
  getSpotlightPublication,
  pageMetadata,
} from "@/lib/content";
import { PUBLICATION_TYPES, label } from "@/lib/constants";
import { doiUrl, formatCitation } from "@/lib/citation";

export const generateMetadata = () => pageMetadata("publications");

export default async function PublicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string; type?: string }>;
}) {
  const { area, type } = await searchParams;
  const [t, settings, areas, all, spotlight] = await Promise.all([
    getPageContent("publications"),
    getSettings(),
    getExpertiseAreas(),
    getPublications(),
    getSpotlightPublication(),
  ]);

  const publications = all.filter((p) => {
    if (area && !p.expertiseAreas.some((a) => a.slug === area)) return false;
    if (type && p.type !== type) return false;
    return true;
  });

  // Grouped by year, newest first, which is how a publication list is read.
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);
  const typeOptions = [...new Set(all.map((p) => p.type))].map((value) => ({
    value,
    label: label(PUBLICATION_TYPES, value),
  }));

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      {settings.orcidUrl ? (
        <p className="meta pt-6">
          <a
            href={settings.orcidUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline"
          >
            ORCID record
          </a>
          {settings.researchGateUrl ? (
            <a
              href={settings.researchGateUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              ResearchGate
            </a>
          ) : null}
        </p>
      ) : null}

      {/* Pinned above the filters, and only on the unfiltered list. */}
      {spotlight && !area && !type ? (
        <div className="mt-8 rounded-lg border border-line bg-tint px-6 py-8 md:px-10 md:py-10">
          <BookSpotlight book={spotlight} eyebrow="Featured book" />
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-6 md:gap-6 md:py-8">
        <AreaFilter areas={areas} active={area} basePath="/publications" />
        <Suspense fallback={null}>
          <TypeFilter options={typeOptions} />
        </Suspense>
      </div>

      <p className="meta py-5">
        <span>
          {publications.length === all.length
            ? `${all.length} publications`
            : `${publications.length} of ${all.length} publications`}
        </span>
      </p>

      {years.map((year) => (
        <section
          key={year}
          className="grid gap-4 border-t border-line py-8 md:grid-cols-[7rem_1fr] md:gap-6 md:py-10"
        >
          <h2 className="heading self-start text-3xl md:sticky md:top-32">{year}</h2>

          <ol className="space-y-8 md:space-y-10">
            {publications
              .filter((p) => p.year === year)
              .map((publication) => {
                const cite = formatCitation(publication);
                const href = publication.doi
                  ? doiUrl(publication.doi)
                  : publication.url;

                return (
                  <li key={publication.id}>
                    <h3 className="max-w-3xl text-body leading-snug text-ink">
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-rose"
                        >
                          {publication.title}
                        </a>
                      ) : (
                        publication.title
                      )}
                    </h3>

                    <p className="mt-2 text-sm text-ink-muted">{publication.authors}</p>

                    {publication.venue ? (
                      <p className="venue mt-1 text-body">{publication.venue}</p>
                    ) : null}

                    <p className="meta mt-3 flex flex-wrap items-center">
                      <span>{label(PUBLICATION_TYPES, publication.type)}</span>
                      {publication.expertiseAreas.map((a) => (
                        <Link
                          key={a.id}
                          href={`/expertise#${a.slug}`}
                          className="transition-colors hover:text-rose"
                        >
                          {a.title}
                        </Link>
                      ))}
                      {publication.projects.map((project) => (
                        <Link
                          key={project.id}
                          href={`/projects/${project.slug}`}
                          className="transition-colors hover:text-rose"
                        >
                          {project.acronym}
                        </Link>
                      ))}
                      {publication.openAccess ? <span>Open access</span> : null}
                    </p>

                    <p className="meta mt-3 flex flex-wrap items-center">
                      {publication.doi ? (
                        <a
                          href={doiUrl(publication.doi)}
                          target="_blank"
                          rel="noreferrer"
                          className="action"
                        >
                          DOI
                        </a>
                      ) : null}
                      {publication.url ? (
                        <a
                          href={publication.url}
                          target="_blank"
                          rel="noreferrer"
                          className="action"
                        >
                          Read
                        </a>
                      ) : null}
                      <CopyButton text={cite} label="Copy citation" />
                    </p>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}

      {t("outro") ? (
        <div className="border-t border-line py-12">
          <Paragraphs text={t("outro")} />
        </div>
      ) : null}
    </div>
  );
}
