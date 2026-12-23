import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { loadQueue } from "@/lib/admin-queue";
import { AuraAvatar } from "@/components/aura-avatar";
import { t } from "@/lib/i18n";
import { AdminNav } from "./admin-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  if (!roles?.some((r) => r.role === "reviewer" || r.role === "admin")) redirect("/");
  const { verification, flagged } = await loadQueue(supabase);
  return (
    <div className="flex min-h-dvh bg-paper text-ink">
      <aside className="flex w-[220px] flex-none flex-col bg-ink px-3.5 py-[22px] text-white">
        <div className="flex items-center gap-2.5 px-2">
          <AuraAvatar id="mehramm" masked="m" size="dot" className="h-[34px] w-[34px] rounded-[11px]" />
          <span className="font-serif text-2xl">Mehramm</span>
        </div>
        <div className="mx-2 mb-2 mt-7 text-[10.5px] uppercase tracking-[1.5px] text-[#B9B8BA]">{t("Review")}</div>
        <AdminNav verification={verification.length} flagged={flagged.length} />
        <div className="mt-auto flex items-center gap-2.5 p-2.5 text-[12.5px] text-[#B9B8BA]">
          <span aria-hidden="true" className="grid h-[30px] w-[30px] place-items-center rounded-full bg-white/10 text-xs text-white">R</span>
          {t("Reviewer")}
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
