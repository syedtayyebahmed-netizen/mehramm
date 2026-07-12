# Phase 2A — Extended Profile (Family Background + Match Preferences) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Add banani onboarding Steps 3 (Family Background) & 4 (Match Preferences) — new `profiles` columns, two new onboarding screens+actions, submission moved to the final step, the non-identifying family fields surfaced on the masked profile, and all family fields shown to reviewers.

**Architecture:** New nullable columns on `profiles` (no new tables/RLS); zod schemas in `lib/validation.ts`; server actions in `app/(app)/actions.ts`; two new onboarding routes ported from banani; the masked `public_profiles` view recreated to append 5 family fields. Migration is applied by the USER (`supabase db push` is blocked for the agent by the security classifier).

**Tech Stack:** Next.js 16 App Router, TS, Tailwind v4, `@supabase/ssr`, zod, Vitest. Hosted Supabase.

## Global Constraints

- **Storage = columns on `profiles`. No new tables, no new RLS.** Existing `profiles_owner_update`, `profiles_reviewer_select`, `public_profiles` view, and the status guard already cover the new columns.
- **Onboarding order (banani):** account-type → basic(1) → cnic(2) → family(3) → preferences(4) → `/pending`. `submitCnic` no longer sets `status='pending_review'`; the Match-Preferences action does.
- **Masked view exposes** `sect, education, profession, sub_lineage, family_intro` for verified profiles — NEVER `father_name` or any `pref_*` column.
- **`family_intro` warning (verbatim):** "Do not add your mobile number or other contact details here — only family and background information. This is shown publicly before contact."
- **i18n:** English-as-key `t('...')` for banani copy; existing dot-keys kept; no `messages/en.json` edits.
- Banani sources: `docs/design/banani/screens/ProfileStep3.jsx` (family), `ProfileStep4.jsx` (preferences), `MaskedProfile.jsx` (profile detail).
- Existing tests stay green (23 unit + 15 integration). Every task ends with a commit.
- Migration `db push` is USER-run; the implementer writes the SQL and STOPS for the controller to coordinate the push before running integration tests that need it.

---

## Task 1: Validation schemas + option lists (TDD)

**Files:**
- Modify: `lib/validation.ts`
- Modify: `tests/unit/validation.test.ts`

**Interfaces:**
- Produces: `familyBackgroundSchema`, `matchPreferencesSchema`, `SECT_OPTIONS`, `EDUCATION_OPTIONS`, `CITY_OPTIONS` from `@/lib/validation`.

- [ ] **Step 1: Write failing tests** — append to `tests/unit/validation.test.ts`:
```ts
import { familyBackgroundSchema, matchPreferencesSchema } from "@/lib/validation";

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
```

- [ ] **Step 2: Run to see it fail** — `npm test -- validation` → FAIL (schemas not exported).

- [ ] **Step 3: Implement in `lib/validation.ts`** (append; keep existing `basicDetailsSchema`):
```ts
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
```

- [ ] **Step 4: Run to verify pass** — `npm test -- validation` → PASS.
- [ ] **Step 5: Full unit + build** — `npm test` (green), `npm run build` (compiles).
- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat(profile): family + match-preference validation schemas + option lists"`

---

## Task 2: Migration 0008 — new columns + masked view (USER-run push)

**Files:**
- Create: `supabase/migrations/0008_extended_profile.sql`
- Create: `tests/integration/extended-profile.test.ts`

**Interfaces:**
- Produces (DB): family + preference columns on `profiles`; `public_profiles` view additionally exposing `sect, education, profession, sub_lineage, family_intro`.

- [ ] **Step 1: Write the migration** `supabase/migrations/0008_extended_profile.sql`:
```sql
alter table profiles
  add column father_name text,
  add column sect text,
  add column sub_lineage text,
  add column education text,
  add column profession text,
  add column family_intro text,
  add column pref_looking_for text,
  add column pref_age_min int,
  add column pref_age_max int,
  add column pref_cities text[],
  add column pref_sect text,
  add column pref_sub_lineage text,
  add column pref_min_education text,
  add column pref_marital_status text;

-- Recreate the masked discovery view to also expose non-identifying matching
-- criteria (sect/education/profession/sub_lineage/family_intro). father_name and
-- all pref_* columns are intentionally NEVER selected here.
create or replace view public_profiles
with (security_invoker = off)
as
  select
    p.id,
    left(p.full_name, 1) || '. ' || split_part(p.full_name, ' ', array_length(string_to_array(p.full_name, ' '), 1)) as masked_name,
    extract(year from age(p.date_of_birth))::int as age,
    p.city,
    p.gender,
    p.sect,
    p.education,
    p.profession,
    p.sub_lineage,
    p.family_intro
  from profiles p
  where p.status = 'verified' and p.is_paused = false;

grant select on public_profiles to authenticated;
```

