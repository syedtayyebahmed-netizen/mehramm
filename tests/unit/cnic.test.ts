import { describe, it, expect } from "vitest";
import { hashCnic, normalizeCnic } from "@/lib/cnic";

describe("normalizeCnic", () => {
  it("strips dashes and spaces to 13 digits", () => { expect(normalizeCnic("35202-1234567-1")).toBe("3520212345671"); });
  it("rejects wrong length", () => { expect(() => normalizeCnic("123")).toThrow(); });
});
describe("hashCnic", () => {
  it("is deterministic for the same input + secret", () => {
    expect(hashCnic("3520212345671", "pepper")).toBe(hashCnic("3520212345671", "pepper"));
  });
  it("differs for different secrets", () => {
    expect(hashCnic("3520212345671", "a")).not.toBe(hashCnic("3520212345671", "b"));
  });
});
