import { z } from "zod";

const eighteenYearsAgo = () => { const d = new Date(); d.setFullYear(d.getFullYear() - 18); return d; };

export const basicDetailsSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter the full name"),
  date_of_birth: z.coerce.date().max(eighteenYearsAgo(), "Must be at least 18"),
  gender: z.enum(["male", "female"]),
  marital_status: z.enum(["never_married", "divorced", "widowed", "khula"]),
  city: z.string().trim().min(2, "Please select a city"),
});

export type BasicDetails = z.infer<typeof basicDetailsSchema>;

export const SECT_OPTIONS = ["Shia", "Sunni", "Other"] as const;
export const EDUCATION_OPTIONS = ["Matric", "Intermediate", "Bachelor's", "Master's", "Doctorate", "Other"] as const;
export const CITY_OPTIONS = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Gujranwala", "Bahawalpur"] as const;

export const familyBackgroundSchema = z.object({
  father_name: z.string().trim().min(2, "Please enter the father's name"),
  sect: z.enum(SECT_OPTIONS),
  sub_lineage: z.string().trim().optional().or(z.literal("")),
  education: z.enum(EDUCATION_OPTIONS),
  profession: z.string().trim().min(2, "Please enter a profession"),
  family_intro: z.string().trim().max(300, "Keep it under 300 characters").optional().or(z.literal("")),
});
export type FamilyBackground = z.infer<typeof familyBackgroundSchema>;

export const matchPreferencesSchema = z.object({
  pref_looking_for: z.enum(["male", "female"]),
  pref_age_min: z.coerce.number().int().min(18).max(99),
  pref_age_max: z.coerce.number().int().min(18).max(99),
  pref_cities: z.array(z.string().trim().min(1)).optional().default([]),
  pref_sect: z.enum(SECT_OPTIONS).optional().or(z.literal("")),
  pref_sub_lineage: z.string().trim().optional().or(z.literal("")),
  pref_min_education: z.enum(EDUCATION_OPTIONS).optional().or(z.literal("")),
  pref_marital_status: z.enum(["never_married", "divorced", "widowed", "khula"]).optional().or(z.literal("")),
}).refine((d) => d.pref_age_min <= d.pref_age_max, { message: "Minimum age must be ≤ maximum age", path: ["pref_age_min"] });
export type MatchPreferences = z.infer<typeof matchPreferencesSchema>;
