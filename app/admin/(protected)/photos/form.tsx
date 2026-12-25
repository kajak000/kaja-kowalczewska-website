"use client";

import { useActionState } from "react";
import { ErrorText, Field, Submit, Text, Upload } from "@/components/admin/fields";
import { savePhoto, type FormState } from "./actions";

export function PhotoForm({
  page,
  title,
  hint,
  path,
  alt,
}: {
  page: "home" | "about" | "contact";
  title: string;
  hint: string;
  path: string | null;
  alt: string | null;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(savePhoto, {});

  return (
    <form action={formAction} className="border border-neutral-200 bg-white p-6">
      <input type="hidden" name="page" value={page} />
      <h2 className="text-sm font-medium">{title}</h2>

      <div className="mt-4 flex flex-col gap-6 sm:flex-row">
        {/* Same shape and crop as the public page, so the preview is honest
            about what will be cut off. */}
        {path ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={path}
            alt=""
            className="aspect-[3/4] w-32 shrink-0 self-start border border-neutral-200 object-cover"
          />
        ) : (
          <div className="flex aspect-[3/4] w-32 shrink-0 items-center justify-center self-start border border-dashed border-neutral-300 text-xs text-neutral-500">
            No photo
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-4">
          <ErrorText message={state.error} />
          {state.ok ? (
            <p className="border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800">
              {state.ok}
            </p>
          ) : null}
          <Upload
            name="photo"
            current={path}
            accept="image/png,image/jpeg,image/webp"
            label="Photo"
            hint={hint}
          />
          <Field label="Photo description" hint="Read aloud by screen readers.">
            <Text name="alt" defaultValue={alt ?? ""} />
          </Field>
          <Submit>Save photo</Submit>
        </div>
      </div>
    </form>
  );
}
