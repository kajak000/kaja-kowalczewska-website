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
  { href: "/admin/settings", label: "Settings" },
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
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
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

      <div className="mx-auto flex max-w-6xl gap-10 px-6 py-8">
        <nav className="w-44 shrink-0">
          <ul className="space-y-1 text-sm">
            {SECTIONS.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  className="block px-2 py-1.5 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900"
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
