"use client";

import { useRouter, useSearchParams } from "next/navigation";

/// Compact dropdown replacing the old row of type chips.
export function TypeFilter({
  options,
}: {
  options: { value: string; label: string }[];
}) {
  const router = useRouter();
  const params = useSearchParams();
  const current = params.get("type") ?? "";

  return (
    <label className="flex items-center gap-2 text-sm text-ink-faint">
      <span>Type</span>
      <select
        value={current}
        onChange={(event) => {
          const next = new URLSearchParams(params.toString());
          if (event.target.value) next.set("type", event.target.value);
          else next.delete("type");
          const query = next.toString();
          router.push(query ? `/publications?${query}` : "/publications");
        }}
        className="border-b border-line bg-transparent py-1 text-sm text-ink outline-none focus:border-rose"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
