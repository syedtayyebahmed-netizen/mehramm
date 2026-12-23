"use client";
import { useOptimistic, useTransition } from "react";
import { setShortlisted } from "@/app/(app)/actions";
import { t } from "@/lib/i18n";

export function ShortlistButton({ profileId, isSaved }: { profileId: string; isSaved: boolean }) {
  const [pending, start] = useTransition();
  const [saved, setOptimistic] = useOptimistic(isSaved);
  return (
    <button
      type="button"
      aria-label={t("Save to shortlist")}
      aria-pressed={isSaved}
      disabled={pending}
      onClick={() => {
        const next = !isSaved;
        start(async () => {
          setOptimistic(next);
          await setShortlisted(profileId, next);
        });
      }}
      className="flex items-center justify-center disabled:opacity-50"
      style={{ width: "36px", height: "36px" }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          stroke="#0F3D3A" strokeWidth="1.5"
          fill={saved ? "#0F3D3A" : "rgba(15,61,58,0.1)"} />
      </svg>
    </button>
  );
}
