import Link from "next/link";
import { SiteNav, type NavItem } from "@/components/site/nav";
import { getPositions, getSettings } from "@/lib/content";

export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/expertise", label: "Expertise" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/media", label: "Media" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const [settings, positions] = await Promise.all([getSettings(), getPositions()]);

  return (
    <header className="z-40 border-b border-line bg-paper/95 backdrop-blur md:sticky md:top-0">
      <div className="container-page flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="heading text-2xl">
            {settings.displayName}
          </Link>
          {positions.length > 0 ? (
            <ul className="mt-1.5 space-y-0.5">
              {positions.map((p) => (
                <li key={p.id} className="text-[0.8125rem] text-ink-muted">
                  {p.title} at {p.institution}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <nav>
          <SiteNav items={NAV} className="flex flex-wrap gap-x-7 gap-y-2" />
        </nav>
      </div>
    </header>
  );
}
