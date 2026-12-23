import type { ReactNode } from "react"

const tones = {
  sand: "bg-sand text-body",
  mint: "bg-success-tint text-success-strong",
  rose: "bg-error-tint text-rose-ink",
  white: "bg-surface text-body shadow-[inset_0_0_0_1px_var(--color-line)]",
} as const

export function Note({
  tone,
  icon,
  children,
}: {
  tone: keyof typeof tones
  icon?: ReactNode
  children: ReactNode
}) {
  return (
    <div className={`flex gap-2.5 rounded-[18px] px-3.5 py-3 text-[12.5px] leading-[1.45] ${tones[tone]}`}>
      {icon ? <span className="mt-px flex shrink-0">{icon}</span> : null}
      <div className="min-w-0">{children}</div>
    </div>
  )
}
