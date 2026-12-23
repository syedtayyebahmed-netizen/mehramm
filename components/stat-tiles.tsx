import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SmallIcon = "heart" | "bookmark" | "ring";

export interface StatTilesProps {
  big: { label: string; value: number; href?: string };
  small: [
    { label: string; value: number | string; icon: SmallIcon; tone: "rose" | "white"; href?: string },
    { label: string; value: number | string; icon: SmallIcon; tone: "rose" | "white"; href?: string },
  ];
}

const icons: Record<SmallIcon, ReactNode> = {
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 017.5 2.8C19.5 15.4 12 20 12 20z" />,
  bookmark: <path d="M6.5 4h11v16.5L12 16.8 6.5 20.5z" />,
  ring: <circle cx="12" cy="12" r="7" />,
};

function Wrap({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

export function StatTiles({ big, small }: StatTilesProps) {
  return (
    <div className="grid grid-cols-2 grid-rows-2 gap-2.5">
      <Wrap
        href={big.href}
        className="row-span-2 flex min-h-[150px] min-w-0 flex-col rounded-3xl bg-ink p-4 text-white"
      >
        <div className="min-w-0 truncate text-xs text-white/80">{big.label}</div>
        <div className="mt-1.5 text-[46px] font-semibold leading-none tracking-[-2px]">{big.value}</div>
      </Wrap>
      {small.map((s) => (
        <Wrap
          key={s.label}
          href={s.href}
          className={cn(
            "flex min-h-[70px] min-w-0 flex-col rounded-3xl p-3.5",
            s.tone === "rose" ? "bg-rose-tint" : "bg-surface",
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <b className="text-2xl font-semibold leading-none tracking-[-1px] text-ink">{s.value}</b>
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
              className={s.tone === "rose" ? "text-rose" : "text-ink"}
            >
              {icons[s.icon]}
            </svg>
          </div>
          <div className={cn("mt-auto min-w-0 truncate pt-2 text-[11.5px]", s.tone === "rose" ? "text-body" : "text-subtle")}>
            {s.label}
          </div>
        </Wrap>
      ))}
    </div>
  );
}
