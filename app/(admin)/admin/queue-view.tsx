import Link from "next/link";
import { Clock } from "lucide-react";
import { createServerClient } from "@/lib/supabase/server";
import { loadQueue, formatWaiting } from "@/lib/admin-queue";
import { AuraAvatar } from "@/components/aura-avatar";
import { ageFromDob, maskName } from "@/lib/masking";
import { t } from "@/lib/i18n";
import { ReviewPanel } from "./verification/review-panel";

const DAY_MS = 24 * 60 * 60 * 1000;

function fmtDate(d: string | null) {
  if (!d) return null;
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
}

export async function QueueView({ view, selectedId }: { view: "verification" | "flagged"; selectedId?: string }) {
  const supabase = await createServerClient();
  const queue = await loadQueue(supabase);
  const items = queue[view];
  const base = `/admin/${view}`;
  const title = view === "verification" ? t("Pending") : t("Flagged");

  if (items.length === 0) {
    return (
      <div className="p-8 text-subtle">{view === "verification" ? t("admin.empty") : t("Nothing flagged")}</div>
    );
  }

  const index = Math.max(0, items.findIndex((i) => i.id === selectedId));
  const selected = items[index];
  const next = items[index + 1];
  const now = new Date();

  // CNIC signed URLs: only for the selected item.
  const { data: doc } = await supabase
    .from("cnic_documents")
    .select("front_path, back_path")
    .eq("profile_id", selected.id)
    .order("uploaded_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const sign = async (path: string | undefined) =>
    path ? (await supabase.storage.from("cnic-documents").createSignedUrl(path, 300)).data?.signedUrl ?? "" : "";
  const [frontUrl, backUrl] = await Promise.all([sign(doc?.front_path), sign(doc?.back_path)]);

  const { data: detail } = await supabase
    .from("profiles")
    .select("father_name, sect, sub_lineage, education, profession, family_intro")
    .eq("id", selected.id)
    .single();

  const waiting = formatWaiting(selected.since, now);
  const facts: { label: string; value: string | null; span?: boolean }[] = [
    { label: t("admin.submittedName"), value: selected.full_name },
    { label: t("Date of birth"), value: fmtDate(selected.date_of_birth) },
    { label: t("City"), value: selected.city },
    { label: t("Father's name"), value: detail?.father_name ?? null },
    { label: t("Sect · Zaat"), value: [detail?.sect, detail?.sub_lineage].filter(Boolean).join(" · ") || null },
    { label: t("Education"), value: detail?.education ?? null },
    { label: t("Profession"), value: detail?.profession ?? null },
  ];

  return (
    <div className="flex min-h-dvh">
      <div className="w-[300px] flex-none border-r border-line px-4 py-[22px]">
        <div className="flex items-baseline justify-between">
          <h1 className="text-[22px] font-semibold tracking-[-0.7px]">{title}</h1>
          <span className="text-xs text-subtle">{t("Oldest first")}</span>
        </div>
        <ul className="mt-3.5 flex flex-col gap-1.5">
          {items.map((p) => {
            const active = p.id === selected.id;
            const w = formatWaiting(p.since, now);
            const old = now.getTime() - new Date(p.since).getTime() > DAY_MS;
            return (
              <li key={p.id}>
                <Link
                  href={`${base}?id=${p.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-center gap-2.5 rounded-2xl p-3 outline-none focus-visible:ring-4 focus-visible:ring-ink/20 ${active ? "bg-surface shadow-[inset_0_0_0_1.6px_var(--color-ink)]" : "hover:bg-sand"}`}
                >
                  <AuraAvatar id={p.id} masked={p.full_name ? maskName(p.full_name) : null} size="round" className="h-10 w-10 rounded-xl text-base" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] font-semibold">{p.full_name}</div>
                    <div className="truncate text-[11.5px] text-subtle">
                      {[p.city, p.date_of_birth ? ageFromDob(p.date_of_birth) : null, p.account_type === "guardian" ? t("Guardian") : t("Self")]
                        .filter((x) => x !== null && x !== "")
                        .join(" · ")}
                    </div>
                  </div>
                  <span className={`text-[11px] ${old ? "font-medium text-warning-strong" : "text-subtle"}`}>{w.short}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-[26px] py-[22px]">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <div className="text-xs text-subtle">{`${view === "flagged" ? t("Flagged") : t("Submitted")} ${waiting.long} ${t("ago")}`}</div>
            <h2 className="truncate text-[26px] font-semibold tracking-[-0.8px]">{selected.full_name}</h2>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-warning-tint px-3 py-1.5 text-xs font-medium text-warning-strong">
            <Clock size={13} aria-hidden="true" />
            {`${t("Waiting")} ${waiting.long}`}
          </span>
        </div>
        <ReviewPanel
          key={selected.id}
          profileId={selected.id}
          frontUrl={frontUrl}
          backUrl={backUrl}
          facts={facts}
          familyIntro={detail?.family_intro ?? null}
          next={next ? { name: next.full_name ?? "", href: `${base}?id=${next.id}` } : null}
        />
      </div>
    </div>
  );
}
