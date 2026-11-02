"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { formatBytes, resizeImage } from "@/components/admin/resize-image";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-neutral-800">{label}</span>
      {hint ? <span className="mt-0.5 block text-xs text-neutral-500">{hint}</span> : null}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputClass =
  "w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900";

export function Text(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputClass} />;
}

export function Area(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${inputClass} min-h-28 leading-relaxed`} />;
}

/// Turns the selection, or the line the cursor is on, into a "## " subheading.
/// A subheading only counts at the start of a block, so a blank line is added
/// before it and a line break after it when they are missing. Used on a line
/// that is already a subheading, it turns it back into plain text.
export function subheadingEdit(value: string, start: number, end: number) {
  if (start === end) {
    start = value.lastIndexOf("\n", start - 1) + 1;
    const lineEnd = value.indexOf("\n", end);
    end = lineEnd === -1 ? value.length : lineEnd;
  }
  // Take in the spaces either side so the heading does not carry them.
  while (start > 0 && value[start - 1] === " ") start--;
  while (end < value.length && value[end] === " ") end++;

  const selected = value.slice(start, end).replace(/\s+/g, " ").trim();
  if (selected.startsWith("## ")) return { text: selected.slice(3), start, end };

  const before = value.slice(0, start);
  const after = value.slice(end);
  const lead =
    before === "" || /\n[ \t]*\n$/.test(before) ? "" : before.endsWith("\n") ? "\n" : "\n\n";
  const tail = after === "" || after.startsWith("\n") ? "" : "\n";
  return { text: `${lead}## ${selected || "Subheading"}${tail}`, start, end };
}

