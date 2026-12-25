import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession, signOut } from "@/lib/auth";

const SECTIONS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/publications", label: "Publications" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/expertise", label: "Expertise" },
  { href: "/admin/positions", label: "Positions" },
  { href: "/admin/pages", label: "Page text" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/guide", label: "Formatting guide" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  async function logout() {
    "use server";
    await signOut();
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Site admin</span>
            <Link
              href="/"
              target="_blank"
              className="text-xs text-neutral-500 underline"
            >
              View site
            </Link>
          </div>
          <div className="flex items-center gap-4 text-xs text-neutral-500">
            <span>{session.username}</span>
            <form action={logout}>
              <button type="submit" className="underline">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-6 md:py-8">
        <nav className="md:w-44 md:shrink-0">
          <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 text-sm md:mx-0 md:block md:space-y-1 md:overflow-visible md:px-0">
            {SECTIONS.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  className="block whitespace-nowrap border border-neutral-200 px-3 py-2 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 md:border-0 md:px-2 md:py-1.5"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1 pb-20">{children}</main>
      </div>
    </div>
  );
}
