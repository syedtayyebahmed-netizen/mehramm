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
