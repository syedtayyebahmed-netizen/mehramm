import { describe, it, expect } from "vitest";
import { basicDetailsSchema, familyBackgroundSchema, matchPreferencesSchema } from "@/lib/validation";

const valid = { full_name: "Ahmed Raza Zaidi", date_of_birth: "1994-04-12", gender: "male", marital_status: "never_married", city: "Lahore" };

describe("basicDetailsSchema", () => {
  it("accepts a valid payload", () => { expect(basicDetailsSchema.safeParse(valid).success).toBe(true); });
  it("rejects an under-18 date of birth", () => {
    expect(basicDetailsSchema.safeParse({ ...valid, date_of_birth: new Date().toISOString().slice(0, 10) }).success).toBe(false);
  });
  it("rejects an empty name", () => { expect(basicDetailsSchema.safeParse({ ...valid, full_name: "" }).success).toBe(false); });
});

describe("familyBackgroundSchema", () => {
  const valid = { father_name: "Syed Iftikhar", sect: "Shia", education: "Bachelor's", profession: "Engineer", sub_lineage: "Zaidi", family_intro: "A Syed family from Karachi." };
  it("accepts a valid payload", () => { expect(familyBackgroundSchema.safeParse(valid).success).toBe(true); });
  it("requires father_name", () => { expect(familyBackgroundSchema.safeParse({ ...valid, father_name: "" }).success).toBe(false); });
  it("rejects an unknown sect", () => { expect(familyBackgroundSchema.safeParse({ ...valid, sect: "Nope" }).success).toBe(false); });
  it("rejects a family_intro over 300 chars", () => { expect(familyBackgroundSchema.safeParse({ ...valid, family_intro: "x".repeat(301) }).success).toBe(false); });
  it("allows omitting optional sub_lineage and family_intro", () => {
    expect(familyBackgroundSchema.safeParse({ father_name: "A B", sect: "Sunni", education: "Master's", profession: "Doctor" }).success).toBe(true);
  });
});

describe("matchPreferencesSchema", () => {
  const valid = { pref_looking_for: "male", pref_age_min: 25, pref_age_max: 35, pref_cities: ["Karachi"], pref_sect: "Shia", pref_min_education: "Bachelor's", pref_marital_status: "never_married" };
  it("accepts a valid payload", () => { expect(matchPreferencesSchema.safeParse(valid).success).toBe(true); });
  it("rejects age_min greater than age_max", () => { expect(matchPreferencesSchema.safeParse({ ...valid, pref_age_min: 40, pref_age_max: 30 }).success).toBe(false); });
  it("rejects out-of-range ages", () => { expect(matchPreferencesSchema.safeParse({ ...valid, pref_age_min: 5 }).success).toBe(false); });
  it("accepts an empty cities list and omitted optionals", () => {
    expect(matchPreferencesSchema.safeParse({ pref_looking_for: "female", pref_age_min: 20, pref_age_max: 40, pref_cities: [] }).success).toBe(true);
  });
});
