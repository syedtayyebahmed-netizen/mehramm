"use client";
import { useOptimistic, useTransition } from "react";
import { setShortlisted } from "@/app/(app)/actions";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ShortlistButton({
  profileId,
  isSaved,
  tone = "rose",
}: {
  profileId: string;
  isSaved: boolean;
  tone?: "rose" | "plain";
}) {
  const [pending, start] = useTransition();
  const [saved, setOptimistic] = useOptimistic(isSaved);
  return (
    <button
      type="button"
      aria-label={t("Save to shortlist")}
      aria-pressed={saved}
      disabled={pending}
      onClick={() => {
        const next = !saved;
        start(async () => {
          setOptimistic(next);
          await setShortlisted(profileId, next);
        });
      }}
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-50",
        saved
          ? "bg-rose-strong text-white shadow-[0_8px_18px_#E0446D55]"
          : tone === "rose"
            ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]"
            : "text-ink",
      )}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6.5 4h11v16.5L12 16.8 6.5 20.5z" />
      </svg>
    </button>
  );
}
