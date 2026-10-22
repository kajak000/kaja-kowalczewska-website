/// Citation formatting for the copy buttons on the publications page.

type Cite = {
  title: string;
  authors: string;
  venue: string | null;
  year: number;
  doi: string | null;
  url: string | null;
};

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
