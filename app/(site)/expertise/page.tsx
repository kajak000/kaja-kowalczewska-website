import Link from "next/link";
import { ExpertiseGraphic } from "@/components/site/expertise-graphic";
import { PageHeader, Paragraphs } from "@/components/site/section";
import {
  getExpertiseAreas,
  getPageContent,
  getProjects,
  getPublications,
  pageMetadata,
} from "@/lib/content";
import { Inline } from "@/components/site/rich-text";

export const generateMetadata = () => pageMetadata("expertise");

export default async function ExpertisePage() {
  const [t, areas, projects, publications] = await Promise.all([
    getPageContent("expertise"),
    getExpertiseAreas(),
    getProjects(),
    getPublications(),
  ]);

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      {areas.map((area) => {
        // Related projects come from the shared tag, so this list maintains
        // itself as projects are added in the admin.
        const related = projects.filter((p) =>
          p.expertiseAreas.some((a) => a.id === area.id),
        );
        const relatedPublications = publications.filter((p) =>
          p.expertiseAreas.some((a) => a.id === area.id),
        );

        return (
          <section
            key={area.id}
            id={area.slug}
            className="grid gap-8 border-b border-line py-12 md:grid-cols-[1fr_1.8fr] md:gap-12 md:py-18"
          >
            {/* Three grid items rather than two columns of markup, so that a
                stacked phone reads title, essay, then the related lists,
                instead of burying the essay under two link lists. */}
            <div className="md:col-start-1 md:row-start-1">
              <ExpertiseGraphic
                src={area.imagePath}
                alt={area.imageAlt}
                className="mb-6 size-32 md:size-40"
              />
              <h2 className="heading text-3xl md:text-4xl">{area.title}</h2>
              <p className="mt-5 text-body leading-relaxed text-ink-muted">
                <Inline text={area.lead} />
              </p>
            </div>

            <Paragraphs
              text={area.body}
              className="md:col-start-2 md:row-start-1 md:row-span-2"
            />

            <div className="space-y-10 md:col-start-1 md:row-start-2">
              {related.length > 0 ? (
                <div>
                  <p className="label-section">Related projects</p>
                  <ul className="mt-3 space-y-1.5">
                    {related.map((project) => (
                      <li key={project.id}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-sm text-ink-muted transition-colors hover:text-rose"
                        >
                          {project.acronym}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {relatedPublications.length > 0 ? (
                <div>
                  <p className="label-section">Selected publications</p>
                  <ul className="mt-3 space-y-3">
                    {relatedPublications.slice(0, 4).map((publication) => (
                      <li key={publication.id} className="text-sm leading-snug text-ink-muted">
                        {publication.title}
                        <span className="block text-sm text-ink-faint">
                          {publication.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/publications?area=${area.slug}`}
                    className="mt-3 inline-block text-sm link-underline"
                  >
                    All {relatedPublications.length} publications
                  </Link>
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      <section className="py-14 md:py-20">
        <h2 className="heading text-3xl">Explore the research behind these areas.</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn btn-primary">
            Projects
          </Link>
          <Link href="/publications" className="btn">
            Publications
          </Link>
        </div>
      </section>
    </div>
  );
}
