import Link from "next/link";
import { AreaFilter } from "@/components/site/area-filter";
import { Placeholder } from "@/components/site/placeholder";
import { PageHeader } from "@/components/site/section";
import {
  getExpertiseAreas,
  getPageContent,
  getProjects,
  pageMetadata,
} from "@/lib/content";
import { PROJECT_TYPES, label, yearRange } from "@/lib/constants";
import { stripMarkup } from "@/components/site/rich-text";

export const generateMetadata = () => pageMetadata("projects");

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  const { area } = await searchParams;
  const [t, areas, allProjects] = await Promise.all([
    getPageContent("projects"),
    getExpertiseAreas(),
    getProjects(),
  ]);

  const projects = area
    ? allProjects.filter((p) => p.expertiseAreas.some((a) => a.slug === area))
    : allProjects;

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="py-8 md:py-12">
        <AreaFilter areas={areas} active={area} basePath="/projects" />
      </div>

      {projects.length === 0 ? (
        <p className="pb-24 text-sm text-ink-faint">No projects in this area yet.</p>
      ) : (
        <ul className="grid gap-10 pb-12 md:grid-cols-2 md:gap-14 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-col">
              <Link href={`/projects/${project.slug}`} className="group flex flex-col">
                <Placeholder
                  src={project.imagePath}
                  alt={project.imageAlt}
                  label="Image"
                  fit="contain"
                />
                <p className="eyebrow-quiet mt-5">{project.acronym}</p>
                <h2 className="subheading mt-2 text-xl group-hover:text-rose">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {stripMarkup(project.summary)}
                </p>
              </Link>
              <p className="meta mt-5 flex flex-wrap items-center">
                <span>{yearRange(project.yearStart, project.yearEnd)}</span>
                <span>{label(PROJECT_TYPES, project.projectType)}</span>
              </p>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-4 text-sm link-underline self-start"
              >
                View details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
