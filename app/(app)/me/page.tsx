import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { VerifiedBadge } from "@/components/verified-badge";
import { BottomNav } from "@/components/bottom-nav";

const GENDER_LABELS: Record<string, string> = { male: "Male", female: "Female" };
const MARITAL_LABELS: Record<string, string> = {
  never_married: "Never Married",
  divorced: "Divorced",
  widowed: "Widowed",
  khula: "Khula",
};
const ACCOUNT_TYPE_LABELS: Record<string, string> = {
  self: "Self-managed",
  guardian: "Guardian-managed",
};

function calcAge(dob: string): number | null {
  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export default async function MyProfile() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Owner-only read: this ALWAYS filters to the caller's own id. Never query another member's row here.
  const { data: me } = await supabase
    .from("profiles")
    .select(
      "full_name, date_of_birth, gender, marital_status, city, account_type, status, sect, education, profession, sub_lineage, family_intro, father_name"
    )
    .eq("id", user.id)
    .single();

  const age = me?.date_of_birth ? calcAge(me.date_of_birth) : null;
  const isVerified = me?.status === "verified";

  const basicRows: { label: string; value: string }[] = [
    { label: t("Age"), value: age != null ? `${age} ${t("yrs")}` : "" },
    { label: t("City"), value: me?.city ?? "" },
    { label: t("Gender"), value: me?.gender ? GENDER_LABELS[me.gender] ?? me.gender : "" },
    { label: t("Marital Status"), value: me?.marital_status ? MARITAL_LABELS[me.marital_status] ?? me.marital_status : "" },
    { label: t("Account Type"), value: me?.account_type ? ACCOUNT_TYPE_LABELS[me.account_type] ?? me.account_type : "" },
  ].filter((r) => r.value);

  const familyRows: { label: string; value: string }[] = [
    { label: t("Sect"), value: me?.sect ?? "" },
    { label: t("Sub-lineage (Zaat)"), value: me?.sub_lineage ?? "" },
    { label: t("Education"), value: me?.education ?? "" },
    { label: t("Profession"), value: me?.profession ?? "" },
    { label: t("Father's Name"), value: me?.father_name ?? "" },
  ].filter((r) => r.value);

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3" style={{ background: "#0F3D3A" }}>
        <div style={{ width: "44px" }}></div>
        <span className="text-primary-foreground font-headings" style={{ fontWeight: 600, fontSize: "16px" }}>
          {t("My Profile")}
        </span>
        <div style={{ width: "44px" }}></div>
      </div>

      {/* Hero */}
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
              <circle cx="12" cy="8" r="4" fill="#FAF6EC" opacity="0.8" />
              <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#FAF6EC" opacity="0.6" />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-1">
          {me?.full_name && (
            <span className="text-primary-foreground font-headings" style={{ fontSize: "22px", fontWeight: 700 }}>
              {me.full_name}
            </span>
          )}
          {isVerified && <VerifiedBadge size="sm" />}
        </div>
        {(age != null || me?.city) && (
          <span className="text-primary-foreground font-body opacity-75" style={{ fontSize: "14px" }}>
            {[age != null ? `${age} ${t("yrs")}` : null, me?.city ?? null].filter(Boolean).join(" · ")}
          </span>
        )}
      </div>

      {/* Curved divider */}
      <div style={{ background: "#0F3D3A", height: "20px", position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "20px", background: "#FAF6EC", borderRadius: "20px 20px 0 0" }}></div>
      </div>

      <div className="flex-1 px-5 pb-6" style={{ background: "#FAF6EC" }}>
        {/* Read-only note */}
        <div className="rounded-xl px-4 py-3 mb-5 flex items-start gap-3" style={{ background: "#F0F5F5", border: "1px solid #C5D9D7" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: "1px", flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#0F3D3A" strokeWidth="1.5" />
            <path d="M12 8v4M12 16h.01" stroke="#0F3D3A" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <p className="text-primary font-body" style={{ fontSize: "13px", lineHeight: "1.5" }}>
            {t("This is how your profile appears. Editing isn't available yet.")}
          </p>
        </div>

        {/* Basic details */}
        {basicRows.map((row, i) => (
          <div
            key={row.label}
            className="flex items-center justify-between py-3"
            style={{ borderBottom: i < basicRows.length - 1 ? "1px solid #E5DFD0" : "none" }}
          >
            <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{row.label}</span>
            <span className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>{row.value}</span>
          </div>
        ))}

        {familyRows.length > 0 && (
          <>
            <p className="text-foreground font-headings mt-5 mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>
              {t("Family")}
            </p>
            {familyRows.map((row, i) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-3"
                style={{ borderBottom: i < familyRows.length - 1 ? "1px solid #E5DFD0" : "none" }}
              >
                <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{row.label}</span>
                <span className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}
          </>
        )}

        {me?.family_intro && (
          <div className="rounded-xl p-4 mt-4" style={{ background: "#F5F1E8", border: "1px solid #E5DFD0" }}>
            <p className="text-foreground font-body mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Family background")}</p>
            <p className="text-muted-foreground font-body" style={{ fontSize: "13px", lineHeight: "1.6" }}>{me.family_intro}</p>
          </div>
        )}

        <div style={{ height: "16px" }}></div>
      </div>

      <BottomNav active="profile" />
    </main>
  );
}
