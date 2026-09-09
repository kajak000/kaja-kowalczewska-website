"use client";

import { useActionState } from "react";
import { ErrorText, Field, Submit, Text } from "@/components/admin/fields";
import { loginAction, type LoginState } from "./actions";

export default function LoginPage() {
  const [state, formAction] = useActionState<LoginState, FormData>(loginAction, {});

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-lg font-medium text-neutral-900">Site admin</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Sign in to edit the website content.
        </p>

        <form action={formAction} className="mt-8 space-y-4">
          <ErrorText message={state.error} />
          <Field label="Username">
            <Text name="username" autoComplete="username" autoFocus required />
          </Field>
          <Field label="Password">
            <Text name="password" type="password" autoComplete="current-password" required />
          </Field>
          <Submit>Sign in</Submit>
        </form>
      </div>
    </div>
  );
}
