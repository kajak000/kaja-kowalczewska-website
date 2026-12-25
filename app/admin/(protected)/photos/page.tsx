import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PhotoForm } from "./form";

export default async function PhotosPage() {
  await requireAdmin();
  const settings = await prisma.siteSettings.findUnique({ where: { id: "settings" } });

  return (
    <>
      <AdminHeading
        title="Photos"
        description="Your photo on each page. Upright photos work best: they are cropped to a 3:4 shape, and large files are resized automatically. Save each one separately."
      />
      <div className="space-y-8">
        <PhotoForm
          page="home"
          title="Home"
          hint="Shown at the top of the homepage."
          path={settings?.portraitPath ?? null}
          alt={settings?.portraitAlt ?? null}
        />
        <PhotoForm
          page="about"
          title="About"
          hint="Shown beside the About text. Until one is uploaded, the Home photo is used."
          path={settings?.aboutPortraitPath ?? null}
          alt={settings?.aboutPortraitAlt ?? null}
        />
        <PhotoForm
          page="contact"
          title="Contact"
          hint="Shown to the right of the page title. Until one is uploaded, the page has no photo."
          path={settings?.contactPortraitPath ?? null}
          alt={settings?.contactPortraitAlt ?? null}
        />
      </div>
    </>
  );
}
