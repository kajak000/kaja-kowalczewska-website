import { Inline } from "@/components/site/rich-text";
import { LANGUAGES, label } from "@/lib/constants";
import { doiUrl } from "@/lib/citation";

type Book = {
  title: string;
  authors: string;
  venue: string | null;
  year: number;
  language: string;
  doi: string | null;
  url: string | null;
  abstract: string | null;
  coverPath: string | null;
  coverAlt: string | null;
};

/// Titles of monographs often run "Main title. Subtitle", which reads better
/// split in two than as one long heading.
function splitTitle(title: string): [string, string | null] {
  const cut = title.indexOf(". ");
  if (cut === -1) return [title, null];
  return [title.slice(0, cut), title.slice(cut + 2)];
}

/// A book shown with its cover. Used in the homepage band and as the pinned
/// entry at the top of the publications page.
export function BookSpotlight({ book, eyebrow = "Book" }: { book: Book; eyebrow?: string }) {
  const [main, subtitle] = splitTitle(book.title);
  const href = book.url || (book.doi ? doiUrl(book.doi) : null);
  const language = label(LANGUAGES, book.language);

  return (
    <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
      {book.coverPath ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={book.coverPath}
          alt={book.coverAlt || `Cover of ${main}`}
          className="w-40 rounded-sm shadow-[0_10px_30px_-12px_rgba(25,23,22,0.45)] md:w-56"
        />
      ) : null}

      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="heading mt-3 text-3xl md:text-4xl">{main}</h2>
        {subtitle ? <p className="mt-3 text-body text-ink-muted">{subtitle}</p> : null}

        <p className="meta mt-4">
          <span>{book.authors}</span>
          {book.venue ? <span>{book.venue}</span> : null}
          <span>{book.year}</span>
          {book.language !== "EN" ? <span>In {language}</span> : null}
        </p>

        {book.abstract ? (
          <p className="prose-body mt-5 whitespace-pre-line">
            <Inline text={book.abstract} />
          </p>
        ) : null}

        {href ? (
          <div className="mt-7">
            <a href={href} target="_blank" rel="noreferrer" className="btn btn-primary">
              View the book
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
