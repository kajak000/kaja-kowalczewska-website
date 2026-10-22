"use client";

import { useActionState } from "react";
import {
  Area,
  AreaChecks,
  Check,
  RelationChecks,
  ErrorText,
  Field,
  RichArea,
  Select,
  Submit,
  Text,
  Upload,
} from "@/components/admin/fields";
import { LANGUAGES, PUBLICATION_TYPES } from "@/lib/constants";
import { savePublication, deletePublication, type FormState } from "../actions";

type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string | null;
  year: number;
  type: string;
  language: string;
  doi: string | null;
  url: string | null;
  openAccess: boolean;
  abstract: string | null;
  coverPath: string | null;
  coverAlt: string | null;
  spotlight: boolean;
  featured: boolean;
  published: boolean;
  expertiseAreas: { id: string }[];
  projects: { id: string }[];
};

export function PublicationForm({
  publication,
  areas,
  projects,
}: {
  publication: Publication | null;
  areas: { id: string; title: string }[];
  projects: { id: string; label: string; sub: string }[];
}) {
  const [state, formAction] = useActionState<FormState, FormData>(savePublication, {});
  const selected = publication?.expertiseAreas.map((a) => a.id) ?? [];

  return (
    <form action={formAction} className="space-y-8">
      <ErrorText message={state.error} />
      {publication ? <input type="hidden" name="id" value={publication.id} /> : null}

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <Field label="Title">
          <Area name="title" defaultValue={publication?.title ?? ""} rows={3} required />
        </Field>
        <Field label="Authors" hint="As they should appear, for example: Kowalczewska, K., Pauli, B.">
          <Text name="authors" defaultValue={publication?.authors ?? ""} required />
        </Field>
        <Field label="Venue" hint="Journal, publisher, or the book this chapter appears in.">
          <Area name="venue" defaultValue={publication?.venue ?? ""} rows={2} />
        </Field>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Year">
            <Text name="year" type="number" defaultValue={publication?.year ?? ""} required />
          </Field>
          <Field label="Type">
            <Select
              name="type"
              options={PUBLICATION_TYPES}
              defaultValue={publication?.type ?? "journal-article"}
            />
          </Field>
          <Field label="Language">
            <Select
              name="language"
              options={LANGUAGES}
              defaultValue={publication?.language ?? "EN"}
            />
          </Field>
        </div>
        <Field label="Areas of expertise" hint="Untagged entries vanish from the filters.">
          <AreaChecks areas={areas} selected={selected} />
        </Field>
        <Field
          label="Projects this came out of"
          hint="The same link can be edited from the project's own page."
        >
          <RelationChecks
            name="projectIds"
            items={projects}
            selected={publication?.projects.map((p) => p.id) ?? []}
            empty="No projects yet."
          />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Links</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="DOI" hint="Just the identifier, for example 10.1007/s10676-023-09701-1">
            <Text name="doi" defaultValue={publication?.doi ?? ""} />
          </Field>
          <Field label="Read link">
            <Text name="url" type="url" defaultValue={publication?.url ?? ""} />
          </Field>
        </div>
        <Check
          name="openAccess"
          label="Open access"
          defaultChecked={publication?.openAccess ?? false}
        />
        <Field
          label="Abstract or short description"
          hint="Shown beside the cover when this is the spotlight book. Otherwise not shown on the site."
        >
          <RichArea blocks={false} name="abstract" defaultValue={publication?.abstract ?? ""} rows={5} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Cover</h2>
        <Upload
          name="cover"
          current={publication?.coverPath}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          label="Cover image"
          hint="Only used when this is the spotlight book."
        />
        <Field label="Cover description" hint="Read aloud by screen readers.">
          <Text name="coverAlt" defaultValue={publication?.coverAlt ?? ""} />
        </Field>
      </section>

      <section className="space-y-3 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Visibility</h2>
        <Check
          name="published"
          label="Published on the site"
          defaultChecked={publication?.published ?? true}
        />
        <Check
          name="spotlight"
          label="Spotlight book: show with its cover on the homepage and at the top of Publications (only one)"
          defaultChecked={publication?.spotlight ?? false}
        />
        <Check
          name="featured"
          label="Featured on the homepage (maximum 5)"
          defaultChecked={publication?.featured ?? false}
        />
      </section>

      <div className="flex items-center gap-3">
        <Submit />
        {publication ? (
          <button
            type="submit"
            formAction={deletePublication}
            formNoValidate
            onClick={(event) => {
              if (!confirm(`Delete "${publication.title}"? This cannot be undone.`)) {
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
