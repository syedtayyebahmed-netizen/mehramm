import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function Pending() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user.id).single();
  const rejected = profile?.status === "rejected";
  return (
    <main className="min-h-dvh bg-teal text-ivory flex flex-col items-center text-center px-6 py-10 gap-4">
      <h1 className="text-ivory text-lg font-semibold mt-4">{t("pending.title")}</h1>
      <p className="text-[#cfe0da] text-sm max-w-xs">{t("pending.body")}</p>
      {rejected ? (
        <div className="w-full mt-4">
          <p className="bg-error/20 text-ivory rounded-lg p-3 text-sm">{t("pending.rejected")}</p>
          <Link href="/onboarding/cnic" className="mt-4 inline-block w-full py-3 rounded-[10px] border border-ivory/30 text-ivory font-semibold">{t("pending.reupload")}</Link>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-2 mt-4">
          <div className="flex gap-2 items-center bg-white/5 rounded-lg px-3 py-2.5"><span className="text-[#7fb3a4]">✓</span><span className="text-sm">{t("pending.basic")}</span></div>
          <div className="flex gap-2 items-center bg-white/5 rounded-lg px-3 py-2.5"><span className="text-[#7fb3a4]">✓</span><span className="text-sm">{t("pending.cnic")}</span></div>
          <div className="flex gap-2 items-center bg-bronze/15 rounded-lg px-3 py-2.5 text-[#d9c391]"><span>◔</span><span className="text-sm">{t("pending.review")}</span></div>
        </div>
      )}
    </main>
  );
}
