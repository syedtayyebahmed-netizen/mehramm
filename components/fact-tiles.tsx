import type { ReactNode } from "react";
import { t } from "@/lib/i18n";

const icon = (children: ReactNode) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const icons = {
  sect: icon(<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />),
  zaat: icon(
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c.5-3 2.5-4.5 5.5-4.5s5 1.5 5.5 4.5" />
      <path d="M16 6.5a2.6 2.6 0 010 5M17.5 14.7c1.7.5 2.7 1.9 3 4.3" />
    </>
  ),
  education: icon(
    <>
      <path d="M2.5 9L12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11.5v4c1.4 1.4 3.2 2 5.5 2s4.1-.6 5.5-2v-4" />
    </>
  ),
  work: icon(
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
      <path d="M9 7.5V6a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 6v1.5" />
    </>
  ),
};

export function FactTiles({
  sect,
  sub_lineage,
  education,
  profession,
}: {
  sect: string | null;
  sub_lineage: string | null;
  education: string | null;
  profession: string | null;
}) {
  const tiles = [
    { label: t("Sect"), value: sect, icon: icons.sect },
    { label: t("Zaat"), value: sub_lineage, icon: icons.zaat },
    { label: t("Education"), value: education, icon: icons.education },
    { label: t("Work"), value: profession, icon: icons.work },
  ].filter((x) => x.value && x.value.trim() !== "");
  if (tiles.length === 0) return null;
  return (
    <ul className="grid list-none grid-cols-2 gap-1.5 p-0 min-[380px]:grid-cols-4">
      {tiles.map((x) => (
        <li key={x.label} className="min-w-0 rounded-2xl bg-surface px-2 py-2.5 text-center">
          <span className="flex justify-center text-rose">{x.icon}</span>
          <div className="mt-1 truncate text-[12.5px] font-semibold text-ink">{x.value}</div>
          <div className="text-[10px] text-subtle">{x.label}</div>
        </li>
      ))}
    </ul>
  );
}
