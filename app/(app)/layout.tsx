import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createServerClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user.id).single();
  const path = (await headers()).get("x-pathname") ?? "";
  // Guard: unverified users may not reach search or home; pending/rejected land on /pending.
  if (profile && profile.status !== "verified" && (path.startsWith("/search") || path.startsWith("/home") || path.startsWith("/shortlist"))) redirect("/pending");
  return <div className="min-h-dvh bg-ivory max-w-md mx-auto">{children}</div>;
}
