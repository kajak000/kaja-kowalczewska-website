import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PasswordForm, SettingsForm } from "./form";

export default async function SettingsPage() {
  await requireAdmin();
  const settings = await prisma.siteSettings.findUnique({ where: { id: "settings" } });

  return (
    <>
      <AdminHeading
        title="Settings"
        description="Site-wide details, contact links, and the CV download."
      />
      <SettingsForm
        settings={
          settings ?? {
            displayName: "dr Kaja Kowalczewska",
            tagline: "",
            email: "",
            orcidUrl: null,
            researchGateUrl: null,
            linkedInUrl: null,
            workingLanguages: "",
            footerText: "",
            cvPath: null,
            portraitPath: null,
            portraitAlt: null,
          }
        }
      />
      <div className="mt-8">
        <PasswordForm />
      </div>
    </>
  );
}
