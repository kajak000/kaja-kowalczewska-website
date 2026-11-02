import Link from "next/link";
import { BookSpotlight } from "@/components/site/book-spotlight";
import { ExpertiseGraphic } from "@/components/site/expertise-graphic";
import { Placeholder } from "@/components/site/placeholder";
import { Paragraphs, SectionHeading } from "@/components/site/section";
import {
  getExpertiseAreas,
  getMediaItems,
  getPageContent,
  getProjects,
  getPublications,
  getSettings,
  getSpotlightPublication,
  pageMetadata,
} from "@/lib/content";
import { yearRange } from "@/lib/constants";
import { Inline, stripMarkup } from "@/components/site/rich-text";

export const generateMetadata = () => pageMetadata("home");

export default async function HomePage() {
  const [t, settings, areas, projects, publications, media, spotlight] = await Promise.all([
    getPageContent("home"),
    getSettings(),
    getExpertiseAreas(),
    getProjects(),
    getPublications(),
    getMediaItems(),
    getSpotlightPublication(),
  ]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  // Publications ticked "Featured" in the admin, falling back to the newest
  // when none are ticked so the section is never empty.
  const featuredPublications = publications.filter((p) => p.featured);
  const homePublications = (
    featuredPublications.length > 0 ? featuredPublications : publications
  ).slice(0, 5);
  // Every ticked logo is shown, with no cap. An entry ticked before its logo
  // file is uploaded is left out rather than shown as a grey box.
  const logos = media.filter((m) => m.featuredLogo && m.outletLogoPath);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-tint">
        <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr] md:gap-14 md:py-28">
          <div>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="display mt-5 max-w-2xl text-4xl md:text-6xl">
              {t("hero.title")}
            </h1>
            <Paragraphs text={t("hero.intro")} className="mt-6 text-body md:mt-8" />
            <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
              <Link href="/projects" className="btn btn-primary">
                Projects
              </Link>
              <Link href="/publications" className="btn">
                Publications
              </Link>
            </div>
          </div>
          <Placeholder
            src={settings.portraitPath}
            alt={settings.portraitAlt}
            label="Portrait"
            aspect="aspect-[3/4]"
            className="self-start"
          />
        </div>
      </section>

      {/* Current work */}
      {featuredProjects.length > 0 ? (
        <section className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Selected projects"
            title={t("currentWork.title", "Current work")}
            action={
              <Link href="/projects" className="link-underline">
                View all
              </Link>
            }
          />
          <ul className="mt-8 grid gap-10 md:mt-12 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <Placeholder
                    src={project.imagePath}
                    alt={project.imageAlt}
                    label="Image"
                    fit="contain"
                  />
                  <p className="eyebrow-quiet mt-5">{project.acronym}</p>
                  <h3 className="subheading mt-2 text-xl group-hover:text-rose">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {stripMarkup(project.summary)}
                  </p>
                  <p className="mt-4 text-sm text-ink-faint">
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
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Expertise"
            title={t("expertise.title", "Areas of expertise")}
            action={
              <Link href="/expertise" className="link-underline">
                View all
              </Link>
            }
          />
          <ul className="mt-8 grid gap-10 md:mt-12 md:grid-cols-3 md:divide-x md:divide-line">
            {areas.map((area, index) => (
              <li
                key={area.id}
                className={`flex flex-col ${index > 0 ? "md:pl-10" : ""}`}
              >
                <ExpertiseGraphic
                  src={area.imagePath}
                  alt={area.imageAlt}
                  slug={area.slug}
                  className="mb-5 size-28 md:size-32"
                />
                <h3 className="subheading text-xl">{area.title}</h3>
                {area.hook ? (
                  <p className="mt-4 text-body leading-relaxed text-ink">
                    <Inline text={area.hook} />
                  </p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  <Inline text={area.cardSummary} />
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
            <p className="mt-8 max-w-2xl text-sm text-ink-muted md:mt-10">
              <Inline text={t("expertise.note")} />
            </p>
          ) : null}
        </div>
      </section>

      {/* Publications */}
      <section className="container-page py-14 md:py-20">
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
          {homePublications.map((publication) => (
            <li key={publication.id} className="grid gap-2 py-7 md:grid-cols-[6rem_1fr]">
              <p className="text-sm text-ink-faint">{publication.year}</p>
              <div>
                <h3 className="subheading text-xl">{publication.title}</h3>
                <p className="mt-1.5 text-sm text-ink-faint">{publication.authors}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* The spotlight book, shown with its cover. Hidden until one is chosen
          in the admin. */}
      {spotlight ? (
        <section className="border-y border-line bg-tint">
          <div className="container-page py-14 md:py-20">
            <BookSpotlight book={spotlight} />
          </div>
        </section>
      ) : null}

      {/* Press strip, hidden until an outlet logo is marked featured. From the
          medium breakpoint every logo shares one row, each shrinking a little
          as more are added. On a phone they wrap, centred, so an odd one out
          sits in the middle rather than alone on the left. Multiply blends a
          logo's white background into the tint. */}
      {logos.length > 0 ? (
        <section className="border-y border-line bg-tint">
          <div className="container-page py-10 md:py-14">
            <p className="eyebrow">{t("media.title", "Featured in")}</p>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:flex-nowrap md:justify-between md:gap-x-10">
              {logos.map((item) => (
                <li key={item.id} className="w-[40%] sm:w-[27%] md:w-auto md:min-w-0 md:flex-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.outletLogoPath!}
                    alt={item.outlet ?? item.title}
                    className="mx-auto h-12 w-full object-contain mix-blend-multiply md:h-14"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Closing call to action. A pale panel rather than a dark one, so it
          reads as part of the page instead of a second footer. */}
      <section className="container-page pt-14 md:pt-20">
        <div className="flex flex-col gap-8 rounded-lg border border-line-teal bg-tint-teal px-6 py-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
          <div className="max-w-xl">
            <h2 className="heading text-3xl md:text-4xl">
              {t("contact.title", "Get in touch")}
            </h2>
            {t("contact.body") ? (
              <p className="mt-4 leading-relaxed text-ink-muted">
                <Inline text={t("contact.body")} />
              </p>
            ) : null}
          </div>

          <div className="shrink-0">
            <Link href="/contact" className="btn btn-primary">
              Contact
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
