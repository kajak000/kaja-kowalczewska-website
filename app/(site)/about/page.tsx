import { Placeholder } from "@/components/site/placeholder";
import { PageHeader, Paragraphs } from "@/components/site/section";
import { getPageContent, getSettings, pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("about");

export default async function AboutPage() {
  const [t, settings] = await Promise.all([
    getPageContent("about"),
    getSettings(),
  ]);

  // The homepage photo stands in until About has one of its own.
  const photo = settings.aboutPortraitPath
    ? { src: settings.aboutPortraitPath, alt: settings.aboutPortraitAlt }
    : { src: settings.portraitPath, alt: settings.portraitAlt };

  const sections = [
    ["applied.title", "applied.body"],
    ["education.title", "education.body"],
    ["awards.title", "awards.body"],
    ["teaching.title", "teaching.body"],
    ["collaborations.title", "collaborations.body"],
    ["personal.title", "personal.body"],
  ] as const;

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} />

      <div className="grid gap-10 py-10 md:grid-cols-[2fr_1fr] md:gap-14 md:py-16">
        <div>
          <Paragraphs text={t("intro")} />

          {sections.map(([titleKey, bodyKey]) => {
            const heading = t(titleKey);
            const body = t(bodyKey);
            if (!heading || !body) return null;
            return (
              <section key={titleKey} className="mt-10 md:mt-14">
                <h2 className="heading text-3xl">{heading}</h2>
                <Paragraphs text={body} className="mt-4" />
              </section>
            );
          })}
        </div>

        <aside className="order-first space-y-6 md:order-none md:space-y-8">
          <Placeholder
            src={photo.src}
            alt={photo.alt}
            label="Portrait"
            aspect="aspect-[3/4]"
            className="max-w-56 md:max-w-none"
          />
          {settings.cvPath ? (
            <a href={settings.cvPath} className="btn btn-primary w-full max-w-56 md:max-w-none" download>
              Download CV
            </a>
          ) : (
            <p className="text-sm text-ink-faint">
              CV download appears here once a PDF is uploaded in the admin.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