- [ ] **Step 2: Write the integration test** `tests/integration/extended-profile.test.ts`:
```ts
import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("ext-"));

describe("extended profile columns + masked view", () => {
  it("a member can save family + preference fields on their own row", async () => {
    const { id, client } = await makeUser("ext-owner@example.com");
    const { error } = await client.from("profiles").update({
      father_name: "Syed Iftikhar", sect: "Shia", education: "Bachelor's", profession: "Engineer",
      sub_lineage: "Zaidi", family_intro: "A Syed family.", pref_looking_for: "female",
      pref_age_min: 24, pref_age_max: 33, pref_cities: ["Karachi", "Lahore"],
    }).eq("id", id);
    expect(error).toBeNull();
  });
  it("the masked view exposes family criteria but NOT father_name or preferences", async () => {
    const { id } = await makeUser("ext-verified@example.com");
    const a = admin();
    await a.from("profiles").update({
      full_name: "Sana Zaidi", date_of_birth: "1996-04-12", gender: "female", city: "Lahore",
      sect: "Shia", education: "Master's", profession: "Teacher", sub_lineage: "Zaidi",
      family_intro: "A Syed family from Lahore.", father_name: "Syed Iftikhar",
      pref_looking_for: "male", status: "verified",
    }).eq("id", id);
    const other = await makeUser("ext-other@example.com");
    const { data } = await other.client.from("public_profiles").select("*").eq("id", id).single();
    expect(data?.sect).toBe("Shia");
    expect(data?.education).toBe("Master's");
    expect(data?.profession).toBe("Teacher");
    expect(data?.sub_lineage).toBe("Zaidi");
    expect(data?.family_intro).toBe("A Syed family from Lahore.");
    expect(data).not.toHaveProperty("father_name");
    expect(data).not.toHaveProperty("pref_looking_for");
  });
});
```

- [ ] **Step 3: Commit the migration + test** — `git add -A && git commit -m "feat(profile): 0008 add family+preference columns; masked view exposes family criteria"`. (`npm run build` and `npm test` should still pass — no app code changed yet.)

- [ ] **Step 4: STOP for the USER-run push.** The implementer must NOT run `supabase db push` (blocked by the security classifier). Report **DONE_WITH_CONCERNS**: migration + test committed but UNPUSHED; the integration test (Step 5) is pending the controller getting the user to push 0008.

- [ ] **Step 5 (controller, after user pushes 0008): Run integration test** — `npm run test:int -- extended-profile` → expect 2/2 PASS. If it fails, dispatch a fix.

---

## Task 3: Server actions — submitCnic + saveFamilyBackground + saveMatchPreferences

**Files:**
- Modify: `app/(app)/actions.ts`

**Interfaces:**
- Consumes: `familyBackgroundSchema`, `matchPreferencesSchema` (Task 1); columns (Task 2, pushed).
- Produces: `saveFamilyBackground(formData)`, `saveMatchPreferences(formData)`; modified `submitCnic`.

- [ ] **Step 1: Modify `submitCnic`** — remove the line `await supabase.from("profiles").update({ status: "pending_review" }).eq("id", user.id);` and change the final `redirect("/pending")` to `redirect("/onboarding/family")`. Leave all upload/insert/duplicate logic unchanged.

