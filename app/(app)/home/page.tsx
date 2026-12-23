import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { ProfileCard } from "@/components/profile-card";
import { countVisibleSaved } from "@/lib/shortlist";
import { BottomNav } from "@/components/bottom-nav";

export default async function Home() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: me } = await supabase
    .from("profiles")
    .select("full_name, pref_looking_for")
    .eq("id", user.id)
    .single();

  const firstName = me?.full_name?.split(/\s+/)[0] ?? "";

  // Recommended profiles: masked view only, never the base `profiles` table for other members.
  let recommendedQuery = supabase
    .from("public_profiles")
    .select("id, masked_name, age, city, gender")
    .neq("id", user.id)
    .limit(5);
  if (me?.pref_looking_for) {
    recommendedQuery = recommendedQuery.eq("gender", me.pref_looking_for);
  }
  const { data: recommended } = await recommendedQuery;

  const { data: saved } = await supabase.from("shortlists").select("profile_id").eq("member_id", user.id);
  const savedIds = (saved ?? []).map((s) => s.profile_id);
  const savedCount = await countVisibleSaved(supabase, savedIds);
  const savedSet = new Set(savedIds);

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4" style={{ background: "#0F3D3A" }}>
        <img src="/mehramm-logo.png" alt="Mehramm" style={{ width: "38px", height: "38px", objectFit: "contain" }} />
        <div className="flex items-center gap-3">
          {/* Notification bell — inert stub */}
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            disabled
            className="relative flex items-center justify-center"
            style={{ width: "44px", height: "44px" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
                stroke="#FAF6EC"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div
              className="absolute rounded-full bg-error border-2"
              style={{ width: "10px", height: "10px", top: "8px", right: "8px", borderColor: "#0F3D3A" }}
            ></div>
          </button>
          {/* Avatar */}
          <Link
            href="/me"
            className="rounded-full bg-accent flex items-center justify-center"
            style={{ width: "38px", height: "38px" }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#FAF6EC" opacity="0.8" />
              <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#FAF6EC" opacity="0.6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Greeting bar */}
      <div className="px-5 py-4" style={{ background: "#0F3D3A" }}>
        <div className="flex items-center gap-2">
          <div>
            <p className="text-primary-foreground font-headings" style={{ fontSize: "20px", fontWeight: 700 }}>
              {t("Assalam-o-Alaikum")}, {firstName}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div
                className="flex items-center rounded-full gap-1"
                style={{
                  background: "rgba(45,122,79,0.25)",
                  border: "1px solid rgba(168,213,188,0.4)",
                  paddingLeft: "8px",
                  paddingRight: "8px",
                  paddingTop: "3px",
                  paddingBottom: "3px",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z"
                    stroke="#A8D5BC"
                    strokeWidth="1.5"
                    fill="rgba(168,213,188,0.2)"
                  />
                  <path d="M9 12l2 2 4-4" stroke="#A8D5BC" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span className="font-body" style={{ fontSize: "11px", fontWeight: 600, color: "#A8D5BC" }}>
                  {t("Identity Verified")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved divider */}
      <div style={{ background: "#0F3D3A", height: "20px", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "20px",
            background: "#FAF6EC",
            borderRadius: "20px 20px 0 0",
          }}
        ></div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 px-5" style={{ background: "#FAF6EC" }}>
        {/* Section: Recommended profiles */}
        <div className="flex items-center justify-between mb-3 mt-1">
          <p className="text-foreground font-headings" style={{ fontSize: "16px", fontWeight: 700 }}>
            {t("Recommended profiles")}
          </p>
          <Link
            href="/search"
            className="text-primary font-body"
            style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px", display: "flex", alignItems: "center" }}
          >
            {t("See all")}
          </Link>
        </div>

        {recommended && recommended.length > 0 ? (
          <div className="flex flex-col gap-3 mb-5">
            {recommended.map((p) => (
              <ProfileCard key={p.id} {...p} isSaved={savedSet.has(p.id)} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground font-body mb-5" style={{ fontSize: "13px" }}>
            {t("No recommendations yet")}
          </p>
        )}

        {/* Section: Contact requests (empty-state placeholder) */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: "16px", fontWeight: 700 }}>
            {t("Contact requests")}
          </p>
        </div>
        <div className="rounded-xl p-4 mb-5" style={{ background: "#F0F5F5", border: "1px solid #E5DFD0" }}>
          <p className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
            {t("No contact requests yet")}
          </p>
        </div>

        {/* Section: Recent updates (empty-state placeholder) */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: "16px", fontWeight: 700 }}>
            {t("Recent updates")}
          </p>
        </div>
        <div className="rounded-xl p-4 mb-5" style={{ background: "#F5F1E8", border: "1px solid #E5DFD0" }}>
          <p className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
            {t("No updates yet")}
          </p>
        </div>

        {/* Section: Your shortlist */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: "16px", fontWeight: 700 }}>
            {t("Your shortlist")}
          </p>
          <Link
            href="/shortlist"
            className="text-primary font-body"
            style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px", display: "flex", alignItems: "center" }}
          >
            {t("View")}
          </Link>
        </div>
        <div className="rounded-xl p-4 mb-2" style={{ background: "#F5F1E8", border: "1px solid #E5DFD0" }}>
          <p className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
            {savedCount === 0 ? t("No saved profiles yet") : savedCount === 1 ? `1 ${t("profile saved")}` : `${savedCount} ${t("profiles saved")}`}
          </p>
        </div>

        {/* Bottom padding */}
        <div style={{ height: "24px" }}></div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </main>
  );
}
