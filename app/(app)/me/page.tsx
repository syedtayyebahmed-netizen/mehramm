import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { VerifiedBadge } from "@/components/verified-badge";
import { BottomNav } from "@/components/bottom-nav";
import { AuraAvatar } from "@/components/aura-avatar";
import { DetailCard } from "@/components/detail-card";
import { PauseToggle } from "@/components/pause-toggle";
import { Note } from "@/components/ui/note";
import { COMPLETION_FIELDS, COMPLETION_PROMPTS, profileCompletion } from "@/lib/profile-completion";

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
    .select(`account_type, status, sub_lineage, is_paused, ${COMPLETION_FIELDS.join(", ")}`)
    .eq("id", user.id)
    .single<Record<string, string | boolean | null>>();

  const str = (k: string) => (typeof me?.[k] === "string" ? (me[k] as string) : null);
  const dob = str("date_of_birth");
  const age = dob ? calcAge(dob) : null;
  const isVerified = me?.status === "verified";
  const isPaused = me?.is_paused === true;
  const fields = Object.fromEntries(COMPLETION_FIELDS.map((f) => [f, str(f)]));
  const { percent, firstMissing } = profileCompletion(fields);

  const gender = str("gender");
  const marital = str("marital_status");
  const accountType = str("account_type");
  const aboutRows: [string, string | null][] = [
    [t("Age"), age != null ? `${age} ${t("yrs")}` : null],
    [t("City"), str("city")],
    [t("Gender"), gender ? t(GENDER_LABELS[gender] ?? gender) : null],
    [t("Marital Status"), marital ? t(MARITAL_LABELS[marital] ?? marital) : null],
    [t("Account Type"), accountType ? t(ACCOUNT_TYPE_LABELS[accountType] ?? accountType) : null],
  ];
  const familyRows: [string, string | null][] = [
    [t("Sect"), str("sect")],
    [t("Sub-lineage (Zaat)"), str("sub_lineage")],
    [t("Education"), str("education")],
    [t("Profession"), str("profession")],
    [t("Father's Name"), str("father_name")],
  ];
  const familyIntro = str("family_intro");
  const fullName = str("full_name");

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper px-[22px] pb-6 pt-10 font-body">
      <div className="text-[15px] font-semibold text-ink">{t("My Profile")}</div>

      <div className="mt-3 text-center">
        <div
          role="img"
          aria-label={`${percent}%`}
          className="mx-auto h-[104px] w-[104px] rounded-full p-1"
          style={{ background: `conic-gradient(var(--color-rose) ${percent * 3.6}deg, #E6DDD6 0)` }}
        >
          <AuraAvatar id={user.id} masked={fullName} size="round" className="h-full w-full border-4 border-paper text-[40px]" />
        </div>
        {fullName ? (
          <div className="mt-3 truncate text-[22px] font-semibold tracking-[-0.7px] text-ink">{fullName}</div>
        ) : null}
        <div className="mt-2 flex justify-center gap-1.5">
          {isVerified ? <VerifiedBadge size="md" /> : null}
          {accountType ? (
            <span className="rounded-full bg-surface px-2.5 py-[5px] text-[11.5px] text-body shadow-[inset_0_0_0_1px_var(--color-line)]">
              {t(ACCOUNT_TYPE_LABELS[accountType] ?? accountType)}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        {percent < 100 && firstMissing ? (
          <div className="rounded-[22px] bg-ink p-4 text-white">
            <div className="text-[13.5px] font-semibold">
              {t("Profile")} {percent}% {t("complete")}
            </div>
            <div className="mt-0.5 text-[11.5px] text-white/80">{t(COMPLETION_PROMPTS[firstMissing])}</div>
            <div className="mt-2.5 h-[5px] rounded-full bg-white/15">
              <div className="h-full rounded-full bg-rose" style={{ width: `${percent}%` }} />
            </div>
          </div>
        ) : null}

        <DetailCard title={t("About")} rows={aboutRows} />
        <DetailCard title={t("Family")} rows={familyRows} />
        {familyIntro ? (
          <section className="rounded-3xl bg-surface p-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.3px] text-subtle">{t("Family background")}</h2>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-body">{familyIntro}</p>
          </section>
        ) : null}

        <div className="rounded-3xl bg-surface px-4">
          <PauseToggle paused={isPaused} />
        </div>
        {isPaused ? <Note tone="sand">{t("Your profile is hidden from search while paused")}</Note> : null}
      </div>

      <div className="h-24" />
      <BottomNav active="profile" />
    </main>
  );
}
