import { AdminHeading, Card } from "@/components/admin/shell";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deletePosition, savePosition } from "./actions";

export default async function PositionsAdminPage() {
  await requireAdmin();
  const positions = await prisma.position.findMany({ orderBy: { order: "asc" } });

  const input =
    "w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900";

  return (
    <>
      <AdminHeading
        title="Positions"
        description="Current appointments. These appear in the header and footer of every page."
      />

      <ul className="mb-6 space-y-3">
        {positions.map((position) => (
          <li key={position.id}>
            <Card>
              <form action={savePosition} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                <input type="hidden" name="id" value={position.id} />
                <input
                  name="title"
                  defaultValue={position.title}
                  className={input}
                  aria-label="Title"
                />
                <input
                  name="institution"
                  defaultValue={position.institution}
                  className={input}
                  aria-label="Institution"
                />
                <div className="flex gap-2">
                  <button type="submit" className="bg-neutral-900 px-3 py-2 text-sm text-white">
                    Save
                  </button>
                  <button
                    type="submit"
                    formAction={deletePosition}
                    className="border border-red-300 px-3 py-2 text-sm text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </form>
            </Card>
          </li>
        ))}
      </ul>

      <Card>
        <h2 className="mb-3 text-sm font-medium">Add a position</h2>
        <form action={savePosition} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <input name="title" placeholder="Assistant Professor" className={input} required />
          <input
            name="institution"
            placeholder="University of Wrocław"
            className={input}
            required
          />
          <button type="submit" className="bg-neutral-900 px-3 py-2 text-sm text-white">
            Add
          </button>
        </form>
      </Card>
    </>
  );
}
