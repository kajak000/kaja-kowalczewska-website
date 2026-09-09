import Link from "next/link";

/// Filter chips driven entirely by the URL, so the lists stay server rendered
/// and remain linkable and crawlable.
export function AreaFilter({
  areas,
  active,
  basePath,
}: {
  areas: { id: string; slug: string; title: string }[];
  active?: string;
  basePath: string;
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      <li>
        <Link href={basePath} className="chip" data-active={!active}>
          All
        </Link>
      </li>
      {areas.map((area) => (
        <li key={area.id}>
          <Link
            href={`${basePath}?area=${area.slug}`}
            className="chip"
            data-active={active === area.slug}
          >
            {area.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
