import { createServerClient } from "@/lib/supabase/server";
import { formatWaiting } from "@/lib/admin-queue";
import { t } from "@/lib/i18n";

const chip = {
  approved: "bg-success-tint text-success-strong",
  rejected: "bg-error-tint text-error",
  flagged: "bg-warning-tint text-warning-strong",
} as const;

export default async function History() {
  const supabase = await createServerClient();
  const { data: reviews } = await supabase
    .from("verification_reviews")
    .select("id, profile_id, reviewer_id, decision, note, created_at")
    .order("created_at", { ascending: false })
    .limit(50);
  const rows = reviews ?? [];
  const ids = [...new Set(rows.flatMap((r) => [r.profile_id, r.reviewer_id]))];
  const { data: people } = ids.length
    ? await supabase.from("profiles").select("id, full_name").in("id", ids)
    : { data: [] };
  const names = new Map((people ?? []).map((p) => [p.id, p.full_name as string | null]));
  const now = new Date();

  return (
    <div className="px-[26px] py-[22px]">
      <h1 className="text-[22px] font-semibold tracking-[-0.7px]">{t("History")}</h1>
      {rows.length === 0 ? (
        <p className="mt-6 text-subtle">{t("No reviews yet")}</p>
      ) : (
        <ul className="mt-4 flex max-w-3xl flex-col gap-2">
          {rows.map((r) => (
            <li key={r.id} className="flex items-start gap-3 rounded-2xl bg-surface p-3.5 shadow-[inset_0_0_0_1px_var(--color-line)]">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[13.5px] font-semibold">{names.get(r.profile_id) ?? t("Unknown applicant")}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${chip[r.decision as keyof typeof chip]}`}>
                    {t(`history.${r.decision}`)}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-subtle">{`${t("by")} ${names.get(r.reviewer_id) || t("Reviewer")}`}</div>
                {r.note ? <p className="mt-1.5 text-[12.5px] text-body">{r.note}</p> : null}
              </div>
              <span className="text-xs text-subtle">{`${formatWaiting(r.created_at, now).long} ${t("ago")}`}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