- [ ] **Step 2: Add `saveFamilyBackground`** to `app/(app)/actions.ts`:
```ts
import { familyBackgroundSchema, matchPreferencesSchema } from "@/lib/validation";

export async function saveFamilyBackground(formData: FormData) {
  const parsed = familyBackgroundSchema.safeParse({
    father_name: formData.get("father_name"),
    sect: formData.get("sect"),
    sub_lineage: formData.get("sub_lineage") ?? "",
    education: formData.get("education"),
    profession: formData.get("profession"),
    family_intro: formData.get("family_intro") ?? "",
  });
  if (!parsed.success) redirect("/onboarding/family?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    father_name: parsed.data.father_name,
    sect: parsed.data.sect,
    sub_lineage: parsed.data.sub_lineage || null,
    education: parsed.data.education,
    profession: parsed.data.profession,
    family_intro: parsed.data.family_intro || null,
  }).eq("id", user.id);
  redirect("/onboarding/preferences");
}
```

- [ ] **Step 3: Add `saveMatchPreferences`** to `app/(app)/actions.ts`:
```ts
export async function saveMatchPreferences(formData: FormData) {
  const parsed = matchPreferencesSchema.safeParse({
    pref_looking_for: formData.get("pref_looking_for"),
    pref_age_min: formData.get("pref_age_min"),
    pref_age_max: formData.get("pref_age_max"),
    pref_cities: formData.getAll("pref_cities"),
    pref_sect: formData.get("pref_sect") ?? "",
    pref_sub_lineage: formData.get("pref_sub_lineage") ?? "",
    pref_min_education: formData.get("pref_min_education") ?? "",
    pref_marital_status: formData.get("pref_marital_status") ?? "",
  });
  if (!parsed.success) redirect("/onboarding/preferences?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    pref_looking_for: parsed.data.pref_looking_for,
    pref_age_min: parsed.data.pref_age_min,
    pref_age_max: parsed.data.pref_age_max,
    pref_cities: parsed.data.pref_cities ?? [],
    pref_sect: parsed.data.pref_sect || null,
    pref_sub_lineage: parsed.data.pref_sub_lineage || null,
    pref_min_education: parsed.data.pref_min_education || null,
    pref_marital_status: parsed.data.pref_marital_status || null,
  }).eq("id", user.id);
  await supabase.from("profiles").update({ status: "pending_review" }).eq("id", user.id);
  redirect("/pending");
}
```

