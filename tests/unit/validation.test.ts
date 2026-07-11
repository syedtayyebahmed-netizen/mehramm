import { describe, it, expect } from "vitest";
import { basicDetailsSchema } from "@/lib/validation";

const valid = { full_name: "Ahmed Raza Zaidi", date_of_birth: "1994-04-12", gender: "male", marital_status: "never_married", city: "Lahore" };

describe("basicDetailsSchema", () => {
  it("accepts a valid payload", () => { expect(basicDetailsSchema.safeParse(valid).success).toBe(true); });
  it("rejects an under-18 date of birth", () => {
    expect(basicDetailsSchema.safeParse({ ...valid, date_of_birth: new Date().toISOString().slice(0, 10) }).success).toBe(false);
  });
  it("rejects an empty name", () => { expect(basicDetailsSchema.safeParse({ ...valid, full_name: "" }).success).toBe(false); });
});
