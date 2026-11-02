/// Graphics drawn for the three areas, served from public/expertise and used
/// until a graphic is uploaded in the admin. Keyed by the area's slug.
const BUILT_IN = new Set([
  "autonomous-warfare",
  "digital-justice",
  "civil-society-and-justice-for-victims",
]);

/// Graphic for an expertise area, shown square and uncropped. An uploaded
/// graphic wins; otherwise the built-in one for that area is shown, and an
/// area with neither renders nothing. Works best as a transparent PNG or SVG
/// so it sits cleanly on any background.
export function ExpertiseGraphic({
  src,
  alt,
  slug,
  className = "",
}: {
  src?: string | null;
  alt?: string | null;
  slug?: string;
  className?: string;
}) {
  const url = src || (slug && BUILT_IN.has(slug) ? `/expertise/${slug}.svg` : null);
  if (!url) return null;
  // The built-in graphics are decorative: the area title sits right beside them.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={src ? (alt ?? "") : ""}
      className={`aspect-square object-contain ${className}`}
    />
  );
}
