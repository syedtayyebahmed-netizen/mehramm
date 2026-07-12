"use server";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const NEXT_STATUS = { approved: "verified", rejected: "rejected", flagged: "pending_review" } as const;

export async function decideVerification(profileId: string, decision: "approved" | "rejected" | "flagged", note: string) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("unauthorized");
  await supabase.from("verification_reviews").insert({ profile_id: profileId, reviewer_id: user.id, decision, note: note || null });
  await supabase.from("profiles").update({ status: NEXT_STATUS[decision] }).eq("id", profileId);
  revalidatePath("/admin/verification");
}
