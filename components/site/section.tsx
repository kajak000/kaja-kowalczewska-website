import { Fragment } from "react";
import { Inline } from "@/components/site/rich-text";

/// Splits stored text into paragraphs at blank lines. Browsers submit textarea
/// line breaks as CRLF, so a blank line arrives as "\r\n\r\n" and a plain
/// split on "\n\n" never matches. Lines holding only spaces count as blank.
function splitParagraphs(text: string): string[] {
  return text
    .split(/\r?\n[ \t]*(?:\r?\n[ \t]*)+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line pb-5">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="heading mt-2.5 text-3xl md:text-4xl">{title}</h2>
      </div>
      {action ? <div className="shrink-0 pb-1 text-sm">{action}</div> : null}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  photo,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /// Sits right of the title, or above it on a phone.
  photo?: React.ReactNode;
}) {
  const text = (
    <>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="display mt-4 max-w-4xl text-4xl md:text-6xl">{title}</h1>
      {intro ? <Paragraphs text={intro} className="mt-6 text-body md:mt-8" /> : null}
    </>
  );

  return (
    <header className="border-b border-line pb-10 pt-10 md:pb-14 md:pt-24">
      {photo ? (
        <div className="flex flex-col gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-14">
          <div className="w-40 shrink-0 md:w-64 lg:w-72">{photo}</div>
          <div className="min-w-0">{text}</div>
        </div>
      ) : (
        text
      )}
    </header>
  );
}

/// Renders a stored text block. Blocks are separated by blank lines. A block
/// whose lines all start with "- " becomes a bulleted list, a block starting
/// with "## " becomes a subheading, and anything else is a paragraph. Inline
/// links and highlights are handled by `Inline`.
export function Paragraphs({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  if (!text.trim()) return null;
  return (
    <div className={`prose-body ${className}`}>
      {splitParagraphs(text).map((block, i) => {
        const lines = block.split(/\r?\n/).map((l) => l.trim());

        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="prose-list">
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.slice(2)} />
                </li>
              ))}
            </ul>
          );
        }

        if (lines[0].startsWith("## ")) {
          const rest = lines.slice(1).join("\n");
          return (
            <Fragment key={i}>
              <h3 className="subheading prose-subheading">
                <Inline text={lines[0].slice(3)} />
              </h3>
              {rest ? (
                <p className="whitespace-pre-line">
                  <Inline text={rest} />
                </p>
              ) : null}
            </Fragment>
          );
        }

        return (
          <p key={i} className="whitespace-pre-line">
            <Inline text={block} />
          </p>
        );
      })}
    </div>
  );
}
