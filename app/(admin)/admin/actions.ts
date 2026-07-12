"use server";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const NEXT_STATUS = { approved: "verified", rejected: "rejected", flagged: "pending_review" } as const;

export async function decideVerification(profileId: string, decision: "approved" | "rejected" | "flagged", note: string) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("unauthorized");

  // Authorize: reviewer/admin only. The DB (RLS + status guard) is the real
  // backstop, but check here too so a non-reviewer gets a clear failure rather
  // than a silent no-op.
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  if (!roles?.some((r) => r.role === "reviewer" || r.role === "admin")) throw new Error("forbidden");

  // Don't swallow write failures: if either the audit insert or the status
  // update is rejected (e.g. an RLS/guard change), surface it instead of
  // reporting a false success back to the reviewer.
  const review = await supabase.from("verification_reviews").insert({ profile_id: profileId, reviewer_id: user.id, decision, note: note || null });
  if (review.error) throw new Error(`Failed to record review: ${review.error.message}`);

  const update = await supabase.from("profiles").update({ status: NEXT_STATUS[decision] }).eq("id", profileId);
  if (update.error) throw new Error(`Failed to update status: ${update.error.message}`);

  revalidatePath("/admin/verification");
}
