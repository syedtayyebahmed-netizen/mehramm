import Link from "next/link";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type NavItemId = "home" | "search" | "shortlist" | "notifications" | "profile";

const navItems: { id: NavItemId; label: string; href?: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Home", href: "/home", icon: <path d="M4 10.5L12 4l8 6.5V19a1 1 0 01-1 1h-4.5v-5.5h-5V20H5a1 1 0 01-1-1z" /> },
  {
    id: "search",
    label: "Search",
    href: "/search",
    icon: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4-4" />
      </>
    ),
  },
  { id: "shortlist", label: "Shortlist", href: "/shortlist", icon: <path d="M6.5 4h11v16.5L12 16.8 6.5 20.5z" /> },
  {
    id: "notifications",
    label: "Alerts",
    icon: (
      <>
        <path d="M6 9a6 6 0 1112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" />
        <path d="M10.3 20a1.9 1.9 0 003.4 0" />
      </>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    href: "/me",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.8" />
        <path d="M4.5 20c1.2-3.6 4.2-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
      </>
    ),
  },
];

export function BottomNav({ active = "home" }: { active?: NavItemId }) {
  return (
    <nav
      aria-label={t("Main navigation")}
      className="sticky bottom-5 z-30 mx-auto mt-auto flex w-fit gap-0.5 rounded-full bg-ink p-1.5 shadow-[0_14px_30px_#17131A40]"
    >
      {navItems.map((item) => {
        const isActive = item.id === active;
        const label = t(item.label);
        const cls = cn(
          "relative flex h-[46px] min-w-[46px] items-center justify-center gap-[7px] rounded-full text-[13px] font-medium",
          isActive ? "bg-surface px-[15px] text-ink" : "text-white/70",
        );
        const inner = (
          <>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {item.icon}
            </svg>
            {isActive ? <span>{label}</span> : <span className="sr-only">{label}</span>}
          </>
        );
        if (!item.href) {
          return (
            <span key={item.id} aria-disabled="true" className={cn(cls, "opacity-60")}>
              {inner}
            </span>
          );
        }
        return (
          <Link key={item.id} href={item.href} aria-current={isActive ? "page" : undefined} className={cls}>
            {inner}
          </Link>
        );
      })}
    </nav>
  );
}
