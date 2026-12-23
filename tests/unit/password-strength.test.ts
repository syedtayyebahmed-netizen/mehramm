import { describe, expect, it } from "vitest";
import { passwordStrength } from "@/lib/password-strength";

describe("passwordStrength", () => {
  it("empty is score 0 with 8 remaining", () => {
    expect(passwordStrength("")).toEqual({ score: 0, remaining: 8 });
  });
  it("1-3 chars is score 1", () => {
    expect(passwordStrength("abc").score).toBe(1);
  });
  it("4-7 chars is score 2 and counts remaining", () => {
    expect(passwordStrength("abcdefg")).toEqual({ score: 2, remaining: 1 });
  });
  it("8 chars is score 3", () => {
    expect(passwordStrength("abcdefgh")).toEqual({ score: 3, remaining: 0 });
  });
  it("8+ chars with two character classes is score 4", () => {
    expect(passwordStrength("abcdefG1").score).toBe(4);
  });
  it("only one extra class stays at 3", () => {
    expect(passwordStrength("abcdefgh!").score).toBe(3);
  });
});
