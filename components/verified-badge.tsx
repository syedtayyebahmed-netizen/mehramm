import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { box: "gap-[3px] px-1.5 py-0.5 text-[10px]", icon: 10 },
  md: { box: "gap-1 px-2 py-[3px] text-xs", icon: 12 },
  lg: { box: "gap-[5px] px-2.5 py-1 text-[13px]", icon: 14 },
};

export function VerifiedBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const c = sizes[size] ?? sizes.md;
  return (
    <span className={cn("inline-flex items-center rounded-full bg-success-tint font-semibold text-success-strong", c.box)}>
      <svg
        width={c.icon}
        height={c.icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3.2v5.6c0 4.5-3 7.9-7 9.2-4-1.3-7-4.7-7-9.2V6.2z" />
        <path d="M9 12l2.2 2.2L15.5 10" />
      </svg>
      {t("Verified")}
    </span>
  );
}
