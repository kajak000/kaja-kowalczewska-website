/// Citation formatting for the copy buttons on the publications page.

type Cite = {
  title: string;
  authors: string;
  venue: string | null;
  year: number;
  type: string;
  doi: string | null;
  url: string | null;
};

const BIBTEX_TYPES: Record<string, string> = {
  "journal-article": "article",
  book: "book",
  "book-chapter": "incollection",
  report: "techreport",
  "conference-paper": "inproceedings",
};

/// "Kowalczewska, K., Pauli, B." splits on the commas that separate people,
/// not on the comma inside a single name.
function splitAuthors(authors: string): string[] {
  return authors
    .split(/,\s+(?![A-Z]\.)/)
    .map((a) => a.trim())
    .filter(Boolean);
}

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi.replace(/^https?:\/\/doi\.org\//, "")}`;
}

/// A plain reference line, close to APA.
export function formatCitation(p: Cite): string {
  const parts = [`${p.authors} (${p.year}). ${p.title}.`];
  if (p.venue) parts.push(`${p.venue}.`);
  if (p.doi) parts.push(doiUrl(p.doi));
  else if (p.url) parts.push(p.url);
  return parts.join(" ");
}

export function formatBibtex(p: Cite): string {
  const authors = splitAuthors(p.authors);
  const surname =
    authors[0]?.split(",")[0]?.toLowerCase().replace(/[^a-z]/g, "") || "ref";
  const firstWord =
    p.title.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "") || "item";
  const key = `${surname}${p.year}${firstWord}`;

  const fields: [string, string | null][] = [
    ["author", authors.join(" and ")],
    ["title", p.title],
    [p.type === "journal-article" ? "journal" : "booktitle", p.venue],
    ["year", String(p.year)],
    ["doi", p.doi],
    ["url", p.doi ? doiUrl(p.doi) : p.url],
  ];

  const body = fields
    .filter(([, value]) => Boolean(value))
    .map(([name, value]) => `  ${name} = {${value}}`)
    .join(",\n");

  return `@${BIBTEX_TYPES[p.type] ?? "misc"}{${key},\n${body}\n}`;
}
