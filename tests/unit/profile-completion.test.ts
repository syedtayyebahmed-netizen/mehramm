import { describe, it, expect } from "vitest";
import { COMPLETION_FIELDS, profileCompletion } from "@/lib/profile-completion";

const full = Object.fromEntries(COMPLETION_FIELDS.map((f) => [f, "x"])) as Record<(typeof COMPLETION_FIELDS)[number], string>;

describe("profileCompletion", () => {
  it("is 100% with nothing missing when all 10 fields are filled", () => {
    expect(profileCompletion(full)).toEqual({ percent: 100, firstMissing: null });
  });
  it("is 90% when only family_intro is null", () => {
    expect(profileCompletion({ ...full, family_intro: null })).toEqual({ percent: 90, firstMissing: "family_intro" });
  });
  it("treats whitespace-only and empty strings as missing", () => {
    expect(profileCompletion({ ...full, family_intro: "   " })).toEqual({ percent: 90, firstMissing: "family_intro" });
    expect(profileCompletion({ ...full, city: "" }).firstMissing).toBe("city");
  });
  it("is 0% for an empty object, first missing is full_name", () => {
    expect(profileCompletion({})).toEqual({ percent: 0, firstMissing: "full_name" });
  });
});
