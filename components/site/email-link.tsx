"use client";

import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

/// Shows the address as a normal mailto link, but only once the page is running
/// in a browser. The server sends the address base64-encoded and never as
/// readable text, so scrapers that read the raw HTML find nothing to collect,
/// while a person sees the same link and a copy button as before.
export function EmailLink({
  encoded,
  className,
  actionClassName = "action",
}: {
  encoded: string;
  className?: string;
  actionClassName?: string;
}) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [copied, setCopied] = useState(false);

  if (!ready) {
    return (
      <>
        <span aria-hidden="true" className="inline-block min-h-6" />
        <noscript>
          <span className="text-sm">Turn on JavaScript to see the email address.</span>
        </noscript>
      </>
    );
  }

  const email = atob(encoded);

  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
      <a href={`mailto:${email}`} className={className}>
        {email}
      </a>
      <button
        type="button"
        className={actionClassName}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Copied" : "Copy address"}
      </button>
    </span>
  );
}
