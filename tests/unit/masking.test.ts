import { describe, it, expect } from "vitest";
import { maskName, ageFromDob } from "@/lib/masking";

describe("maskName", () => {
  it("keeps first initial + surname", () => { expect(maskName("Sana Zaidi")).toBe("S. Zaidi"); });
  it("handles three-part names", () => { expect(maskName("Ahmed Raza Zaidi")).toBe("A. Zaidi"); });
  it("handles a single name", () => { expect(maskName("Ali")).toBe("A. Ali"); });
});
describe("ageFromDob", () => {
  it("computes whole years", () => { expect(ageFromDob("2000-01-01")).toBeGreaterThanOrEqual(25); });
});
