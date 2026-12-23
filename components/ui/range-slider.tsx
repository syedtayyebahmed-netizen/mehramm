"use client"

import { useState } from "react"
import { t } from "@/lib/i18n"

const THUMB = 24

// Native-input styling for the two overlaid range inputs. The inputs ignore pointer events
// (so the stacked pair doesn't block each other); only their thumbs accept them.
const input =
  "pointer-events-none absolute inset-0 h-[30px] w-full appearance-none bg-transparent outline-none " +
  "[&::-webkit-slider-runnable-track]:appearance-none [&::-webkit-slider-runnable-track]:bg-transparent " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:shadow-[0_2px_8px_#0003,inset_0_0_0_6px_var(--color-rose)] " +
  "[&::-moz-range-track]:bg-transparent " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-surface [&::-moz-range-thumb]:shadow-[0_2px_8px_#0003,inset_0_0_0_6px_var(--color-rose)] " +
  "focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-ink/30 " +
  "focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-ink/30"

export function RangeSlider({
  minName,
  maxName,
  min,
  max,
  defaultValue,
  label,
}: {
  minName: string
  maxName: string
  min: number
  max: number
  defaultValue: [number, number]
  label?: string
}) {
  const [lo, setLo] = useState(defaultValue[0])
  const [hi, setHi] = useState(defaultValue[1])

  const pos = (v: number) => `calc(${THUMB / 2}px + (100% - ${THUMB}px) * ${(v - min) / (max - min)})`
  // When both thumbs sit at the top end, lift the low thumb so it can still be dragged down.
  const loOnTop = lo >= (min + max) / 2

  return (
    <div>
      <div className="mx-1 mb-[7px] flex items-baseline justify-between text-[12.5px] font-medium text-body">
        {label ? <span>{label}</span> : <span />}
        <output className="text-[12.5px] font-semibold text-ink" aria-live="polite">
          {lo} – {hi}
        </output>
      </div>
      <div className="relative mx-1.5 h-[30px]">
        <div className="absolute inset-x-0 top-[13px] h-1 rounded-full bg-track" />
        <div
          className="absolute top-[13px] h-1 rounded-full bg-rose"
          style={{ left: pos(lo), right: `calc(100% - ${pos(hi)})` }}
        />
        <input
          type="range"
          name={minName}
          min={min}
          max={max}
          step={1}
          value={lo}
          onChange={(e) => setLo(Math.min(Number(e.target.value), hi))}
          aria-label={t("Minimum age")}
          className={`${input} ${loOnTop ? "z-20" : "z-10"}`}
        />
        <input
          type="range"
          name={maxName}
          min={min}
          max={max}
          step={1}
          value={hi}
          onChange={(e) => setHi(Math.max(Number(e.target.value), lo))}
          aria-label={t("Maximum age")}
          className={`${input} ${loOnTop ? "z-10" : "z-20"}`}
        />
      </div>
    </div>
  )
}
