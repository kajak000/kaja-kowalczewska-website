import { AdminHeading, Card } from "@/components/admin/shell";
import { Paragraphs } from "@/components/site/section";
import { requireAdmin } from "@/lib/auth";

/// Each example is drawn by the same code that draws the public site, so the
/// "How it looks" column cannot drift from what visitors actually see.
const EXAMPLES: { title: string; how: string; type: string }[] = [
  {
    title: "Link",
    how: "Select the words, press Link, then paste the full web address.",
    type: "Read the [full report](https://example.org) for details.",
  },
  {
    title: "Link to a page on this site",
    how: "Press Link and type the page address starting with a slash, such as /projects or /about.",
    type: "See [my projects](/projects) for more.",
  },
  {
    title: "Email link",
    how: "Press Link and type mailto: followed by the address.",
    type: "You can [write to me](mailto:name@example.org) directly.",
  },
  {
    title: "Highlight",
    how: "Select the words and press Highlight.",
    type: "My work focuses on ==autonomous weapon systems== and accountability.",
  },
  {
    title: "New paragraph",
    how: "Press Enter twice, leaving an empty line between paragraphs.",
    type: "This is the first paragraph.\n\nThis is the second one.",
  },
  {
    title: "Subheading",
    how: "Put the cursor on the line, or select the words, and press Subheading. Press it again to undo.",
    type: "## Beyond footnotes and deadlines\nOutside work I enjoy long walks.",
  },
  {
    title: "Bulleted list",
    how: "Start each line with a dash and a space. Keep the lines together, with no empty line between them.",
    type: "- First point\n- Second point\n- Third point",
  },
];

const NOTES = [
  "Subheadings, lists and paragraphs work in the text boxes that show a Subheading button. In the others, such as a hook or an abstract, only links and highlights work.",
  "Projects, Selected outputs: one output per line. Each line becomes its own row on the project page.",
  "Projects, Team: select a person's name and press Link to point to their personal page.",
  "Where a whole card is already a link, such as a project card on the homepage, links inside its text show as plain words, because a link cannot sit inside another link.",
  "Only web addresses (https://), email addresses (mailto:) and pages on this site (/…) can be linked. Anything else stays visible as plain text so it is easy to spot.",
];

export default async function GuidePage() {
  await requireAdmin();

  return (
    <>
      <AdminHeading
        title="Formatting guide"
        description="How to format text in the admin. The buttons above each text box do most of this for you; this page shows what each one produces."
      />

      <ul className="space-y-4">
        {EXAMPLES.map((example) => (
          <li key={example.title}>
            <Card>
              <h2 className="text-sm font-medium">{example.title}</h2>
              <p className="mt-1 text-sm text-neutral-600">{example.how}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-neutral-500">You type</p>
                  <pre className="mt-1.5 whitespace-pre-wrap border border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-xs leading-relaxed text-neutral-800">
                    {example.type}
                  </pre>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-neutral-500">How it looks</p>
                  <div className="mt-1.5 border border-neutral-200 bg-white px-3 py-2">
                    <Paragraphs text={example.type} />
                  </div>
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Card>
          <h2 className="text-sm font-medium">Good to know</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-neutral-600">
            {NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
