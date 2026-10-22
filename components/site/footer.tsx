import Link from "next/link";
import { EmailLink } from "@/components/site/email-link";
import { NAV } from "@/components/site/header";
import { getLastUpdated, getPositions, getSettings } from "@/lib/content";
import { Inline } from "@/components/site/rich-text";

export async function SiteFooter() {
  const [settings, positions, lastUpdated] = await Promise.all([
    getSettings(),
    getPositions(),
    getLastUpdated(),
  ]);

  return (
    <footer className="band-dark mt-14 md:mt-20">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3 md:gap-10 md:py-14">
        <div>
          <p
            className="text-xl"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            {settings.displayName}
          </p>
          {positions.map((p) => (
            <p key={p.id} className="mt-1.5 text-sm text-on-dark-muted">
              {p.title}, {p.institution}
            </p>
          ))}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-on-dark-muted">
            Menu
          </p>
          <ul className="mt-2 space-y-0.5 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1 text-on-dark/90 transition-colors hover:text-on-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          {settings.footerText ? (
            <p className="text-sm leading-relaxed text-on-dark-muted">
              <Inline text={settings.footerText} />
            </p>
          ) : null}
          {settings.email ? (
            <div className="mt-4 text-sm">
              <EmailLink
                encoded={Buffer.from(settings.email).toString("base64")}
                className="text-on-dark underline underline-offset-4"
                actionClassName="text-on-dark-muted transition-colors hover:text-on-dark"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="container-page flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6">
        <p className="text-sm text-on-dark-muted">
          © {new Date().getFullYear()} {settings.displayName}
        </p>
        {lastUpdated ? (
          <p className="text-sm text-on-dark-muted">
            Last updated{" "}
            {lastUpdated.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
