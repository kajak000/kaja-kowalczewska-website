import { Fragment } from "react";

/// Inline markup for editorial text, kept to two marks so it is easy to learn
/// and easy to write by hand in the admin:
///
///   [phrase](https://example.org)   a link on that phrase
///   ==phrase==                      a highlight
///
/// Text is never injected as HTML. Everything is built from React elements, so
/// nothing a field contains can run as markup, and links are limited to web,
/// mail and on-site addresses.

const TOKEN = /\[([^\]\n]+)\]\(([^)\s]+)\)|==([^=\n]+)==/g;

function safeHref(href: string): string | null {
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (/^(https?:|mailto:)/i.test(href)) return href;
  return null;
}

/// Renders one run of text, turning the marks above into elements.
export function Inline({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));

    const [whole, label, href, marked] = match;
    if (marked !== undefined) {
      nodes.push(
        <mark key={start} className="highlight">
          {marked}
        </mark>,
      );
    } else {
      const safe = safeHref(href);
      if (!safe) {
        // An address that is not allowed stays visible as plain text.
        nodes.push(whole);
      } else {
        const external = !safe.startsWith("/");
        // Spaces selected along with the words, as in "[my playlist ](…)",
        // are kept but moved outside the link, so the underline stops at the
        // last letter and the next word is not run into it.
        const before = label.match(/^\s*/)![0];
        const after = label.match(/\s*$/)![0];
        if (before) nodes.push(before);
        nodes.push(
          <a
            key={start}
            href={safe}
            className="link-underline"
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {label.trim()}
          </a>,
        );
        if (after) nodes.push(after);
      }
    }
    last = start + whole.length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes.map((n, i) => (typeof n === "string" ? <Fragment key={`t${i}`}>{n}</Fragment> : n))}</>;
}

/// The same text with the marks removed. Used where the text sits inside a
/// card that is itself a link, because a link cannot contain another link.
export function stripMarkup(text: string): string {
  return text.replace(TOKEN, (_, label, _href, marked) => label ?? marked);
}
