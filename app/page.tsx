"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";

export default function Splash() {
  const router = useRouter();
  useEffect(() => {
    const id = setTimeout(() => router.replace("/welcome"), 1600);
    return () => clearTimeout(id);
  }, [router]);
  return (
    <div className="aura aura-1 mx-auto flex min-h-dvh w-full max-w-md flex-col text-white">
      {/* Drifting glow */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <div className="animate-drift absolute -left-16 top-20 size-[280px] rounded-full bg-[#FFD1B8] blur-[50px]" />
        <div className="animate-drift absolute -right-20 top-80 size-[260px] rounded-full bg-[#B89BFF] blur-[55px] [animation-direction:reverse] [animation-duration:12s]" />
      </div>
      {/* Scrim: keeps white text at 4.5:1 or better on the lightest part of the gradient */}
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-ink/60" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="mb-6 grid size-[78px] place-items-center rounded-[26px] border border-white/40 bg-white/20 backdrop-blur-md">
          <span aria-hidden="true" className="-mt-1.5 font-serif text-[52px] italic leading-none">m</span>
        </div>
        <h1 className="font-serif text-[56px] leading-none tracking-tight">Mehramm</h1>
        <p className="mt-3 max-w-[220px] text-[14.5px] leading-snug">
          {t("Trusted connections for Syed families.")}
        </p>
      </div>

      <div className="relative z-10 pb-10 text-center">
        <div
          role="status"
          aria-label={t("Loading")}
          className="mx-auto mb-4 size-[26px] animate-spin rounded-full border-[2.5px] border-white/40 border-t-white"
        />
        <p className="text-[11.5px]">{t("© 2025 Mehramm")}</p>
      </div>
    </div>
  );
}
