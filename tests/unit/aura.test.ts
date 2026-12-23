import { describe, it, expect } from "vitest";
import { auraPalette, initialsFromMasked } from "@/lib/aura";

describe("auraPalette", () => {
  it("is deterministic and within 1-5", () => {
    expect(auraPalette("abc")).toBe(auraPalette("abc"));
    expect([1, 2, 3, 4, 5]).toContain(auraPalette("abc"));
  });
  it("spreads across palettes", () => {
    const seen = new Set<number>();
    for (let i = 0; i < 50; i++) seen.add(auraPalette(crypto.randomUUID()));
    expect(seen.size).toBeGreaterThanOrEqual(3);
  });
});

describe("initialsFromMasked", () => {
  it("handles names", () => {
    expect(initialsFromMasked("S. Bukhari")).toBe("S.B");
    expect(initialsFromMasked("Bukhari")).toBe("B");
    expect(initialsFromMasked(null)).toBe("?");
    expect(initialsFromMasked("")).toBe("?");
  });
});
