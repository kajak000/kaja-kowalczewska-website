import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { PageKey } from "@/lib/constants";

/// Reader for the editorial prose. Returns a lookup function so a page can do
/// `t("hero.title")` without a query per field.
export const getPageContent = cache(async (page: PageKey) => {
  const fields = await prisma.pageContent.findMany({
    where: { page },
    orderBy: { order: "asc" },
  });
  const map = new Map(fields.map((f) => [f.key, f.value]));
  return (key: string, fallback = "") => map.get(key)?.trim() || fallback;
});

export const getSettings = cache(async () => {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "settings" },
  });
  return (
    settings ?? {
      id: "settings",
      displayName: "dr Kaja Kowalczewska",
      tagline: "",
      email: "",
      orcidUrl: null,
      researchGateUrl: null,
      linkedInUrl: null,
      workingLanguages: "",
      portraitPath: null,
      portraitAlt: null,
      aboutPortraitPath: null,
      aboutPortraitAlt: null,
      contactPortraitPath: null,
      contactPortraitAlt: null,
      cvPath: null,
      footerText: "",
      updatedAt: new Date(),
    }
  );
});

export const getPositions = cache(() =>
  prisma.position.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  }),
);

export const getExpertiseAreas = cache(() =>
  prisma.expertiseArea.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  }),
);

export const getProjects = cache(() =>
  prisma.project.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
    include: { expertiseAreas: { orderBy: { order: "asc" } } },
  }),
);

/// Projects with everything linked to them, for the project detail page.
export const getProjectBySlugWithLinks = cache((slug: string) =>
  prisma.project.findFirst({
    where: { slug, published: true },
    include: {
      expertiseAreas: { orderBy: { order: "asc" } },
      publications: {
        where: { published: true },
        orderBy: [{ year: "desc" }, { order: "asc" }],
      },
      mediaItems: {
        where: { published: true },
        orderBy: { date: "desc" },
      },
    },
  }),
);

export const getPublications = cache(() =>
  prisma.publication.findMany({
    where: { published: true },
    orderBy: [{ year: "desc" }, { order: "asc" }],
    include: {
      expertiseAreas: { orderBy: { order: "asc" } },
      projects: { where: { published: true }, orderBy: { order: "asc" } },
    },
  }),
);

/// The one publication marked as the spotlight, shown with its cover.
export const getSpotlightPublication = cache(() =>
  prisma.publication.findFirst({
    where: { published: true, spotlight: true },
  }),
);

export const getMediaItems = cache(() =>
  prisma.mediaItem.findMany({
    where: { published: true },
    orderBy: [{ date: "desc" }, { order: "asc" }],
    include: {
      expertiseAreas: { orderBy: { order: "asc" } },
      projects: { where: { published: true }, orderBy: { order: "asc" } },
    },
  }),
);

export const getProjectBySlug = cache((slug: string) =>
  prisma.project.findFirst({
    where: { slug, published: true },
    include: { expertiseAreas: { orderBy: { order: "asc" } } },
  }),
);

/// Publications tagged with any of the given expertise areas.
export const getPublicationsForAreas = cache((areaIds: string[]) =>
  prisma.publication.findMany({
    where: { published: true, expertiseAreas: { some: { id: { in: areaIds } } } },
    orderBy: [{ year: "desc" }, { order: "asc" }],
  }),
);

/// Builds Next metadata from the page's own editable meta fields.
export async function pageMetadata(page: PageKey) {
  const t = await getPageContent(page);
  const settings = await getSettings();
  const title = t("meta.title", settings.displayName);
  const description = t("meta.description");
  return description ? { title, description } : { title };
}

/// Most recent change to any published content, shown in the footer so the
/// site visibly signals that it is maintained.
export const getLastUpdated = cache(async () => {
  const [project, publication, media, area, page] = await Promise.all([
    prisma.project.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
    prisma.publication.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
    prisma.mediaItem.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
    prisma.expertiseArea.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
    prisma.pageContent.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
  ]);

  const dates = [project, publication, media, area, page]
    .map((row) => row?.updatedAt)
    .filter((d): d is Date => Boolean(d));

  if (dates.length === 0) return null;
  return new Date(Math.max(...dates.map((d) => d.getTime())));
});
