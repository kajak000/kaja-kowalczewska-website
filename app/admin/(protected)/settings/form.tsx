"use client";

import { useActionState } from "react";
import {
  RichArea,
  ErrorText,
  Field,
  Submit,
  Text,
  Upload,
} from "@/components/admin/fields";
import {
  saveSettings,
  changePasswordAction,
  type FormState,
} from "./actions";

type Settings = {
  displayName: string;
  tagline: string;
  email: string;
  orcidUrl: string | null;
  researchGateUrl: string | null;
  linkedInUrl: string | null;
  workingLanguages: string;
  footerText: string;
  cvPath: string | null;
  portraitPath: string | null;
  portraitAlt: string | null;
};

function Notice({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800">
      {message}
    </p>
  );
}

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, formAction] = useActionState<FormState, FormData>(saveSettings, {});

  return (
    <form action={formAction} className="space-y-8">
      <ErrorText message={state.error} />
      <Notice message={state.ok} />

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Identity</h2>
        <Field label="Display name">
          <Text name="displayName" defaultValue={settings.displayName} required />
        </Field>
        <Field label="Tagline" hint="Used after the name in browser titles.">
          <Text name="tagline" defaultValue={settings.tagline} />
        </Field>
        <Field label="Footer text">
          <RichArea blocks={false} name="footerText" defaultValue={settings.footerText} rows={3} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Contact</h2>
        <Field label="Email">
          <Text name="email" type="email" defaultValue={settings.email} />
        </Field>
        <Field label="Working languages" hint="Comma separated, in the order they should appear.">
          <Text name="workingLanguages" defaultValue={settings.workingLanguages} />
        </Field>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="ORCID URL">
            <Text name="orcidUrl" type="url" defaultValue={settings.orcidUrl ?? ""} />
          </Field>
          <Field label="ResearchGate URL">
            <Text
              name="researchGateUrl"
              type="url"
              defaultValue={settings.researchGateUrl ?? ""}
            />
          </Field>
          <Field label="LinkedIn URL">
            <Text name="linkedInUrl" type="url" defaultValue={settings.linkedInUrl ?? ""} />
          </Field>
        </div>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">Portrait</h2>
        <Upload
          name="portrait"
          current={settings.portraitPath}
          accept="image/png,image/jpeg,image/webp"
          label="Portrait photo"
          hint="Shown on the homepage and beside the About text. Large photos are resized automatically."
        />
        <Field label="Photo description" hint="Read aloud by screen readers.">
          <Text name="portraitAlt" defaultValue={settings.portraitAlt ?? ""} />
        </Field>
      </section>

      <section className="space-y-4 border border-neutral-200 bg-white p-6">
        <h2 className="text-sm font-medium">CV</h2>
        <Upload
          name="cv"
          current={settings.cvPath}
          accept="application/pdf"
          label="CV as a PDF"
          hint="Up to 4 MB. Uploading one turns on the download button on the About page."
        />
      </section>

      <Submit />
    </form>
  );
}

export function PasswordForm() {
  const [state, formAction] = useActionState<FormState, FormData>(
    changePasswordAction,
    {},
  );

  return (
    <form action={formAction} className="space-y-4 border border-neutral-200 bg-white p-6">
      <h2 className="text-sm font-medium">Change password</h2>
      <ErrorText message={state.error} />
      <Notice message={state.ok} />
      <Field label="Current password">
        <Text name="current" type="password" autoComplete="current-password" required />
      </Field>
      <Field label="New password" hint="At least 12 characters.">
        <Text name="next" type="password" autoComplete="new-password" required />
      </Field>
      <Submit>Change password</Submit>
    </form>
  );
}
