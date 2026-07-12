"use server";
import { createServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { destinationForStatus } from "@/lib/auth-routing";

export async function signUp(formData: FormData) {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const supabase = await createServerClient();
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) redirect(`/signup?error=1`);
  redirect("/onboarding/account-type");
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const supabase = await createServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) redirect(`/login?error=1`);
  // Route to the right place by profile status instead of the pre-auth
  // Welcome screen — landing a logged-in user on "/" (splash → /welcome) made a
  // successful login look like it failed.
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", data.user.id).single();
  redirect(destinationForStatus(profile?.status));
}

export async function signOut() {
  const supabase = await createServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
