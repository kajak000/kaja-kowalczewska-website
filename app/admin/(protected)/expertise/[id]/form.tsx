"use client";

import { useActionState } from "react";
import { Area, Check, ErrorText, Field, Submit, Text } from "@/components/admin/fields";
import { saveArea, type FormState } from "../actions";

type ExpertiseArea = {
  id: string;
  title: string;
  hook: string;
  cardSummary: string;
  lead: string;
  body: string;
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
        <Field label="Hook" hint="Opening line on the homepage card, usually a question.">
          <Area name="hook" defaultValue={area.hook} rows={2} />
        </Field>
        <Field label="Card summary" hint="Second line on the homepage card.">
          <Area name="cardSummary" defaultValue={area.cardSummary} rows={3} />
        </Field>
        <Field label="Lead" hint="Short framing paragraph at the top of the section.">
          <Area name="lead" defaultValue={area.lead} rows={4} />
        </Field>
        <Field label="Full text" hint="Separate paragraphs with a blank line.">
          <Area name="body" defaultValue={area.body} rows={16} />
        </Field>
        <Check name="published" label="Visible on the site" defaultChecked={area.published} />
      </section>

      <Submit />
    </form>
  );
}
