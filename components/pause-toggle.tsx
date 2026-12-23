"use client";
import { useOptimistic, useTransition } from "react";
import { setPaused } from "@/app/(app)/actions";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PauseToggle({ paused }: { paused: boolean }) {
  const [pending, start] = useTransition();
  const [isPaused, setOptimistic] = useOptimistic(paused);
  return (
    <div className="flex items-center gap-3 py-3">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
        className="shrink-0 text-faint"
      >
        <path d="M9 5v14M15 5v14" />
      </svg>
      <span id="pause-label" className="min-w-0 flex-1 text-[13.5px] text-ink">
        {t("Pause my profile")}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isPaused}
        aria-labelledby="pause-label"
        disabled={pending}
        onClick={() => {
          const next = !isPaused;
          start(async () => {
            setOptimistic(next);
            await setPaused(next);
          });
        }}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50",
          isPaused ? "bg-ink" : "bg-subtle",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-6 w-6 rounded-full bg-surface shadow transition-all",
            isPaused ? "left-[22px]" : "left-0.5",
          )}
        />
      </button>
    </div>
  );
}