- [ ] **Step 4: Verify** — `npm run build` (compiles); `npm test` (23 green); `npm run test:int -- profile-actions` and `npm run test:int -- cnic-submit` (still pass — CNIC upload/uniqueness behavior unchanged; note submitCnic no longer sets pending but those tests don't assert that).
- [ ] **Step 5: Commit** — `git add -A && git commit -m "feat(profile): move submission to Match Preferences; add family+preferences actions"`

---

## Task 4: Family Background screen (Step 3)

**Files:**
- Create: `app/(app)/onboarding/family/page.tsx`

**Interfaces:**
- Consumes: `saveFamilyBackground` (Task 3); `SECT_OPTIONS`, `EDUCATION_OPTIONS` (Task 1).

- [ ] **Step 1: Implement `app/(app)/onboarding/family/page.tsx`** (server component) — port `docs/design/banani/screens/ProfileStep3.jsx` markup. `<form action={saveFamilyBackground}>` (import from `../../actions`). Inputs (real, not banani's static spans):
  - `father_name`: `<input name="father_name" required>`
  - `sect`: `<select name="sect" required>` options from `SECT_OPTIONS` (import from `@/lib/validation`)
  - `sub_lineage`: `<input name="sub_lineage">` (optional)
  - `education`: `<select name="education" required>` options from `EDUCATION_OPTIONS`
  - `profession`: `<input name="profession" required>`
  - `family_intro`: `<textarea name="family_intro" maxLength={300}>`, with the warning text below it verbatim: "Do not add your mobile number or other contact details here — only family and background information. This is shown publicly before contact."
  4-step progress bar rendered at step 3/4. `searchParams: Promise<{ error?: string }>` with an `{error && ...}` banner. banani bare `t('...')` → `import { t } from "@/lib/i18n"`.
- [ ] **Step 2: Verify** — `npm run build` (compiles, `/onboarding/family` route present); `npm test` (green).
- [ ] **Step 3: Commit** — `git add -A && git commit -m "feat(profile): Family Background onboarding screen (Step 3)"`

---

## Task 5: Match Preferences screen (Step 4) with city multi-select

**Files:**
- Create: `app/(app)/onboarding/preferences/page.tsx` (server wrapper), `app/(app)/onboarding/preferences/preferences-form.tsx` (client)

**Interfaces:**
- Consumes: `saveMatchPreferences` (Task 3); `SECT_OPTIONS`, `EDUCATION_OPTIONS`, `CITY_OPTIONS` (Task 1).

- [ ] **Step 1: Implement the client form** `app/(app)/onboarding/preferences/preferences-form.tsx` (`"use client"`) — port `docs/design/banani/screens/ProfileStep4.jsx` markup. `<form action={saveMatchPreferences}>` (import from `../../actions`). Controls:
  - looking-for: two buttons (Men/Women) that set a `useState` `lookingFor` (`"male"|"female"`); render `<input type="hidden" name="pref_looking_for" value={lookingFor}>`.
  - `pref_age_min` / `pref_age_max`: `<input type="number" name="pref_age_min" min={18} max={99}>` (and max).
  - **city multi-select:** `useState<string[]>` selected cities; a dropdown/picker listing `CITY_OPTIONS` (excluding already-selected) with an "Add city" affordance (banani chip UI); each selected city renders a removable chip AND a `<input type="hidden" name="pref_cities" value={city}>` (so the action's `formData.getAll("pref_cities")` sees them). Removing a chip updates state.
  - `pref_sect`: `<select name="pref_sect">` (optional; include a "No preference" empty option) from `SECT_OPTIONS`.
  - `pref_sub_lineage`: `<input name="pref_sub_lineage">` (optional).
  - `pref_min_education`: `<select name="pref_min_education">` (optional empty option) from `EDUCATION_OPTIONS`.
  - `pref_marital_status`: `<select name="pref_marital_status">` (optional empty option; values never_married/divorced/widowed/khula).
  - Submit button labeled "Submit for Review". Import `t` from `@/lib/i18n`.
- [ ] **Step 2: Implement the server page** `app/(app)/onboarding/preferences/page.tsx` (server) — renders the 4-step progress bar at 4/4, the `{error && ...}` banner from `searchParams`, and `<PreferencesForm />`.
- [ ] **Step 3: Verify** — `npm run build` (compiles, `/onboarding/preferences` route present); `npm test` (green).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat(profile): Match Preferences onboarding screen (Step 4) with city multi-select"`

---

## Task 6: Surface family fields on masked profile + admin review

**Files:**
- Modify: `app/(app)/profile/[id]/page.tsx`
- Modify: `app/(admin)/admin/verification/page.tsx`, `app/(admin)/admin/verification/review-panel.tsx`

**Interfaces:**
- Consumes: updated `public_profiles` view (Task 2); the family columns (Task 2).

- [ ] **Step 1: Masked profile detail** — in `app/(app)/profile/[id]/page.tsx`, extend the query to `select("id, masked_name, age, city, gender, sect, education, profession, sub_lineage, family_intro")` from `public_profiles`. Render the new fields (banani `MaskedProfile.jsx` has Sect/Education/Profession/Sub-lineage sections + a family-background paragraph) using the real data; omit any field that is null. Keep VerifiedBadge and the stubbed contact/shortlist buttons. Still ONLY reads `public_profiles` (never base `profiles`).
- [ ] **Step 2: Admin review** — in `app/(admin)/admin/verification/page.tsx`, extend the pending-queue `profiles` select to also fetch `father_name, sect, sub_lineage, education, profession, family_intro`; pass them into `ReviewPanel`. In `review-panel.tsx`, add a "Family background" section displaying father's name, sect, sub-lineage, education, profession, and the family intro, so reviewers can vet them. No logic/`decideVerification` change.
- [ ] **Step 3: Verify** — `npm run build` (compiles); `npm test` (green); `npm run test:int -- rls` (masked-view discovery still passes) and `npm run test:int -- review-actions` (reviewer flow intact).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat(profile): show family criteria on masked profile + family fields in admin review"`

---

## Final verification (after all tasks)
- `npm test` → all unit pass (23 + new schema tests).
- `npm run test:int` → all integration pass (existing 15 + extended-profile 2).
- `npm run build` → compiles.
- Dev-server flow: account-type → basic → cnic → **family → preferences** → `/pending`; a verified profile's masked detail shows sect/education/profession/sub-lineage/family-intro (not father's name); admin review shows all family fields.
