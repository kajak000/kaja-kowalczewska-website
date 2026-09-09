/// Fixed vocabularies. Kept as plain objects rather than database enums so the
/// schema stays portable between SQLite and Postgres.

export const PROJECT_TYPES = {
  "academic-research": "Academic research project",
  "applied-policy": "Applied legal and policy research",
  "civil-society": "Civil society and public engagement project",
} as const;

export const PROJECT_STATUSES = {
  ongoing: "Ongoing",
  completed: "Completed",
} as const;

export const PUBLICATION_TYPES = {
  "journal-article": "Journal article",
  book: "Book",
  "book-chapter": "Book chapter",
  report: "Report",
  "conference-paper": "Conference paper",
} as const;

export const MEDIA_TYPES = {
  "press-mention": "Press mention",
  interview: "Interview",
  podcast: "Podcast",
  panel: "Panel",
  lecture: "Lecture",
} as const;

export const LANGUAGES = {
  EN: "English",
  PL: "Polish",
  FR: "French",
} as const;

export const PAGES = [
  "home",
  "expertise",
  "projects",
  "publications",
  "media",
  "about",
  "contact",
] as const;

export type PageKey = (typeof PAGES)[number];

export function label(
  map: Record<string, string>,
  key: string | null | undefined,
): string {
  if (!key) return "";
  return map[key] ?? key;
}

/** "2025–2029", "2025–", or "2025" */
export function yearRange(start: number, end: number | null): string {
  if (end === null) return `${start}–`;
  if (end === start) return String(start);
  return `${start}–${end}`;
}
