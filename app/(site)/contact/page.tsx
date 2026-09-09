import { PageHeader, Paragraphs } from "@/components/site/section";
import { getPageContent, getSettings, pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("contact");

export default async function ContactPage() {
  const [t, settings] = await Promise.all([
    getPageContent("contact"),
    getSettings(),
  ]);

  const profiles = [
    ["ORCID", settings.orcidUrl],
    ["ResearchGate", settings.researchGateUrl],
    ["LinkedIn", settings.linkedInUrl],
  ].filter(([, url]) => Boolean(url)) as [string, string][];

  const languages = settings.workingLanguages
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="container-page">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="grid gap-8 py-10 md:grid-cols-3 md:py-16">
        <section className="border-t border-line pt-6">
          <p className="label-section">Email</p>
          {t("email.note") ? (
            <p className="mt-3 text-sm text-ink-muted">{t("email.note")}</p>
          ) : null}
          {settings.email ? (
            <a
              href={`mailto:${settings.email}`}
              className="mt-4 inline-block text-sm link-underline"
            >
              {settings.email}
            </a>
          ) : null}
        </section>

        <section className="border-t border-line pt-6">
          <p className="label-section">Research profiles</p>
          {t("profiles.note") ? (
            <p className="mt-3 text-sm text-ink-muted">{t("profiles.note")}</p>
          ) : null}
          {profiles.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm">
              {profiles.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noreferrer" className="link-underline">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-ink-faint">
              Profile links appear here once added in the admin.
            </p>
          )}
        </section>

        <section className="border-t border-line pt-6">
          <p className="label-section">Working languages</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="border-t border-line py-10 md:py-14">
        <Paragraphs text={t("outro")} />
      </div>
    </div>
  );
}
