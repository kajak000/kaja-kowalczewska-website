"use server";

import { requireAdmin, changePassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { resolveUpload } from "@/lib/storage";
import { revalidateSite } from "@/lib/revalidate";

export type FormState = { error?: string; ok?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const opt = (fd: FormData, key: string) => str(fd, key) || null;

export async function saveSettings(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const existing = await prisma.siteSettings.findUnique({ where: { id: "settings" } });

  const cv = await resolveUpload(
    formData.get("cv") as File | null,
    existing?.cvPath ?? null,
    formData.get("cvRemove") === "on",
    "document",
  );
  if ("error" in cv) return { error: cv.error };

  const portrait = await resolveUpload(
    formData.get("portrait") as File | null,
    existing?.portraitPath ?? null,
    formData.get("portraitRemove") === "on",
    "image",
  );
  if ("error" in portrait) return { error: portrait.error };

  const data = {
    displayName: str(formData, "displayName"),
    tagline: str(formData, "tagline"),
    email: str(formData, "email"),
    orcidUrl: opt(formData, "orcidUrl"),
    researchGateUrl: opt(formData, "researchGateUrl"),
    linkedInUrl: opt(formData, "linkedInUrl"),
    workingLanguages: str(formData, "workingLanguages"),
    footerText: str(formData, "footerText"),
    cvPath: cv.value,
    portraitPath: portrait.value,
    portraitAlt: opt(formData, "portraitAlt"),
  };

  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: data,
    create: { id: "settings", ...data },
  });

  revalidateSite();
  return { ok: "Settings saved." };
}

export async function changePasswordAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await changePassword(
    str(formData, "current"),
    str(formData, "next"),
  );
  if ("error" in result) return { error: result.error };
  return { ok: "Password changed." };
}
