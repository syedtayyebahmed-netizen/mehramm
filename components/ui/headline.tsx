import type { ReactNode } from "react"

export function Headline({
  children,
  emphasis,
  as: Tag = "h1",
}: {
  children: ReactNode
  emphasis?: string
  as?: "h1" | "h2"
}) {
  return (
    <Tag className="font-sans text-[31px] font-semibold leading-[1.06] tracking-[-1.3px] text-ink">
      {children}
      {emphasis ? (
        <>
          {" "}
          <em className="font-serif text-[1.1em] font-normal italic tracking-[-0.4px] text-rose">{emphasis}</em>
        </>
      ) : null}
    </Tag>
  )
}
