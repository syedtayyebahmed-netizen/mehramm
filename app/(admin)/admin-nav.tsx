"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Flag, ShieldCheck } from "lucide-react";
import { t } from "@/lib/i18n";

export function AdminNav({ verification, flagged }: { verification: number; flagged: number }) {
  const pathname = usePathname();
  const links = [
    { href: "/admin/verification", label: t("Verification"), icon: ShieldCheck, count: verification, badge: true },
    { href: "/admin/flagged", label: t("Flagged"), icon: Flag, count: flagged, badge: false },
    { href: "/admin/history", label: t("History"), icon: Clock, count: null, badge: false },
  ];
  return (
    <nav aria-label={t("Review")} className="flex flex-col gap-1">
      {links.map((l) => {
        const active = pathname.startsWith(l.href);
        const Icon = l.icon;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2.5 rounded-xl p-2.5 text-[13.5px] outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${active ? "bg-white/10 text-white" : "text-[#B9B8BA] hover:text-white"}`}
          >
            <Icon size={16} aria-hidden="true" />
            {l.label}
            {l.count !== null ? (
              <b className={`ml-auto rounded-full px-2 py-0.5 text-[11px] ${l.badge ? "bg-rose-strong font-semibold text-white" : "font-medium"}`}>{l.count}</b>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
