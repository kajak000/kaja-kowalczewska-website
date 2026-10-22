/// Graphic for an expertise area, shown square and uncropped. Works best as a
/// transparent PNG or SVG so it sits cleanly on any background. Renders nothing
/// until a graphic has been uploaded.
export function ExpertiseGraphic({
  src,
  alt,
  className = "",
}: {
  src?: string | null;
  alt?: string | null;
  className?: string;
}) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt ?? ""}
      className={`aspect-square object-contain ${className}`}
    />
  );
}
