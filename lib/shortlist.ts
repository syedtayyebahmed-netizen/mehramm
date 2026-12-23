import type { SupabaseClient } from "@supabase/supabase-js";

// Counts only saved profiles that are still visible (exist in public_profiles),
// so the number matches what /shortlist renders.
export async function countVisibleSaved(supabase: SupabaseClient, savedIds: string[]): Promise<number> {
  if (savedIds.length === 0) return 0;
  const { count } = await supabase
    .from("public_profiles")
    .select("id", { count: "exact", head: true })
    .in("id", savedIds);
  return count ?? 0;
}
