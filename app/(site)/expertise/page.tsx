import Link from "next/link";
import { PageHeader, Paragraphs } from "@/components/site/section";
import {
  getExpertiseAreas,
  getPageContent,
  getProjects,
  getPublications,
  pageMetadata,
} from "@/lib/content";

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
            className="grid gap-12 border-b border-line py-18 md:grid-cols-[1fr_1.8fr]"
          >
            <div>
              <h2 className="heading text-3xl md:text-4xl">{area.title}</h2>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-muted">
                {area.lead}
              </p>
              {related.length > 0 ? (
                <div className="mt-10">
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
                <div className="mt-10">
                  <p className="label-section">Selected publications</p>
                  <ul className="mt-3 space-y-3">
                    {relatedPublications.slice(0, 4).map((publication) => (
                      <li key={publication.id} className="text-sm leading-snug text-ink-muted">
                        {publication.title}
                        <span className="block text-xs text-ink-faint">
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
            <Paragraphs text={area.body} />
          </section>
        );
      })}

      <section className="py-20">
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
