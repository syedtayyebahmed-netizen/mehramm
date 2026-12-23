"use server";
import { createServerClient } from "@/lib/supabase/server";
import { basicDetailsSchema, familyBackgroundSchema, matchPreferencesSchema } from "@/lib/validation";
import { redirect } from "next/navigation";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { hashCnic } from "@/lib/cnic";
import { getEnv } from "@/lib/env";

export async function setAccountType(type: "self" | "guardian") {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({ account_type: type }).eq("id", user.id);
  redirect("/onboarding/basic");
}

export async function saveBasicDetails(formData: FormData) {
  const parsed = basicDetailsSchema.safeParse({
    full_name: formData.get("full_name"),
    date_of_birth: formData.get("date_of_birth"),
    gender: formData.get("gender"),
    marital_status: formData.get("marital_status"),
    city: formData.get("city"),
  });
  if (!parsed.success) redirect("/onboarding/basic?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    full_name: parsed.data.full_name,
    date_of_birth: parsed.data.date_of_birth.toISOString().slice(0, 10),
    gender: parsed.data.gender,
    marital_status: parsed.data.marital_status,
    city: parsed.data.city,
  }).eq("id", user.id);
  redirect("/onboarding/cnic");
}

export async function submitCnic(formData: FormData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const cnicNumber = String(formData.get("cnic_number") ?? "");
  const front = formData.get("front") as File | null;
  const back = formData.get("back") as File | null;
  const consent = formData.get("consent") === "on";
  if (!front || !back || !consent || front.size === 0 || back.size === 0) redirect("/onboarding/cnic?error=generic");

  let hash: string;
  try { hash = hashCnic(cnicNumber, getEnv().cnicHashSecret); }
  catch { redirect("/onboarding/cnic?error=generic"); }

  const frontPath = `${user.id}/front-${Date.now()}`;
  const backPath = `${user.id}/back-${Date.now()}`;
  const up1 = await supabase.storage.from("cnic-documents").upload(frontPath, front, { contentType: front.type });
  const up2 = await supabase.storage.from("cnic-documents").upload(backPath, back, { contentType: back.type });
  if (up1.error || up2.error) redirect("/onboarding/cnic?error=generic");

  const insert = await supabase.from("cnic_documents").insert({
    profile_id: user.id, front_path: frontPath, back_path: backPath, cnic_number_hash: hash!, consent_at: new Date().toISOString(),
  });
  if (insert.error) {
    if (insert.error.code === "23505") {
      // The caller may be re-submitting their OWN CNIC (they abandoned onboarding
      // and returned, or are re-uploading after rejection). That's not fraud —
      // continue the flow. A hash owned by a DIFFERENT member is filtered out by
      // RLS (cnic_owner_select), so `own` is null there and we still block it.
      const { data: own } = await supabase
        .from("cnic_documents")
        .select("id")
        .eq("cnic_number_hash", hash!)
        .eq("profile_id", user.id)
        .maybeSingle();
      if (own) redirect("/onboarding/family");
      redirect("/onboarding/cnic?error=duplicate");
    }
    redirect("/onboarding/cnic?error=generic");
  }
  redirect("/onboarding/family");
}

export async function saveFamilyBackground(formData: FormData) {
  const parsed = familyBackgroundSchema.safeParse({
    father_name: formData.get("father_name"),
    sect: formData.get("sect"),
    sub_lineage: formData.get("sub_lineage") ?? "",
    education: formData.get("education"),
    profession: formData.get("profession"),
    family_intro: formData.get("family_intro") ?? "",
  });
  if (!parsed.success) redirect("/onboarding/family?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    father_name: parsed.data.father_name,
    sect: parsed.data.sect,
    sub_lineage: parsed.data.sub_lineage || null,
    education: parsed.data.education,
    profession: parsed.data.profession,
    family_intro: parsed.data.family_intro || null,
  }).eq("id", user.id);
  redirect("/onboarding/preferences");
}

export async function saveMatchPreferences(formData: FormData) {
  const parsed = matchPreferencesSchema.safeParse({
    pref_looking_for: formData.get("pref_looking_for"),
    pref_age_min: formData.get("pref_age_min"),
    pref_age_max: formData.get("pref_age_max"),
    pref_cities: formData.getAll("pref_cities"),
    pref_sect: formData.get("pref_sect") ?? "",
    pref_sub_lineage: formData.get("pref_sub_lineage") ?? "",
    pref_min_education: formData.get("pref_min_education") ?? "",
    pref_marital_status: formData.get("pref_marital_status") ?? "",
  });
  if (!parsed.success) redirect("/onboarding/preferences?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    pref_looking_for: parsed.data.pref_looking_for,
    pref_age_min: parsed.data.pref_age_min,
    pref_age_max: parsed.data.pref_age_max,
    pref_cities: parsed.data.pref_cities ?? [],
    pref_sect: parsed.data.pref_sect || null,
    pref_sub_lineage: parsed.data.pref_sub_lineage || null,
    pref_min_education: parsed.data.pref_min_education || null,
    pref_marital_status: parsed.data.pref_marital_status || null,
  }).eq("id", user.id);
  await supabase.from("profiles").update({ status: "pending_review" }).eq("id", user.id);
  redirect("/pending");
}

export async function setShortlisted(profileId: string, save: boolean): Promise<{ ok: boolean }> {
  try {
    if (!z.string().uuid().safeParse(profileId).success) return { ok: false };
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { ok: false };
    const { data: me, error: meErr } = await supabase.from("profiles").select("status").eq("id", user.id).single();
    if (meErr || me?.status !== "verified") return { ok: false };
    const res = save
      ? await supabase.from("shortlists").upsert({ member_id: user.id, profile_id: profileId }, { onConflict: "member_id,profile_id", ignoreDuplicates: true })
      : await supabase.from("shortlists").delete().eq("member_id", user.id).eq("profile_id", profileId);
    if (res.error) return { ok: false };
    revalidatePath("/shortlist");
    revalidatePath("/home");
    revalidatePath("/search");
    revalidatePath(`/profile/${profileId}`);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export async function setPaused(paused: boolean): Promise<{ ok: boolean }> {
  try {
    if (typeof paused !== "boolean") return { ok: false };
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { ok: false };
    const { error } = await supabase.from("profiles").update({ is_paused: paused }).eq("id", user.id);
    if (error) return { ok: false };
    revalidatePath("/me");
    revalidatePath("/home");
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
