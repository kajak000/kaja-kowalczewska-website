import Link from "next/link";

export function AdminHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-neutral-200 pb-4">
      <div>
        <h1 className="text-lg font-medium">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-neutral-500">{description}</p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="shrink-0 bg-neutral-900 px-3 py-2 text-sm text-white"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return <div className="border border-neutral-200 bg-white p-4 md:p-6">{children}</div>;
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-neutral-300 px-1.5 py-0.5 text-[11px] uppercase tracking-wide text-neutral-500">
      {children}
    </span>
  );
}

export function Warning({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      {children}
    </div>
  );
}