/// Textarea for text that is shown on the public site, with buttons for the
/// marks the site understands: links, highlights and, in longer text,
/// subheadings. The buttons wrap whatever is selected, so nobody has to
/// remember the symbols.
export function RichArea({
  blocks = true,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { blocks?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function wrap(before: string, after: string, fallback: string, urlPrompt?: string) {
    const el = ref.current;
    if (!el) return;
    const selected = el.value.slice(el.selectionStart, el.selectionEnd) || fallback;
    let closing = after;
    if (urlPrompt) {
      const url = window.prompt(urlPrompt, "https://");
      if (!url || url === "https://") return;
      closing = `](${url.trim()})`;
    }
    el.setRangeText(`${before}${selected}${closing}`, el.selectionStart, el.selectionEnd, "end");
    el.focus();
  }

  function subheading() {
    const el = ref.current;
    if (!el) return;
    const edit = subheadingEdit(el.value, el.selectionStart, el.selectionEnd);
    el.setRangeText(edit.text, edit.start, edit.end, "end");
    el.focus();
  }

  const button =
    "border border-neutral-300 bg-white px-2.5 py-1 text-xs text-neutral-800 hover:bg-neutral-50";

  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={button}
          onClick={() => wrap("[", "", "link text", "Where should the link go? Paste the full web address.")}
        >
          Link
        </button>
        <button type="button" className={button} onClick={() => wrap("==", "==", "highlighted text")}>
          Highlight
        </button>
        {blocks ? (
          <button type="button" className={button} onClick={subheading}>
            Subheading
          </button>
        ) : null}
        <span className="text-xs text-neutral-500">
          Select some text first, then press a button.
          {blocks
            ? " Press Enter twice for a new paragraph. Start a line with “- ” for a bullet."
            : ""}{" "}
          <a href="/admin/guide" target="_blank" className="underline">
            Formatting guide
          </a>
        </span>
      </div>
      <textarea
        ref={ref}
        {...props}
        className={`${inputClass} min-h-28 leading-relaxed`}
      />
    </div>
  );
}

export function Select({
  options,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: Record<string, string>;
}) {
  return (
    <select {...props} className={inputClass}>
      {Object.entries(options).map(([value, text]) => (
        <option key={value} value={value}>
          {text}
        </option>
      ))}
    </select>
  );
}

export function Check({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2 text-sm text-neutral-800">
      <input type="checkbox" {...props} className="size-4 accent-neutral-900" />
      {label}
    </label>
  );
}

/// Expertise tags. Every project and publication should carry at least one.
export function AreaChecks({
  areas,
  selected,
  name = "areaIds",
}: {
  areas: { id: string; title: string }[];
  selected: string[];
  name?: string;
}) {
  return (
    <div className="space-y-2 border border-neutral-300 bg-white p-3">
      {areas.map((area) => (
        <Check
          key={area.id}
          name={name}
          value={area.id}
          label={area.title}
          defaultChecked={selected.includes(area.id)}
        />
      ))}
    </div>
  );
}

/// Generic many-to-many picker. Used for linking projects, publications and
/// media to each other and to expertise areas. The same relation can be edited
/// from either side, so ticking a publication inside a project is identical to
/// ticking that project inside the publication.
export function RelationChecks({
  name,
  items,
  selected,
  empty = "Nothing to link yet.",
}: {
  name: string;
  items: { id: string; label: string; sub?: string }[];
  selected: string[];
  empty?: string;
}) {
  if (items.length === 0) {
    return <p className="text-sm text-neutral-500">{empty}</p>;
  }
  return (
    <div className="max-h-72 space-y-2 overflow-y-auto border border-neutral-300 bg-white p-3">
      {items.map((item) => (
        <label
          key={item.id}
          className="flex items-start gap-2 text-sm text-neutral-800"
        >
          <input
            type="checkbox"
            name={name}
            value={item.id}
            defaultChecked={selected.includes(item.id)}
            className="mt-0.5 size-4 shrink-0 accent-neutral-900"
          />
          <span>
            {item.label}
            {item.sub ? (
              <span className="block text-xs text-neutral-500">{item.sub}</span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}

export function Submit({ children = "Save" }: { children?: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-neutral-900 px-4 py-2 text-sm text-white disabled:opacity-50"
    >
      {pending ? "Saving..." : children}
    </button>
  );
}

/// Delete always names what is about to go.
export function DeleteButton({ name }: { name: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(event) => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
      className="border border-red-300 px-3 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

export function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
      {message}
    </p>
  );
}

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

/// File input that also offers a way to clear an already uploaded file.
///
/// Large photos are shrunk here in the browser rather than rejected, which
/// keeps the upload under the request size limit and keeps the public pages
/// light. Only files that cannot be resized, such as a large PDF, are refused.
export function Upload({
  name,
  current,
  accept,
  label,
  hint,
}: {
  name: string;
  current?: string | null;
  accept: string;
  label: string;
  hint?: string;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    setNotice(null);
    setProblem(null);
    if (!file) return;

    setWorking(true);
    try {
      const result = await resizeImage(file);

      if (result.file.size > MAX_UPLOAD_BYTES) {
        setProblem(
          `That file is ${formatBytes(result.file.size)} and cannot be made smaller automatically. Save it under 4 MB and choose it again.`,
        );
        input.value = "";
        return;
      }

      if (result.resized) {
        // Put the smaller file back into the input so the form submits it.
        const transfer = new DataTransfer();
        transfer.items.add(result.file);
        input.files = transfer.files;
        setNotice(
          `Resized from ${formatBytes(result.fromBytes)} to ${formatBytes(result.toBytes)}.`,
        );
      }
    } finally {
      setWorking(false);
    }
  }

  return (
    <Field label={label} hint={hint}>
      {current ? (
        <div className="mb-2 flex items-center gap-3">
          <a
            href={current}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-neutral-700 underline"
          >
            Current file
          </a>
          <Check name={`${name}Remove`} label="Remove" />
        </div>
      ) : null}
      <input
        type="file"
        name={name}
        accept={accept}
        onChange={handleChange}
        className="w-full text-sm text-neutral-700 file:mr-3 file:border file:border-neutral-300 file:bg-white file:px-3 file:py-1.5 file:text-sm"
      />
      {working ? (
        <p className="mt-2 text-sm text-neutral-500">Preparing the image...</p>
      ) : null}
      {notice ? <p className="mt-2 text-sm text-neutral-600">{notice}</p> : null}
      {problem ? <p className="mt-2 text-sm text-red-700">{problem}</p> : null}
    </Field>
  );
}
