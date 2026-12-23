export const COMPLETION_FIELDS = [
  "full_name",
  "date_of_birth",
  "gender",
  "marital_status",
  "city",
  "father_name",
  "sect",
  "education",
  "profession",
  "family_intro",
] as const;

export type CompletionField = (typeof COMPLETION_FIELDS)[number];

export const COMPLETION_PROMPTS: Record<CompletionField, string> = {
  full_name: "Add your full name",
  date_of_birth: "Add your date of birth",
  gender: "Add your gender",
  marital_status: "Add your marital status",
  city: "Add your city",
  father_name: "Add your father's name",
  sect: "Add your sect",
  education: "Add your education",
  profession: "Add your profession",
  family_intro: "Add a family introduction",
};

export function profileCompletion(p: Partial<Record<CompletionField, string | null>>): {
  percent: number;
  firstMissing: CompletionField | null;
} {
  const missing = COMPLETION_FIELDS.filter((f) => !p[f] || p[f]!.trim() === "");
  const filled = COMPLETION_FIELDS.length - missing.length;
  return {
    percent: Math.round((filled / COMPLETION_FIELDS.length) * 100),
    firstMissing: missing[0] ?? null,
  };
}
