import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { VerifiedBadge } from "@/components/verified-badge";
import { ShortlistButton } from "@/components/shortlist-button";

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

  const details: { label: string; value: string }[] = [
    { label: t("Sect"), value: p.sect ?? "" },
    { label: t("Sub-lineage (Zaat)"), value: p.sub_lineage ?? "" },
    { label: t("Education"), value: p.education ?? "" },
    { label: t("Profession"), value: p.profession ?? "" },
  ].filter((d) => d.value);

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3" style={{ background: "#0F3D3A" }}>
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          className="flex items-center justify-center"
          style={{ width: "44px", height: "44px" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#FAF6EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-primary-foreground font-headings" style={{ fontWeight: 600, fontSize: "16px" }}>
          {t("Profile")}
        </span>
        <div style={{ width: "44px" }}></div>
      </div>

      {/* Profile hero — privacy state */}
      <div className="flex flex-col items-center py-8" style={{ background: "#0F3D3A" }}>
        <div
          className="rounded-full flex items-center justify-center mb-4"
          style={{ width: "96px", height: "96px", background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.15)" }}
        >
          <div
            className="rounded-full flex items-center justify-center"
            style={{ width: "72px", height: "72px", background: "rgba(15,61,58,0.6)", border: "1.5px solid rgba(255,255,255,0.2)" }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.15" stroke="#FAF6EC" strokeWidth="1.5" />
              <rect x="8" y="11" width="8" height="7" rx="1.5" fill="#FAF6EC" opacity="0.7" />
              <path d="M10 11V9a2 2 0 014 0v2" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
            </svg>
          </div>
        </div>
        <div className="text-primary-foreground font-body opacity-75 mb-2" style={{ fontSize: "12px" }}>
          {t("profile.protected")}
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-primary-foreground font-headings" style={{ fontSize: "22px", fontWeight: 700 }}>
            {p.masked_name}
          </span>
          <VerifiedBadge size="sm" />
        </div>
        <span className="text-primary-foreground font-body opacity-75" style={{ fontSize: "14px" }}>
          {p.age} yrs · {p.city}
        </span>
      </div>

      {/* Curved divider */}
      <div style={{ background: "#0F3D3A", height: "20px", position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "20px", background: "#FAF6EC", borderRadius: "20px 20px 0 0" }}></div>
      </div>

      <div className="flex-1 px-5 pb-6" style={{ background: "#FAF6EC" }}>
        {/* Privacy note */}
        <div className="rounded-xl px-4 py-3 mb-5 flex items-start gap-3" style={{ background: "#F0F5F5", border: "1px solid #C5D9D7" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: "1px", flexShrink: 0 }}>
            <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#0F3D3A" opacity="0.2" stroke="#0F3D3A" strokeWidth="1.5" />
          </svg>
          <p className="text-primary font-body" style={{ fontSize: "13px", lineHeight: "1.5" }}>
            {t("profile.privacyNote")}
          </p>
        </div>

        {/* Details — only fields we store */}
        <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #E5DFD0" }}>
          <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{t("Age")}</span>
          <span className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>{p.age} {t("yrs")}</span>
        </div>
        <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #E5DFD0" }}>
          <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{t("City")}</span>
          <span className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>{p.city}</span>
        </div>

        {details.map((d, i) => (
          <div
            key={d.label}
            className="flex items-center justify-between py-3"
            style={{ borderBottom: i < details.length - 1 ? "1px solid #E5DFD0" : "none" }}
          >
            <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{d.label}</span>
            <span className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>{d.value}</span>
          </div>
        ))}

        {p.family_intro && (
          <div className="rounded-xl p-4 mt-4" style={{ background: "#F5F1E8", border: "1px solid #E5DFD0" }}>
            <p className="text-foreground font-body mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Family background")}</p>
            <p className="text-muted-foreground font-body" style={{ fontSize: "13px", lineHeight: "1.6" }}>{p.family_intro}</p>
          </div>
        )}

        <div style={{ height: "16px" }}></div>

        {/* Actions — stubbed until contact requests ship (Phases 5–6) */}
        <button
          type="button"
          disabled
          className="w-full bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-body mb-3 opacity-40"
          style={{ height: "54px", fontWeight: 600, fontSize: "16px" }}
        >
          {t("Send Contact Request")}
        </button>
        <div className="flex gap-3">
          <div
            className="rounded-xl flex items-center justify-center"
            style={{ width: "48px", height: "48px", border: "1.5px solid #E5DFD0", background: "#F5F1E8" }}
          >
            {user?.id !== id && <ShortlistButton profileId={id} isSaved={!!sl} />}
          </div>
          <button
            type="button"
            disabled
            className="flex-1 rounded-xl flex items-center justify-center gap-2 font-body opacity-40"
            style={{ height: "48px", border: "1.5px solid #E5DFD0", background: "#F5F1E8", color: "#6B665C", fontSize: "14px", fontWeight: 500 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#6B665C" strokeWidth="1.5" />
              <path d="M12 9v4M12 17h.01" stroke="#6B665C" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {t("Report")}
          </button>
          <button
            type="button"
            disabled
            className="flex-1 rounded-xl flex items-center justify-center gap-2 font-body opacity-40"
            style={{ height: "48px", border: "1.5px solid #E5DFD0", background: "#F5F1E8", color: "#6B665C", fontSize: "14px", fontWeight: 500 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#6B665C" strokeWidth="1.5" />
              <path d="M4.93 4.93l14.14 14.14" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {t("Block")}
          </button>
        </div>
      </div>
    </main>
  );
}
