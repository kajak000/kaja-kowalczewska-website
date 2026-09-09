import "server-only";
import { revalidatePath } from "next/cache";

/// The public pages are prerendered, so every admin write has to tell Next
/// which of them are now stale.
export function revalidateSite() {
  revalidatePath("/", "layout");
}
