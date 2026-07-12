import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function ProfileDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerClient();
  const { data: p } = await supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("id", id).single();
  if (!p) notFound();
  return (
    <main className="p-5 flex flex-col items-center text-center gap-3">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal to-[#1a5750] mt-2" />
      <div className="text-xs text-muted">{t("profile.protected")}</div>
      <div className="flex items-center gap-2">
        <span className="font-serif text-lg font-semibold">{p.masked_name}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f3e7d3] border border-bronze/40 text-[10px] text-[#7a5a24] font-semibold">◈ Verified</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-[#f2ede0] text-xs">{p.age} yrs</span>
        <span className="px-2.5 py-1 rounded-full bg-[#f2ede0] text-xs">{p.city}</span>
      </div>
      <p className="text-xs text-[#2c4a44] bg-[#eef3f0] border border-teal/15 rounded-lg p-2.5 text-left">{t("profile.privacyNote")}</p>
    </main>
  );
}
