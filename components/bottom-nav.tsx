"use client";

import Link from "next/link";

type NavItemId = "home" | "search" | "shortlist" | "notifications" | "profile";

const navItems: { id: NavItemId; label: string; icon: string; badge?: boolean }[] = [
  {
    id: "home",
    label: "Home",
    icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  },
  {
    id: "search",
    label: "Search",
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  },
  {
    id: "shortlist",
    label: "Shortlist",
    icon: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  },
  {
    id: "notifications",
    label: "Alerts",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-9.33-5M13 21a2 2 0 01-4 0",
    badge: true,
  },
  {
    id: "profile",
    label: "Profile",
    icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
  },
];

export function BottomNav({ active = "home" }: { active?: NavItemId }) {
  return (
    <div className="bg-surface border-t border-border flex" style={{ paddingBottom: "20px", paddingTop: "8px" }}>
      {navItems.map((item) => {
        const isActive = item.id === active;
        const content = (
          <>
            <div className="relative">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                style={{ color: isActive ? "#0F3D3A" : "#6B665C" }}
              >
                <path
                  d={item.icon}
                  stroke="currentColor"
                  strokeWidth={isActive ? "2" : "1.5"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill={isActive ? "rgba(15,61,58,0.08)" : "none"}
                />
              </svg>
              {item.badge && (
                <div
                  className="absolute rounded-full bg-error"
                  style={{ width: "8px", height: "8px", top: "-2px", right: "-2px", border: "1.5px solid white" }}
                ></div>
              )}
            </div>
            <span
              className="font-body"
              style={{
                fontSize: "11px",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "#0F3D3A" : "#6B665C",
              }}
            >
              {item.label}
            </span>
            {isActive && (
              <div
                className="absolute top-0 rounded-full bg-primary"
                style={{ width: "24px", height: "3px", borderRadius: "0 0 4px 4px", top: 0 }}
              ></div>
            )}
          </>
        );

        if (item.id === "search") {
          return (
            <Link
              key={item.id}
              href="/search"
              className="flex-1 flex flex-col items-center gap-1 relative"
              style={{ minHeight: "44px", paddingTop: "4px" }}
            >
              {content}
            </Link>
          );
        }

        if (item.id === "home") {
          return (
            <Link
              key={item.id}
              href="/home"
              className="flex-1 flex flex-col items-center gap-1 relative"
              style={{ minHeight: "44px", paddingTop: "4px" }}
            >
              {content}
            </Link>
          );
        }

        if (item.id === "shortlist") {
          return (
            <Link
              key={item.id}
              href="/shortlist"
              className="flex-1 flex flex-col items-center gap-1 relative"
              style={{ minHeight: "44px", paddingTop: "4px" }}
            >
              {content}
            </Link>
          );
        }

        if (item.id === "profile") {
          return (
            <Link
              key={item.id}
              href="/me"
              className="flex-1 flex flex-col items-center gap-1 relative"
              style={{ minHeight: "44px", paddingTop: "4px" }}
            >
              {content}
            </Link>
          );
        }

        return (
          <div
            key={item.id}
            className="flex-1 flex flex-col items-center gap-1 relative opacity-40"
            style={{ minHeight: "44px", paddingTop: "4px" }}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
