import { RichArea } from "@/components/admin/fields";
import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PAGES } from "@/lib/constants";
import { savePageContent } from "./actions";

const TITLES: Record<string, string> = {
  home: "Home",
  expertise: "Expertise",
  projects: "Projects",
  publications: "Publications",
  media: "Media",
  about: "About",
  contact: "Contact",
};

/// Short fields drawn as a single run of text, where paragraphs, lists and
/// subheadings do not apply. Every other textarea on these pages supports them.
const INLINE_ONLY = new Set(["home:expertise.note", "home:contact.body"]);

export default async function PagesAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  await requireAdmin();
  const { page: requested } = await searchParams;
  const page = PAGES.includes(requested as never) ? requested! : "home";

  const fields = await prisma.pageContent.findMany({
    where: { page },
    orderBy: { order: "asc" },
  });

  const input =
    "w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900";

  return (
    <>
      <AdminHeading
        title="Page text"
        description="Headings and introductions for each page. Lists of projects, publications and media are edited in their own sections."
      />

      <nav className="mb-6 flex flex-wrap gap-2">
        {PAGES.map((key) => (
          <a
            key={key}
            href={`/admin/pages?page=${key}`}
            className={`border px-3 py-1.5 text-sm ${
              key === page
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300 bg-white text-neutral-700"
            }`}
          >
            {TITLES[key]}
          </a>
        ))}
      </nav>

      <form action={savePageContent} className="space-y-5 border border-neutral-200 bg-white p-6">
        <input type="hidden" name="page" value={page} />
        {fields.map((field) => (
          <label key={field.id} className="block">
            <span className="block text-sm font-medium text-neutral-800">{field.label}</span>
            {field.help ? (
              <span className="mt-0.5 block text-xs text-neutral-500">{field.help}</span>
            ) : null}
            <div className="mt-1.5">
              {field.kind === "textarea" && field.key.startsWith("meta.") ? (
                <textarea
                  name={field.key}
                  defaultValue={field.value}
                  rows={3}
                  className={`${input} leading-relaxed`}
                />
              ) : field.kind === "textarea" ? (
                <RichArea
                  blocks={!INLINE_ONLY.has(`${page}:${field.key}`)}
                  name={field.key}
                  defaultValue={field.value}
                  rows={field.key.includes("body") || field.key === "intro" ? 8 : 3}
                />
              ) : (
                <input name={field.key} defaultValue={field.value} className={input} />
              )}
            </div>
          </label>
        ))}
        <button type="submit" className="bg-neutral-900 px-4 py-2 text-sm text-white">
          Save {TITLES[page]}
        </button>
      </form>
    </>
  );
}
