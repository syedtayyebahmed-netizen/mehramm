import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { BottomNav } from "@/components/bottom-nav";
import { VerifiedBadge } from "@/components/verified-badge";
import { ShortlistButton } from "@/components/shortlist-button";

export default async function Shortlist() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Own shortlist rows only (owner-only RLS), newest first.
  const { data: saved } = await supabase
    .from("shortlists")
    .select("profile_id, created_at")
    .eq("member_id", user.id)
    .order("created_at", { ascending: false });
  const ids = (saved ?? []).map((s) => s.profile_id);

  // Masked view only — never another member's base profiles row.
  const { data: found } = ids.length
    ? await supabase
        .from("public_profiles")
        .select("id, masked_name, age, city, gender, sect, profession")
        .in("id", ids)
    : { data: [] };
  const byId = new Map((found ?? []).map((p) => [p.id, p]));
  const profiles = ids.map((id) => byId.get(id)).filter((p) => !!p);

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      <div className="px-5 pt-12 pb-4 bg-background">
        <h1 className="font-headings text-foreground" style={{ fontSize: "24px", fontWeight: 700 }}>
          {t("Shortlist")}
        </h1>
        <p className="text-muted-foreground font-body mt-1" style={{ fontSize: "14px" }}>
          {profiles.length} {t("profiles saved")}
        </p>
      </div>

      <div className="flex-1 px-5 flex flex-col gap-3 pb-6">
        {profiles.length === 0 ? (
          <p className="text-muted-foreground font-body text-sm">{t("No saved profiles yet.")}</p>
        ) : (
          profiles.map((p) => (
            <div
              key={p.id}
              className="bg-surface rounded-xl p-4"
              style={{ border: "1px solid #E5DFD0", boxShadow: "0 2px 8px rgba(15,61,58,0.04)" }}
            >
              <div className="flex gap-4">
                <div
                  className="rounded-xl flex items-center justify-center"
                  style={{ width: "68px", height: "80px", flexShrink: 0, background: "linear-gradient(135deg, #E8F0EF, #C5D9D7)" }}
                >
                  <div className="bg-primary rounded-full flex items-center justify-center" style={{ width: "32px", height: "32px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.9" />
                      <rect x="9" y="12" width="6" height="5" rx="1" fill="#0F3D3A" />
                      <path d="M10 12V10.5a2 2 0 014 0V12" stroke="#0F3D3A" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-foreground font-body" style={{ fontSize: "16px", fontWeight: 700 }}>
                          {p.masked_name}
                        </span>
                        <VerifiedBadge size="sm" />
                      </div>
                      <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
                        {p.age} yrs · {p.city}
                      </span>
                    </div>
                    <ShortlistButton profileId={p.id} isSaved={true} />
                  </div>
                  <span className="text-muted-foreground font-body" style={{ fontSize: "12px", marginTop: "4px", display: "block" }}>
                    {p.profession} · {p.sect}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end mt-3 pt-3" style={{ borderTop: "1px solid #EDE8DC" }}>
                <Link
                  href={`/profile/${p.id}`}
                  className="text-primary font-body"
                  style={{ fontSize: "13px", fontWeight: 600, minHeight: "36px", display: "flex", alignItems: "center" }}
                >
                  {t("View")}
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav active="shortlist" />
    </main>
  );
}
