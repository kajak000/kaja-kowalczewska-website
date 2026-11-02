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

/// "01", "02", "03": the areas are read as chapters of one page.
const number = (index: number) => String(index + 1).padStart(2, "0");

export default async function ExpertisePage() {
  const [t, areas, projects, publications] = await Promise.all([
    getPageContent("expertise"),
    getExpertiseAreas(),
    getProjects(),
    getPublications(),
  ]);

  return (
    <>
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

        {/* A visual index of the three areas, so the long page can be taken in
            at a glance and each chapter reached in one tap. */}
        <nav aria-label="Areas of expertise" className="py-8 md:py-10">
          <ul className="grid gap-4 md:grid-cols-3 md:gap-8">
            {areas.map((area, index) => (
              <li key={area.id}>
                <a href={`#${area.slug}`} className="group flex items-center gap-4">
                  <ExpertiseGraphic
                    src={area.imagePath}
                    alt=""
                    slug={area.slug}
                    className="size-14 shrink-0 md:size-16"
                  />
                  <span>
                    <span className="eyebrow-quiet block">{number(index)}</span>
                    <span className="subheading mt-0.5 block text-xl transition-colors group-hover:text-rose">
                      {area.title}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {areas.map((area, index) => {
        // Related projects come from the shared tag, so this list maintains
        // itself as projects are added in the admin.
        const related = projects.filter((p) =>
          p.expertiseAreas.some((a) => a.id === area.id),
        );
        const relatedPublications = publications.filter((p) =>
          p.expertiseAreas.some((a) => a.id === area.id),
        );

        // Every other area sits on the tint, so the three read as separate
        // chapters rather than one continuous wall of text.
        return (
          <section
            key={area.id}
            id={area.slug}
            className={`border-t border-line ${index % 2 === 1 ? "bg-tint" : ""}`}
          >
            <div className="container-page py-12 md:py-18">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
                <ExpertiseGraphic
                  src={area.imagePath}
                  alt={area.imageAlt}
                  slug={area.slug}
                  className="size-24 shrink-0 md:size-36"
                />
                <div className="max-w-3xl">
                  <p className="eyebrow">{number(index)}</p>
                  <h2 className="heading mt-2.5 text-3xl md:text-4xl">{area.title}</h2>
                  {area.hook ? (
                    <p className="subheading mt-4 text-xl font-normal text-ink-muted">
                      <Inline text={area.hook} />
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Three grid items rather than two columns of markup, so that a
                  stacked phone reads the lead, the essay, then the related
                  lists, instead of burying the essay under two link lists. */}
              <div className="mt-10 grid gap-8 border-t border-line pt-10 md:mt-14 md:grid-cols-[1fr_1.8fr] md:gap-12 md:pt-14">
                {area.lead ? (
                  <p className="text-body leading-relaxed text-ink md:col-start-1 md:row-start-1">
                    <Inline text={area.lead} />
                  </p>
                ) : null}

                <Paragraphs
                  text={area.body}
                  className="md:col-start-2 md:row-start-1 md:row-span-2"
                />

                <div className="space-y-10 md:col-start-1 md:row-start-2">
                  {related.length > 0 ? (
                    <div>
                      <p className="label-section">Related projects</p>
                      <ul className="mt-3 space-y-3">
                        {related.map((project) => (
                          <li key={project.id}>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="group block text-sm leading-snug"
                            >
                              <span className="font-medium text-ink transition-colors group-hover:text-rose">
                                {project.acronym}
                              </span>
                              <span className="block text-ink-faint">{project.title}</span>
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
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line">
        <div className="container-page py-14 md:py-20">
          <h2 className="heading text-3xl">Explore the research behind these areas.</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">
              Projects
            </Link>
            <Link href="/publications" className="btn">
              Publications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
