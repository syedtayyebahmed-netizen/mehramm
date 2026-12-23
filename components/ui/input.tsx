import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-[52px] w-full min-w-0 rounded-2xl border-0 bg-surface px-4 text-[14.5px] text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-subtle focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink),0_0_0_4px_#17131A0d] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-[inset_0_0_0_1.5px_var(--color-error)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
