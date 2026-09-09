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
    <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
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
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="border-b border-line pb-14 pt-16 md:pt-24">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="display mt-4 max-w-4xl text-4xl md:text-6xl">{title}</h1>
      {intro ? (
        <div className="prose-body mt-8 text-[1.0625rem]">
          {intro.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      ) : null}
    </header>
  );
}

/// Renders a stored text block whose paragraphs are separated by blank lines.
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
      {text.split("\n\n").map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
