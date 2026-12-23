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
    <Tag className="font-serif text-[34px] leading-[1.05] tracking-tight text-ink">
      {children}
      {emphasis ? (
        <>
          {" "}
          <em className="font-serif text-rose italic">{emphasis}</em>
        </>
      ) : null}
    </Tag>
  )
}
