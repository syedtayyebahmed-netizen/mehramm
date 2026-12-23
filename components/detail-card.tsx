import type { ReactNode } from "react";

export function DetailCard({
  title,
  rows,
  action,
}: {
  title: string;
  rows: [label: string, value: string | null][];
  action?: ReactNode;
}) {
  const shown = rows.filter(([, v]) => v != null && v !== "") as [string, string][];
  if (shown.length === 0) return null;
  return (
    <section className="rounded-3xl bg-surface px-4 py-1">
      <div className="flex items-center justify-between border-b border-line py-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.3px] text-subtle">{title}</h2>
        {action}
      </div>
      {shown.map(([label, value], i) => (
        <div
          key={label}
          className={`flex items-baseline justify-between gap-4 py-2.5 text-[13.5px] ${i < shown.length - 1 ? "border-b border-line" : ""}`}
        >
          <span className="shrink-0 text-subtle">{label}</span>
          <span className="min-w-0 truncate text-right font-medium text-ink">{value}</span>
        </div>
      ))}
    </section>
  );
}
