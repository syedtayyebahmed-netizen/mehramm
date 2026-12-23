import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { ProfileCard } from "@/components/profile-card";
import { countVisibleSaved } from "@/lib/shortlist";
import { BottomNav } from "@/components/bottom-nav";
import { StatTiles } from "@/components/stat-tiles";
import { ProgressRing } from "@/components/progress-ring";
import { AuraAvatar } from "@/components/aura-avatar";
import { Headline } from "@/components/ui/headline";
import { COMPLETION_FIELDS, profileCompletion } from "@/lib/profile-completion";

export default async function Home() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Owner-only read of the caller's own row.
  const { data: me } = await supabase
    .from("profiles")
    .select(`pref_looking_for, ${COMPLETION_FIELDS.join(", ")}`)
    .eq("id", user.id)
    .single<Record<string, string | null>>();

  const firstName = me?.full_name?.split(/\s+/)[0] ?? "";
  const { percent } = profileCompletion(me ?? {});
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short", timeZone: "Asia/Karachi" });

  // Other members: masked view only, never the base `profiles` table.
  let recommendedQuery = supabase
    .from("public_profiles")
    .select("id, masked_name, age, city, gender, sect, profession, sub_lineage")
    .neq("id", user.id)
    .limit(5);
  let matchesQuery = supabase
    .from("public_profiles")
    .select("id", { count: "exact", head: true })
    .neq("id", user.id);
  if (me?.pref_looking_for) {
    recommendedQuery = recommendedQuery.eq("gender", me.pref_looking_for);
    matchesQuery = matchesQuery.eq("gender", me.pref_looking_for);
  }
  const searchHref = me?.pref_looking_for ? `/search?gender=${encodeURIComponent(me.pref_looking_for)}` : "/search";
  const [{ data: recommended }, { count: matchCount }] = await Promise.all([recommendedQuery, matchesQuery]);

  const { data: saved } = await supabase.from("shortlists").select("profile_id").eq("member_id", user.id);
  const savedIds = (saved ?? []).map((s) => s.profile_id);
  const savedCount = await countVisibleSaved(supabase, savedIds);
  const savedSet = new Set(savedIds);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper px-[22px] pb-6 pt-10 font-body">
      <header className="flex items-center gap-3">
        <Link href="/me" aria-label={t("My Profile")}>
          <ProgressRing percent={percent}>
            <AuraAvatar id={user.id} masked={me?.full_name ?? null} size="round" />
          </ProgressRing>
        </Link>
        <div className="min-w-0 text-[12.5px] leading-[1.3] text-subtle">
          {today}
          <b className="block text-[13px] font-semibold text-ink">
            {t("Profile")} {percent}% {t("complete")}
          </b>
        </div>
      </header>

      <div className="mt-[18px]">
        <Headline emphasis={t("Your matches are in.")}>
          {t("Salaam")}, {firstName}.
        </Headline>
      </div>

      <div className="mt-5">
        <StatTiles
          big={{ label: t("Matches for you"), value: matchCount ?? 0, href: searchHref }}
          small={[
            { label: t("In your shortlist"), value: savedCount, icon: "bookmark", tone: "rose", href: "/shortlist" },
            { label: t("Profile complete"), value: `${percent}%`, icon: "ring", tone: "white", href: "/me" },
          ]}
        />
      </div>

      <div className="mb-2.5 mt-[18px] flex items-baseline justify-between">
        <h2 className="text-[17px] font-semibold tracking-[-0.4px] text-ink">{t("Picked for you")}</h2>
        <Link href={searchHref} className="text-[13px] font-medium text-rose-strong">
          {t("See all")}
        </Link>
      </div>

      {recommended && recommended.length > 0 ? (
        <div className="flex flex-col gap-3">
          {recommended.map((p) => (
            <ProfileCard key={p.id} {...p} variant="feature" isSaved={savedSet.has(p.id)} />
          ))}
        </div>
      ) : (
        <p className="text-[13px] text-subtle">{t("No matches yet. Try widening your preferences.")}</p>
      )}

      {/* Space so the sticky tab bar never covers content */}
      <div className="h-24" />
      <BottomNav active="home" />
    </main>
  );
}
