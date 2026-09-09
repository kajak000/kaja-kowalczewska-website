"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

/// The current section is marked in the deep teal used by headings, everything
/// else in the rose used for links throughout the site.
export function SiteNav({
  items,
  className = "",
  itemClassName = "",
}: {
  items: NavItem[];
  className?: string;
  /// Applied to each link, so the same list can render as the inline desktop
  /// row or as the stacked panel behind the mobile menu button.
  itemClassName?: string;
}) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {items.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`text-[0.9375rem] font-medium transition-colors ${
                active ? "text-teal" : "text-rose hover:text-plum"
              } ${itemClassName}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
