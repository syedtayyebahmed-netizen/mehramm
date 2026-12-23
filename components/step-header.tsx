import Link from "next/link"
import { Check, ChevronLeft } from "lucide-react"
import { t } from "@/lib/i18n"

export function StepHeader({
  step,
  backHref,
  saved,
}: {
  step: 0 | 1 | 2 | 3 | 4
  backHref: string
  saved?: boolean
}) {
  const label =
    step === 0
      ? t("Getting started")
      : step === 4
        ? `${t("Step 4 of 4")} · ${t("Last one")}`
        : `${t("Step")} ${step} ${t("of")} 4`
  return (
    <div>
      <div className="flex items-center gap-3 px-[22px] pt-1.5">
        <Link
          href={backHref}
          aria-label={t("Back")}
          className="grid size-[42px] shrink-0 place-items-center rounded-full bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </Link>
        <div className="flex flex-1 gap-[5px]" aria-hidden>
          {[1, 2, 3, 4].map((n) => (
            <i
              key={n}
              className={`h-[5px] flex-1 rounded-full ${n < step ? "bg-ink" : n === step ? "bg-rose" : "bg-track"}`}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-[22px] pt-4 text-xs text-subtle">
        <span>{label}</span>
        {saved ? (
          <span className="flex items-center gap-1 text-[11.5px] font-medium text-success-strong">
            <Check className="size-3" aria-hidden />
            {t("Draft saved")}
          </span>
        ) : null}
      </div>
    </div>
  )
}
