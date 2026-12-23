import { describe, it, expect } from "vitest";
import { resolveSearchGender } from "@/lib/search-gender";

describe("resolveSearchGender", () => {
  it("prefers the explicit param", () => expect(resolveSearchGender("male", "female")).toBe("male"));
  it("falls back to the member preference", () => expect(resolveSearchGender(undefined, "male")).toBe("male"));
  it("falls back to female when unset", () => expect(resolveSearchGender(undefined, null)).toBe("female"));
});
