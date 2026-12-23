import { auraPalette, initialsFromMasked } from "@/lib/aura";
import { cn } from "@/lib/utils";

export type AuraSize = "tile" | "card" | "hero" | "round" | "dot";

const sizes: Record<AuraSize, string> = {
  tile: "h-[60px] w-[60px] rounded-[20px] text-[22px]",
  card: "h-[70px] w-[62px] rounded-2xl text-[24px]",
  hero: "h-[118px] w-full rounded-[20px] text-[44px]",
  round: "h-[42px] w-[42px] rounded-full text-[16px]",
  dot: "h-[18px] w-[18px] rounded-full text-[0px]",
};

export function AuraAvatar({
  id,
  masked,
  size,
  className,
}: {
  id: string;
  masked: string | null;
  size: AuraSize;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("aura flex shrink-0 items-center justify-center", `aura-${auraPalette(id)}`, sizes[size], className)}
    >
      {size !== "dot" ? (
        <span className="relative z-10 font-serif leading-none tracking-[1px] text-white/95">
          {initialsFromMasked(masked)}
        </span>
      ) : null}
    </div>
  );
}
