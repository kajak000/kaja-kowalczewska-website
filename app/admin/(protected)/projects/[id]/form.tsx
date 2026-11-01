"use client";

import { useActionState } from "react";
import {
  Area,
  AreaChecks,
  Check,
  RelationChecks,
  RichArea,
  ErrorText,
  Field,
  Select,
  Submit,
  Text,
  Upload,
  DeleteButton,
} from "@/components/admin/fields";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/lib/constants";
import { saveProject, deleteProject, type FormState } from "../actions";

type Project = {
  id: string;
  title: string;
  acronym: string;
  summary: string;
  projectType: string;
  yearStart: number;
  yearEnd: number | null;
  status: string;
  overview: string | null;
  researchDesign: string | null;
  role: string | null;
  team: string | null;
  outputs: string | null;
  funder: string | null;
  programme: string | null;
  referenceNumber: string | null;
  hostInstitution: string | null;
  secondment: string | null;
  projectLead: string | null;
  totalBudget: string | null;
  externalUrl: string | null;
  imagePath: string | null;
  imageAlt: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  featured: boolean;
  published: boolean;
  expertiseAreas: { id: string }[];
  publications: { id: string }[];
};

export function ProjectForm({
  project,
  areas,
  publications,
}: {
  project: Project | null;
  areas: { id: string; title: string }[];
  publications: { id: string; label: string; sub: string }[];
}) {
  const [state, formAction] = useActionState<FormState, FormData>(saveProject, {});
  const selected = project?.expertiseAreas.map((a) => a.id) ?? [];

  return (
    <form action={formAction} className="space-y-8">
      <ErrorText message={state.error} />
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Basics</h2>
        <Field label="Acronym" hint="Short label used on cards and the expertise page.">
          <Text name="acronym" defaultValue={project?.acronym ?? ""} required />
        </Field>
        <Field label="Title">
          <Text name="title" defaultValue={project?.title ?? ""} required />
        </Field>
        <Field label="Summary" hint="One or two sentences, shown on the project cards.">
          <Area name="summary" defaultValue={project?.summary ?? ""} />
        </Field>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Project type">
            <Select
              name="projectType"
              options={PROJECT_TYPES}
              defaultValue={project?.projectType ?? "academic-research"}
            />
          </Field>
          <Field label="Start year">
            <Text name="yearStart" type="number" defaultValue={project?.yearStart ?? ""} required />
          </Field>
          <Field label="End year" hint="Leave blank if ongoing.">
            <Text name="yearEnd" type="number" defaultValue={project?.yearEnd ?? ""} />
          </Field>
        </div>
        <Field label="Status">
          <Select
            name="status"
            options={PROJECT_STATUSES}
            defaultValue={project?.status ?? "ongoing"}
          />
        </Field>
        <Field label="Areas of expertise" hint="Drives the filters and the expertise page.">
          <AreaChecks areas={areas} selected={selected} />
        </Field>
        <Field
          label="Publications from this project"
          hint="The same link can be edited from the publication's own page."
        >
          <RelationChecks
            name="publicationIds"
            items={publications}
            selected={project?.publications.map((p) => p.id) ?? []}
            empty="No publications yet."
          />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Description</h2>
        <p className="text-xs text-neutral-500">
          Leave a section blank and it will not appear on the page. Separate
          paragraphs with a blank line.
        </p>
        <Field label="Overview">
          <RichArea name="overview" defaultValue={project?.overview ?? ""} rows={8} />
        </Field>
        <Field label="Research design">
          <RichArea name="researchDesign" defaultValue={project?.researchDesign ?? ""} rows={6} />
        </Field>
        <Field label="My role">
          <RichArea name="role" defaultValue={project?.role ?? ""} rows={5} />
        </Field>
        <Field
          label="Team"
          hint="Select a person's name and press Link to point to their personal page."
        >
          <RichArea blocks={false} name="team" defaultValue={project?.team ?? ""} rows={3} />
        </Field>
        <Field label="Selected outputs" hint="One output per line. Each line becomes a row on the project page.">
          <RichArea blocks={false} name="outputs" defaultValue={project?.outputs ?? ""} rows={8} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Project details</h2>
        <p className="text-xs text-neutral-500">
          Anything left blank is hidden from the sidebar on the public page.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Funder">
            <Text name="funder" defaultValue={project?.funder ?? ""} />
          </Field>
          <Field label="Programme">
            <Text name="programme" defaultValue={project?.programme ?? ""} />
          </Field>
          <Field label="Project reference number">
            <Text name="referenceNumber" defaultValue={project?.referenceNumber ?? ""} />
          </Field>
          <Field label="Host institution">
            <Text name="hostInstitution" defaultValue={project?.hostInstitution ?? ""} />
          </Field>
          <Field label="Secondment">
            <Text name="secondment" defaultValue={project?.secondment ?? ""} />
          </Field>
          <Field label="Project lead" hint="When the project is led by someone else.">
            <Text name="projectLead" defaultValue={project?.projectLead ?? ""} />
          </Field>
          <Field label="Total budget">
            <Text name="totalBudget" defaultValue={project?.totalBudget ?? ""} />
          </Field>
          <Field label="Project website">
            <Text name="externalUrl" type="url" defaultValue={project?.externalUrl ?? ""} />
          </Field>
        </div>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Image</h2>
        <Upload
          name="image"
          current={project?.imagePath}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          label="Project image"
          hint="Large photos are resized automatically. Until one is uploaded the page shows a placeholder."
        />
        <Field label="Image description" hint="Read aloud by screen readers.">
          <Text name="imageAlt" defaultValue={project?.imageAlt ?? ""} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Search engines</h2>
        <Field label="Browser title" hint="Falls back to the project title.">
          <Text name="metaTitle" defaultValue={project?.metaTitle ?? ""} />
        </Field>
        <Field label="Search description" hint="Falls back to the summary.">
          <Area name="metaDescription" defaultValue={project?.metaDescription ?? ""} rows={3} />
        </Field>
      </section>

      <section className="space-y-3 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Visibility</h2>
        <Check
          name="published"
          label="Published on the site"
          defaultChecked={project?.published ?? true}
        />
        <Check
          name="featured"
          label="Featured on the homepage (maximum 3)"
          defaultChecked={project?.featured ?? false}
        />
      </section>

      <div className="flex items-center gap-3">
        <Submit />
        {project ? (
          <button
            type="submit"
            formAction={deleteProject}
            formNoValidate
            onClick={(event) => {
              if (!confirm(`Delete "${project.acronym}"? This cannot be undone.`)) {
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
