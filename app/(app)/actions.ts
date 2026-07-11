"use server";
import { createServerClient } from "@/lib/supabase/server";
import { basicDetailsSchema } from "@/lib/validation";
import { redirect } from "next/navigation";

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
