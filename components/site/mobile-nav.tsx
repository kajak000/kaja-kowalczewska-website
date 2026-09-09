"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SiteNav, type NavItem } from "@/components/site/nav";

/// Below the medium breakpoint the seven navigation items wrap onto two lines
/// and push a quarter of the screen of chrome above every page. This collapses
/// them behind one button and drops the panel out of the sticky header.
export function MobileNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  // Remembering which route the panel was opened on closes it on navigation
  // without an effect that writes state back during the render that follows.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenedAt(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenedAt(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium text-rose md:hidden"
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true" className="flex w-4 flex-col gap-[3px]">
          <span className="h-px w-full bg-current" />
          <span className="h-px w-full bg-current" />
          <span className={`h-px w-full bg-current ${open ? "opacity-0" : ""}`} />
        </span>
      </button>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-sm md:hidden"
        >
          <SiteNav
            items={items}
            className="container-page flex flex-col divide-y divide-line py-1"
            itemClassName="flex min-h-12 items-center"
          />
        </div>
      ) : null}
    </>
  );
}
