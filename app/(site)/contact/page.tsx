import { EmailLink } from "@/components/site/email-link";
import { Placeholder } from "@/components/site/placeholder";
import { PageHeader, Paragraphs } from "@/components/site/section";
import { getPageContent, getSettings, pageMetadata } from "@/lib/content";

export const generateMetadata = () => pageMetadata("contact");

export default async function ContactPage() {
  const [t, settings] = await Promise.all([
    getPageContent("contact"),
    getSettings(),
  ]);

  // No photo until one is uploaded; the page then keeps its three columns.
  const photo = settings.contactPortraitPath;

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

      <div
        className={
          photo ? "grid gap-10 md:grid-cols-[2fr_1fr] md:gap-14 md:py-16" : undefined
        }
      >
        <div>
          <div
            className={`grid gap-10 md:gap-12 ${
              photo ? "sm:grid-cols-2" : "py-10 md:grid-cols-3 md:py-16"
            }`}
          >
            <section>
              <p className="label-section">Email</p>
              {t("email.note") ? (
                <p className="mt-3 text-sm text-ink-muted">{t("email.note")}</p>
              ) : null}
              {settings.email ? (
                <div className="mt-4 text-sm">
                  <EmailLink
                    encoded={Buffer.from(settings.email).toString("base64")}
                    className="link-underline"
                  />
                </div>
              ) : null}
            </section>

            <section>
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
                <p className="mt-4 text-sm text-ink-faint">
                  Profile links appear here once added in the admin.
                </p>
              )}
            </section>

            <section>
              <p className="label-section">Working languages</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                {languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className={photo ? "py-10 md:pb-0 md:pt-14" : "pb-10 md:pb-14"}>
            <Paragraphs text={t("outro")} />
          </div>
        </div>

        {photo ? (
          <Placeholder
            src={photo}
            alt={settings.contactPortraitAlt}
            aspect="aspect-[3/4]"
            className="order-first mt-10 max-w-56 self-start md:order-none md:mt-0 md:max-w-none"
          />
        ) : null}
      </div>
    </div>
  );
}
