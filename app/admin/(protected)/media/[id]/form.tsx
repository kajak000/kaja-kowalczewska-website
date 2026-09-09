"use client";

import { useActionState } from "react";
import {
  Area,
  AreaChecks,
  Check,
  RelationChecks,
  ErrorText,
  Field,
  Select,
  Submit,
  Text,
  Upload,
} from "@/components/admin/fields";
import { LANGUAGES, MEDIA_TYPES } from "@/lib/constants";
import { saveMediaItem, deleteMediaItem, type FormState } from "../actions";

type MediaItem = {
  id: string;
  title: string;
  description: string | null;
  url: string | null;
  imagePath: string | null;
  imageAlt: string | null;
  outlet: string | null;
  date: Date;
  type: string;
  language: string;
  outletLogoPath: string | null;
  featuredLogo: boolean;
  published: boolean;
  expertiseAreas: { id: string }[];
  projects: { id: string }[];
};

export function MediaForm({
  item,
  areas,
  projects,
}: {
  item: MediaItem | null;
  areas: { id: string; title: string }[];
  projects: { id: string; label: string; sub: string }[];
}) {
  const [state, formAction] = useActionState<FormState, FormData>(saveMediaItem, {});
  const dateValue = (item ? item.date : new Date()).toISOString().slice(0, 10);

  return (
    <form action={formAction} className="space-y-8">
      <ErrorText message={state.error} />
      {item ? <input type="hidden" name="id" value={item.id} /> : null}

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">The news item</h2>
        <p className="text-xs text-neutral-500">
          An image, a title, a short description and a link to the piece.
        </p>
        <Upload
          name="image"
          current={item?.imagePath}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          label="Image"
          hint="A screenshot or photo from the piece. Large ones are resized automatically. A placeholder shows until one is added."
        />
        <Field label="Image description" hint="Read aloud by screen readers.">
          <Text name="imageAlt" defaultValue={item?.imageAlt ?? ""} />
        </Field>
        <Field label="Title">
          <Area name="title" defaultValue={item?.title ?? ""} rows={2} required />
        </Field>
        <Field label="Description" hint="A sentence or two about the piece.">
          <Area name="description" defaultValue={item?.description ?? ""} rows={4} />
        </Field>
        <Field label="Link" hint="Opens in a new tab. The whole card becomes clickable.">
          <Text name="url" type="url" defaultValue={item?.url ?? ""} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Outlet" hint="Optional. The publication, broadcaster or host.">
            <Text name="outlet" defaultValue={item?.outlet ?? ""} />
          </Field>
          <Field label="Date" hint="Newest items appear first.">
            <Text name="date" type="date" defaultValue={dateValue} />
          </Field>
          <Field label="Type">
            <Select
              name="type"
              options={MEDIA_TYPES}
              defaultValue={item?.type ?? "press-mention"}
            />
          </Field>
          <Field label="Language">
            <Select name="language" options={LANGUAGES} defaultValue={item?.language ?? "EN"} />
          </Field>
        </div>
        <Field label="Areas of expertise" hint="Lets visitors filter the media page by area.">
          <AreaChecks areas={areas} selected={item?.expertiseAreas.map((a) => a.id) ?? []} />
        </Field>
        <Field label="Related projects" hint="Shows this item on the project's page.">
          <RelationChecks
            name="projectIds"
            items={projects}
            selected={item?.projects.map((p) => p.id) ?? []}
            empty="No projects yet."
          />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Homepage press strip</h2>
        <p className="text-xs text-neutral-500">
          Optional and separate from the image above. Add an outlet logo here to
          show it in the row of logos on the homepage.
        </p>
        <Upload
          name="outletLogo"
          current={item?.outletLogoPath}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          label="Outlet logo"
          hint="An SVG or transparent PNG works best."
        />
        <Check
          name="featuredLogo"
          label="Show this logo on the homepage"
          defaultChecked={item?.featuredLogo ?? false}
        />
      </section>

      <section className="space-y-3 border border-neutral-200 bg-white p-6">
        <Check
          name="published"
          label="Published on the site"
          defaultChecked={item?.published ?? true}
        />
      </section>

      <div className="flex items-center gap-3">
        <Submit />
        {item ? (
          <button
            type="submit"
            formAction={deleteMediaItem}
            formNoValidate
            onClick={(event) => {
              if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) {
                event.preventDefault();
              }
            }}
            className="border border-red-300 px-3 py-2 text-sm text-red-700 hover:bg-red-50"
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
