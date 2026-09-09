import Link from "next/link";
import { Placeholder } from "@/components/site/placeholder";
import { Paragraphs, SectionHeading } from "@/components/site/section";
import {
  getExpertiseAreas,
  getMediaItems,
  getPageContent,
  getProjects,
  getPublications,
  getSettings,
  pageMetadata,
} from "@/lib/content";
import { yearRange } from "@/lib/constants";

export const generateMetadata = () => pageMetadata("home");

export default async function HomePage() {
  const [t, settings, areas, projects, publications, media] = await Promise.all([
    getPageContent("home"),
    getSettings(),
    getExpertiseAreas(),
    getProjects(),
    getPublications(),
    getMediaItems(),
  ]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const recentPublications = publications.slice(0, 5);
  const logos = media.filter((m) => m.featuredLogo).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-tint">
        <div className="container-page grid gap-14 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display mt-5 max-w-2xl text-4xl md:text-5xl lg:text-[3.5rem]">
              {t("hero.title")}
            </h1>
            <Paragraphs text={t("hero.intro")} className="mt-8 text-[1.0625rem]" />
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">
                Projects
              </Link>
              <Link href="/publications" className="btn">
                Publications
              </Link>
            </div>
          </div>
          <Placeholder label="Portrait" aspect="aspect-[3/4]" className="self-start" />
        </div>
      </section>

      {/* Current work */}
      {featuredProjects.length > 0 ? (
        <section className="container-page py-20">
          <SectionHeading
            eyebrow="Selected projects"
            title={t("currentWork.title", "Current work")}
            action={
              <Link href="/projects" className="link-underline">
                View all
              </Link>
            }
          />
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <Placeholder
                    src={project.imagePath}
                    alt={project.imageAlt}
                    label="Image"
                  />
                  <p className="eyebrow-quiet mt-5">{project.acronym}</p>
                  <h3 className="subheading mt-2 text-xl group-hover:text-rose">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-xs text-ink-faint">
                    {yearRange(project.yearStart, project.yearEnd)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Expertise */}
      <section className="border-y border-line">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Expertise"
            title={t("expertise.title", "Areas of expertise")}
            action={
              <Link href="/expertise" className="link-underline">
                View all
              </Link>
            }
          />
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:divide-x md:divide-line">
            {areas.map((area, index) => (
              <li
                key={area.id}
                className={`flex flex-col ${index > 0 ? "md:pl-10" : ""}`}
              >
                <h3 className="subheading text-xl">{area.title}</h3>
                {area.hook ? (
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink">
                    {area.hook}
                  </p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {area.cardSummary}
                </p>
                <Link
                  href={`/expertise#${area.slug}`}
                  className="link-underline mt-6 inline-block self-start text-sm"
                >
                  Read more
                </Link>
              </li>
            ))}
          </ul>
          {t("expertise.note") ? (
            <p className="mt-10 max-w-2xl text-sm text-ink-muted">
              {t("expertise.note")}
            </p>
          ) : null}
        </div>
      </section>

      {/* Publications */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Publications"
          title={t("publications.title", "Recent publications")}
          action={
            <Link href="/publications" className="link-underline">
              View all
            </Link>
          }
        />
        <ul className="mt-2 divide-y divide-line">
          {recentPublications.map((publication) => (
            <li key={publication.id} className="grid gap-2 py-7 md:grid-cols-[6rem_1fr]">
              <p className="text-sm text-ink-faint">{publication.year}</p>
              <div>
                <h3 className="subheading text-lg">{publication.title}</h3>
                <p className="mt-1.5 text-sm text-ink-faint">{publication.authors}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Press strip, hidden until an outlet logo is marked featured. */}
      {logos.length > 0 ? (
        <section className="border-y border-line bg-tint">
          <div className="container-page py-14">
            <p className="eyebrow">{t("media.title", "Featured in")}</p>
            <ul className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-5">
              {logos.map((item) => (
                <li key={item.id}>
                  <Placeholder
                    src={item.outletLogoPath}
                    alt={item.outlet}
                    label="Logo"
                    aspect="aspect-[3/1]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Closing call to action. A contained panel rather than a full-bleed
          band, so it does not read as a second footer. */}
      <section className="container-page pt-20">
        <div className="band-dark flex flex-col gap-8 rounded-lg px-8 py-12 md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
          <div className="max-w-xl">
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            >
              {t("contact.title", "Get in touch")}
            </h2>
            {t("contact.body") ? (
              <p className="mt-4 leading-relaxed text-on-dark-muted">
                {t("contact.body")}
              </p>
            ) : null}
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/contact" className="btn btn-on-dark">
              Contact
            </Link>
            {settings.email ? (
              <a href={`mailto:${settings.email}`} className="btn btn-on-dark">
                {settings.email}
              </a>
            ) : null}
          </div>
        </div>
      </section>

    </>
  );
}
