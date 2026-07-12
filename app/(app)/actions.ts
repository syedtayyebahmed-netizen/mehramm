"use server";
import { createServerClient } from "@/lib/supabase/server";
import { basicDetailsSchema } from "@/lib/validation";
import { redirect } from "next/navigation";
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
    if (insert.error.code === "23505") redirect("/onboarding/cnic?error=duplicate");
    redirect("/onboarding/cnic?error=generic");
  }
  await supabase.from("profiles").update({ status: "pending_review" }).eq("id", user.id);
  redirect("/pending");
}
