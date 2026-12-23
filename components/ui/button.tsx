import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:ring-4 focus-visible:ring-ink/20 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ink: "bg-ink text-white hover:bg-ink/90",
        rose: "bg-rose-strong text-white shadow-[0_10px_24px_#C42B5545] hover:bg-rose-strong/90",
        white: "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-sand",
      },
      size: {
        lg: "h-[54px] w-full text-[15px]",
        sm: "h-[42px] w-auto px-[18px] text-[13.5px]",
      },
    },
    defaultVariants: {
      variant: "ink",
      size: "lg",
    },
  }
)

function Button({
  className,
  variant = "ink",
  size = "lg",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
