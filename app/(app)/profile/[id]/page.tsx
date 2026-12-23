import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { auraPalette, initialsFromMasked } from "@/lib/aura";
import { cn } from "@/lib/utils";
import { ShortlistButton } from "@/components/shortlist-button";
import { FactTiles } from "@/components/fact-tiles";
import { Note } from "@/components/ui/note";
import { Button } from "@/components/ui/button";

const lockIcon = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </svg>
);

const shieldIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 3.2v5.6c0 4.5-3 7.9-7 9.2-4-1.3-7-4.7-7-9.2V6.2z" />
  </svg>
);

export default async function ProfileDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerClient();
  const { data: p } = await supabase
    .from("public_profiles")
    .select("id, masked_name, age, city, gender, sect, education, profession, sub_lineage, family_intro")
    .eq("id", id)
    .single();
  if (!p) notFound();

  // Own shortlist row only (RLS owner-only).
  const { data: { user } } = await supabase.auth.getUser();
  const { data: sl } = user
    ? await supabase.from("shortlists").select("profile_id").eq("member_id", user.id).eq("profile_id", id).maybeSingle()
    : { data: null };

  const title = [p.masked_name, p.age != null ? String(p.age) : null].filter(Boolean).join(", ") || t("Member");
  const where = [p.city, p.profession].filter(Boolean).join(" · ");

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper font-body">
      {/* Hero aura */}
      <div className={cn("aura relative grid h-[300px] shrink-0 place-items-center", `aura-${auraPalette(id)}`)}>
        <Link
          href="/search"
          aria-label={t("Back")}
          className="absolute left-5 top-12 z-10 flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/40 bg-ink/80 text-white backdrop-blur-md"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </Link>
        {user?.id !== id && (
          <div className="absolute right-5 top-12 z-10">
            <ShortlistButton profileId={id} isSaved={!!sl} />
          </div>
        )}
        <span className="relative z-10 mt-2.5 font-serif text-[96px] leading-none tracking-[1px] text-white/95">
          {initialsFromMasked(p.masked_name)}
        </span>
        <span className="absolute bottom-11 left-1/2 z-10 flex max-w-[90%] -translate-x-1/2 items-center gap-[5px] rounded-full border border-white/40 bg-ink/80 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
          {lockIcon}
          <span className="truncate">{t("profile.protected")}</span>
        </span>
      </div>

      <div className="relative z-20 -mt-[26px] flex-1 rounded-t-[28px] bg-paper px-[22px] pb-8 pt-[22px]">
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="min-w-0 truncate font-sans text-[27px] font-semibold leading-[1.06] tracking-[-1.3px] text-ink">{title}</h1>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-strong text-white" title={t("Verified")}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span className="sr-only">{t("Verified")}</span>
          </span>
        </div>
        {where ? <div className="mt-1 truncate text-[13.5px] text-subtle">{where}</div> : null}

        <div className="mt-4">
          <FactTiles sect={p.sect} sub_lineage={p.sub_lineage} education={p.education} profession={p.profession} />
        </div>

        {p.family_intro ? (
          <section className="mt-[18px]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.3px] text-subtle">{t("Family background")}</h2>
            <p className="mt-2 font-serif text-[19px] leading-[1.35] text-ink">&ldquo;{p.family_intro}&rdquo;</p>
          </section>
        ) : null}

        <div className="mt-[18px]">
          <Note tone="sand" icon={shieldIcon}>
            {t("profile.privacyNote")}
          </Note>
        </div>

        {/* Actions — stubbed until contact requests ship (Phases 5–6) */}
        <div className="mt-5">
          <Button type="button" variant="rose" disabled>
            {t("Send Contact Request")}
          </Button>
        </div>
        <div className="mt-3 flex justify-center gap-[18px] text-xs text-subtle">
          <button type="button" disabled className="min-h-9 px-2 opacity-60">
            {t("Report")}
          </button>
          <button type="button" disabled className="min-h-9 px-2 opacity-60">
            {t("Block")}
          </button>
        </div>
      </div>
    </main>
  );
}
