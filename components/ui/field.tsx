import type { ReactNode } from "react"

export function Field({
  label,
  htmlFor,
  hint,
  aside,
  icon,
  trailing,
  children,
}: {
  label: string
  htmlFor: string
  hint?: string
  aside?: string
  icon?: ReactNode
  trailing?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="mt-3.5">
      <label
        htmlFor={htmlFor}
        className="mx-1 mb-[7px] flex items-baseline justify-between text-[12.5px] font-medium text-body"
      >
        <span>{label}</span>
        {aside ? <span className="text-[11.5px] font-normal text-subtle">{aside}</span> : null}
      </label>
      <div className="flex items-center gap-2.5 rounded-2xl bg-surface px-4 shadow-[inset_0_0_0_1px_var(--color-line)] focus-within:shadow-[inset_0_0_0_1.5px_var(--color-ink),0_0_0_4px_#17131A0d] [&_input]:h-[52px] [&_input]:min-w-0 [&_input]:flex-1 [&_input]:bg-transparent [&_input]:text-[14.5px] [&_input]:text-ink [&_input]:outline-none [&_input]:placeholder:text-subtle [&_select]:h-[52px] [&_select]:min-w-0 [&_select]:flex-1 [&_select]:bg-transparent [&_select]:text-[14.5px] [&_select]:text-ink [&_select]:outline-none [&_textarea]:min-h-[86px] [&_textarea]:min-w-0 [&_textarea]:flex-1 [&_textarea]:resize-none [&_textarea]:bg-transparent [&_textarea]:py-3.5 [&_textarea]:text-[13.5px] [&_textarea]:leading-snug [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea]:placeholder:text-subtle">
        {icon ? <span className="flex shrink-0 text-faint">{icon}</span> : null}
        {children}
        {trailing ? <span className="ml-auto flex shrink-0 text-subtle">{trailing}</span> : null}
      </div>
      {hint ? <p className="mx-1 mt-1.5 text-[11.5px] text-subtle">{hint}</p> : null}
    </div>
  )
}
