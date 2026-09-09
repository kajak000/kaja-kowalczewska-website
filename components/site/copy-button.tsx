"use client";

import { useState } from "react";

/// Copies a prepared string and confirms in place. Falls back to selecting
/// nothing rather than throwing when the clipboard is unavailable.
export function CopyButton({
  text,
  label,
  done = "Copied",
}: {
  text: string;
  label: string;
  done?: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="action"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? done : label}
    </button>
  );
}
