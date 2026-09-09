/// Grey block standing in for an image. Renders the real image once one is
/// uploaded, so switching the site from wireframe to finished art is a matter
/// of filling in `src` from the admin, not editing any page.
export function Placeholder({
  src,
  alt,
  label = "Image",
  className = "",
  aspect = "aspect-[4/3]",
}: {
  src?: string | null;
  alt?: string | null;
  label?: string;
  className?: string;
  aspect?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt ?? ""}
        className={`${aspect} w-full rounded-lg border border-line object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`placeholder ${aspect} w-full ${className}`} aria-hidden="true">
      {label}
    </div>
  );
}
