import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(path.resolve(__dirname, "../../app/globals.css"), "utf8");
const themeBlock = css.match(/@theme\s*\{[\s\S]*?\n\}/)?.[0] ?? "";

function color(ref: string): string {
  if (/^#[0-9a-f]{6}$/i.test(ref)) return ref;
  const m = themeBlock.match(new RegExp(`--color-${ref}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`token ${ref} not found in @theme`);
  return m[1];
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const pairs: [fg: string, bg: string, min: number][] = [
  ["ink", "paper", 4.5], ["#FFFFFF", "ink", 4.5],
  ["#FFFFFF", "rose-strong", 4.5], ["rose-strong", "paper", 4.5],
  ["subtle", "paper", 4.5], ["subtle", "surface", 4.5], ["body", "paper", 4.5],
  ["rose-ink", "rose-tint", 4.5], ["rose", "paper", 3],
  ["#FFFFFF", "success-strong", 4.5], ["success-strong", "success-tint", 4.5],
  ["warning-strong", "warning-tint", 4.5], ["warning-strong", "paper", 4.5],
  ["error", "paper", 4.5], ["#FFFFFF", "error", 4.5],
  ["body", "track", 4.5], ["body", "sand", 4.5], ["rose-ink", "error-tint", 4.5],
  ["body", "rose-tint", 4.5], ["subtle", "sand", 4.5],
  // Splash: white text on the lightest aura-1 stop (#FFD1B8) under the 60% ink scrim
  ["#FFFFFF", "#745F59", 4.5],
  // Welcome chips are opaque (bg-surface / bg-ink), so no compositing over the aura is needed
  ["ink", "surface", 4.5],
  // Pending timeline / Draft saved
  ["success-strong", "paper", 4.5], ["success-strong", "surface", 4.5],
  ["error", "surface", 4.5], ["subtle", "surface", 4.5], ["rose-strong", "paper", 4.5],
  // Home / My profile: nudge card text (white 80% over ink), chip text on surface
  ["#D1D0D1", "ink", 4.5], ["body", "surface", 4.5],
  // Glass labels over an aura (profile back link, "Photo hidden" label, ProfileCard feature chips):
  // white on bg-ink/80 over the lightest aura stop in globals.css (#FFF0C2, aura-5).
  // Composite = 0.8*ink(#17131A) + 0.2*#FFF0C2:
  //   R 0.8*23+0.2*255=69.4->69 (45), G 0.8*19+0.2*240=63.2->63 (3F), B 0.8*26+0.2*194=59.6->60 (3C) => #453F3C
  ["#FFFFFF", "#453F3C", 4.5],
  // Admin console: inactive sidebar links (white 70% over ink = #B9B8BA), active link (white on white/10 over ink = #2E2B31),
  // queue wait time on a selected (surface) row, rejected chip on error-tint
  ["#B9B8BA", "ink", 4.5], ["#FFFFFF", "#2E2B31", 4.5],
  ["warning-strong", "surface", 4.5], ["error", "error-tint", 4.5],
];

describe("Editorial Rose theme", () => {
  it.each(pairs)("%s on %s meets %d:1", (fg, bg, min) =>
    expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(min));

  it("globals.css disables animations for reduced motion", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation: none/);
  });

  it("aura and motion classes live in @layer components so utilities override them", () => {
    const start = css.indexOf("@layer components");
    expect(start).toBeGreaterThan(-1);
    let depth = 0, end = -1;
    for (let i = css.indexOf("{", start); i < css.length; i++) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}" && --depth === 0) { end = i; break; }
    }
    const block = css.slice(start, end);
    for (const sel of [".aura {", ".aura-1 {", ".aura::after {", ".animate-drift {", ".animate-pulse-ring {"]) {
      expect(block).toContain(sel);
    }
  });
});
