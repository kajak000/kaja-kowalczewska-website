"use client";

import { useActionState } from "react";
import { Check, ErrorText, Field, RichArea, Submit, Text, Upload } from "@/components/admin/fields";
import { saveArea, type FormState } from "../actions";

type ExpertiseArea = {
  id: string;
  title: string;
  hook: string;
  cardSummary: string;
  lead: string;
  body: string;
  imagePath: string | null;
  imageAlt: string | null;
  published: boolean;
};

export function AreaForm({ area }: { area: ExpertiseArea }) {
  const [state, formAction] = useActionState<FormState, FormData>(saveArea, {});

  return (
    <form action={formAction} className="space-y-8">
      <ErrorText message={state.error} />
      <input type="hidden" name="id" value={area.id} />

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <Field label="Title">
          <Text name="title" defaultValue={area.title} required />
        </Field>
        <Field label="Hook" hint="Opening line, usually a question. Shown on the homepage card and under the title on the Expertise page.">
          <RichArea blocks={false} name="hook" defaultValue={area.hook} rows={2} />
        </Field>
        <Field label="Card summary" hint="Second line on the homepage card.">
          <RichArea blocks={false} name="cardSummary" defaultValue={area.cardSummary} rows={3} />
        </Field>
        <Field label="Lead" hint="Short framing paragraph at the top of the section.">
          <RichArea blocks={false} name="lead" defaultValue={area.lead} rows={4} />
        </Field>
        <Field label="Full text" hint="Separate paragraphs with a blank line.">
          <RichArea name="body" defaultValue={area.body} rows={16} />
        </Field>
        <Check name="published" label="Visible on the site" defaultChecked={area.published} />
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Graphic</h2>
        <Upload
          name="image"
          current={area.imagePath}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          label="Graphic"
          hint="Shown on the homepage card and next to the section title. Until one is uploaded, the site uses its own built-in graphic for this area. A square graphic on a white or transparent background works best."
        />
        <Field label="Image description" hint="Read aloud by screen readers.">
          <Text name="imageAlt" defaultValue={area.imageAlt ?? ""} />
        </Field>
      </section>

      <Submit />
    </form>
  );
}
