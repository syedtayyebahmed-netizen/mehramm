import Link from "next/link";
import { t } from "@/lib/i18n";

export default function Welcome() {
  return (
    <main className="min-h-dvh bg-teal flex flex-col items-center justify-center gap-6 px-8 text-center">
      <div>
        <h1 className="text-ivory text-4xl font-bold">{t("welcome.title")}</h1>
        <p className="text-[#c9b98a] text-lg font-serif mt-1">محرم</p>
      </div>
      <p className="text-[#d8e3df] max-w-xs leading-relaxed">{t("welcome.tagline")}</p>
      <div className="flex flex-col gap-2.5 w-full max-w-xs mt-2">
        <Link href="/signup" className="w-full py-3.5 rounded-[10px] bg-bronze text-ink font-semibold">Create Account</Link>
        <Link href="/login" className="w-full py-3.5 rounded-[10px] border border-ivory/35 text-ivory font-semibold">I already have an account</Link>
      </div>
      <p className="text-[#9fb3ad] text-xs mt-2">CNIC-verified profiles only · Privacy protected by default</p>
    </main>
  );
}
