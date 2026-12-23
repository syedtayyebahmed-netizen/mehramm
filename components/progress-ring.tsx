import type { ReactNode } from "react";

export function ProgressRing({ percent, children }: { percent: number; children?: ReactNode }) {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      role="img"
      aria-label={`${p}%`}
      className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full"
      style={{ background: `conic-gradient(var(--color-rose) ${p * 3.6}deg, #E6DDD6 0)` }}
    >
      <div className="grid h-[44px] w-[44px] place-items-center rounded-full bg-surface text-[13px] font-semibold text-ink">
        {children}
      </div>
    </div>
  );
}
