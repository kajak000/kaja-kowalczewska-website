import Link from "next/link";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/site/placeholder";
import { Inline } from "@/components/site/rich-text";
import { Paragraphs } from "@/components/site/section";
import { getProjectBySlug, getProjectBySlugWithLinks, getProjects } from "@/lib/content";
import { PROJECT_TYPES, label, yearRange } from "@/lib/constants";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

/// Detail pages get their own metadata rather than inheriting a site default.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.metaTitle || `${project.title} | dr Kaja Kowalczewska`,
    description: project.metaDescription || project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlugWithLinks(slug);
  if (!project) notFound();

  // Only the metadata Kaja actually filled in is rendered.
  const details = [
    ["Project type", label(PROJECT_TYPES, project.projectType)],
    ["Funder", project.funder],
    ["Programme", project.programme],
    ["Project reference number", project.referenceNumber],
    ["Host institution", project.hostInstitution],
    ["Secondment", project.secondment],
    ["Project lead", project.projectLead],
    ["Project period", yearRange(project.yearStart, project.yearEnd)],
    ["Total budget", project.totalBudget],
  ].filter(([, value]) => Boolean(value)) as [string, string][];

  const sections = [
    ["Research design", project.researchDesign],
    ["My role", project.role],
  ].filter(([, value]) => Boolean(value)) as [string, string][];

  return (
    <div className="container-page">
      <header className="border-b border-line pb-10 pt-10 md:pb-12 md:pt-24">
        <p className="eyebrow">{project.acronym}</p>
        <h1 className="display mt-4 max-w-4xl text-3xl md:text-4xl">{project.title}</h1>
        <Link href="/projects" className="mt-8 inline-block text-sm link-underline">
          Back to projects
        </Link>
      </header>

      <div className="grid gap-10 py-10 md:grid-cols-[2fr_1fr] md:gap-14 md:py-14">
        <div>
          <Paragraphs text={project.overview || project.summary} />

          {sections.map(([heading, body]) => (
            <section key={heading} className="mt-10 md:mt-14">
              <h2 className="label-section">{heading}</h2>
              <Paragraphs text={body} className="mt-4" />
            </section>
          ))}

          {project.team ? (
            <section className="mt-10 md:mt-14">
              <h2 className="label-section">Team</h2>
              <p className="prose-body mt-4">
                <Inline text={project.team} />
              </p>
            </section>
          ) : null}

          {/* One output per line in the admin becomes one list item here. */}
          {project.outputs ? (
            <section className="mt-10 md:mt-14">
              <h2 className="label-section">Selected outputs</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {project.outputs
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line, i) => (
                    <li key={i} className="py-4 text-sm text-ink-muted leading-relaxed">
                      <Inline text={line} />
                    </li>
                  ))}
              </ul>
            </section>
          ) : null}

          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="btn mt-10 md:mt-14"
            >
              Project website
            </a>
          ) : null}
        </div>

        <aside className="space-y-8 md:space-y-10">
          {project.imagePath ? (
            <Placeholder
              src={project.imagePath}
              alt={project.imageAlt}
              label="Image"
              aspect="aspect-[4/3]"
              fit="contain"
            />
          ) : null}

          {project.expertiseAreas.length > 0 ? (
            <div>
              <p className="label-section">Areas of expertise</p>
              <ul className="mt-3 space-y-1.5">
                {project.expertiseAreas.map((area) => (
                  <li key={area.id}>
                    <Link
                      href={`/expertise#${area.slug}`}
                      className="text-sm text-ink-muted transition-colors hover:text-rose"
                    >
                      {area.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="label-section">Project details</p>
            <dl className="mt-3 divide-y divide-line border-t border-line">
              {details.map(([term, value]) => (
                <div key={term} className="py-3">
                  <dt className="text-sm text-ink-faint">{term}</dt>
                  <dd className="mt-1 text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Linked directly to this project in the admin, not inferred. */}
          {project.publications.length > 0 ? (
            <div>
              <p className="label-section">Publications</p>
              <ul className="mt-3 space-y-4">
                {project.publications.map((publication) => (
                  <li key={publication.id}>
                    <p className="text-sm leading-snug">{publication.title}</p>
                    <p className="mt-1 text-sm text-ink-faint">
                      {publication.authors} · {publication.year}
                    </p>
                    {publication.doi || publication.url ? (
                      <a
                        href={
                          publication.doi
                            ? `https://doi.org/${publication.doi.replace(/^https?:\/\/doi\.org\//, "")}`
                            : publication.url!
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-sm link-underline"
                      >
                        Read
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
              <Link
                href="/publications"
                className="mt-4 inline-block text-sm link-underline"
              >
                All publications
              </Link>
            </div>
          ) : null}

          {project.mediaItems.length > 0 ? (
            <div>
              <p className="label-section">In the media</p>
              <ul className="mt-3 space-y-4">
                {project.mediaItems.map((item) => (
                  <li key={item.id}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm leading-snug link-underline"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <p className="text-sm leading-snug">{item.title}</p>
                    )}
                    {item.outlet ? (
                      <p className="mt-1 text-sm text-ink-faint">{item.outlet}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
