import Link from "next/link";
import { MobileNav } from "@/components/site/mobile-nav";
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
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex items-center justify-between gap-4 py-3 md:py-5">
        <div className="min-w-0">
          <Link href="/" className="heading text-xl">
            {settings.displayName}
          </Link>
          {/* The posts are repeated in the footer, so on a phone they come out
              of the header rather than costing three lines above every page. */}
          {positions.length > 0 ? (
            <ul className="mt-1.5 hidden space-y-0.5 md:block">
              {positions.map((p) => (
                <li key={p.id} className="text-sm text-ink-muted">
                  {p.title} at {p.institution}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {/* One row, never wrapped. Below the large breakpoint the menu button
            takes over, because seven links at body size no longer fit beside
            the name and positions. */}
        <nav className="hidden shrink-0 lg:block">
          <SiteNav items={NAV} className="flex gap-x-7 whitespace-nowrap" />
        </nav>
        <MobileNav items={NAV} />
      </div>
    </header>
  );
}
