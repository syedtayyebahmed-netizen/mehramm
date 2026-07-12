import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  if (!roles?.some((r) => r.role === "reviewer" || r.role === "admin")) redirect("/");
  return (
    <div className="min-h-dvh flex bg-white text-foreground">
      <aside className="w-48 bg-[#20242a] text-white p-5 flex-none">
        <div className="font-headings font-bold">Mehramm</div>
        <div className="text-[10px] uppercase tracking-wide text-white/50 mb-4">Admin Console</div>
        <div className="bg-white/10 rounded px-2.5 py-2 text-sm">Verification Queue</div>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
