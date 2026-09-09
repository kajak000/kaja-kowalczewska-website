import { notFound } from "next/navigation";
import { AdminHeading } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AreaForm } from "./form";

export default async function AreaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const area = await prisma.expertiseArea.findUnique({ where: { id } });
  if (!area) notFound();

  return (
    <>
      <AdminHeading title={area.title} />
      <AreaForm area={area} />
    </>
  );
}
