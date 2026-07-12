# Phase 2A — Extended Profile (Family Background + Match Preferences) — Design Spec

**Date:** 2026-07-12
**Status:** Approved (design), pending spec review
**Part of:** the banani redesign, Phase 2 (reprioritized to skip OTP/phone auth). This spec covers sub-project **2A only**. Later 2B (Home Dashboard), 2C (Shortlist), 2D (Contact Request + Reveal) get their own spec/plan/build cycles.
**Branch:** `feature/banani-phase2a-extended-profile` (stacked on `feature/banani-phase1`).

## Goal

Add the two remaining onboarding steps from banani — **Family Background** (Step 3) and **Match Preferences** (Step 4) — capturing richer profile data, wiring them into the onboarding flow so submission moves to the final step, surfacing the non-identifying family fields on the masked profile, and showing all family fields to reviewers.

## Design decisions (approved)

1. **Onboarding order = banani:** `account-type → basic (1) → cnic (2) → family (3) → preferences (4) → /pending`. The `submitCnic` action **stops** setting `status='pending_review'` and instead redirects to `/onboarding/family`. The new **Match Preferences** step becomes "Submit for Review": it sets `status='pending_review'` and redirects to `/pending`.
2. **Storage = columns on `profiles`.** No new tables, no new RLS. Existing `profiles_owner_update` (owner edits own row), `profiles_reviewer_select` (reviewer reads), and the `public_profiles` masked view already cover the new columns. The status-guard trigger only gates `status`/`account_type`, so members can freely set the new columns.
3. **Public exposure:** the masked `public_profiles` view additionally exposes `sect, education, profession, sub_lineage, family_intro` (matching criteria shown pre-contact). It does NOT expose `father_name` or any match-preference column. Match preferences are the member's own private search config.

## Data model

### Migration `0008_extended_profile.sql` (user-run `supabase db push`)
Add nullable columns to `profiles`:

**Family background (owner-editable, reviewer-readable):**
- `father_name text`
- `sect text`
- `sub_lineage text`
- `education text`
- `profession text`
- `family_intro text`

**Match preferences (owner-editable, private — not in masked view):**
- `pref_looking_for text` (`'male' | 'female'`)
- `pref_age_min int`
- `pref_age_max int`
- `pref_cities text[]`
- `pref_sect text`
- `pref_sub_lineage text`
- `pref_min_education text`
- `pref_marital_status text`

**Recreate the masked view** (append-only column add — `create or replace view` permits adding columns at the end):
```sql
create or replace view public_profiles with (security_invoker = off) as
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
No new grants/policies otherwise. `father_name` and all `pref_*` columns are never selected by the view.

## Domain logic (lib/, unit-tested)

Add to `lib/validation.ts`:
- `familyBackgroundSchema` (zod): `father_name` (trim, min 2, required), `sect` (enum of `SECT_OPTIONS`), `education` (enum of `EDUCATION_OPTIONS`), `profession` (trim, min 2, required), `sub_lineage` (optional string), `family_intro` (optional, max 300).
- `matchPreferencesSchema` (zod): `pref_looking_for` (`male|female`), `pref_age_min`/`pref_age_max` (coerce int, 18–99, refine `min <= max`), `pref_cities` (optional string[]), `pref_sect`/`pref_sub_lineage`/`pref_min_education`/`pref_marital_status` (optional).
- Exported option lists (stored as text): `SECT_OPTIONS = ["Shia","Sunni","Other"]`, `EDUCATION_OPTIONS = ["Matric","Intermediate","Bachelor's","Master's","Doctorate","Other"]`. Marital options reuse the existing basic-details set.

## Server actions (`app/(app)/actions.ts`)

- **Modify `submitCnic`:** remove the `profiles.update({ status: "pending_review" })` line and change the final `redirect("/pending")` to `redirect("/onboarding/family")`. Everything else (file upload, `cnic_documents` insert, duplicate handling) unchanged.
- **Add `saveFamilyBackground(formData)`:** `getUser` guard; `familyBackgroundSchema.safeParse`; on invalid `redirect("/onboarding/family?error=1")`; update the six family columns on the caller's own row; `redirect("/onboarding/preferences")`.
- **Add `saveMatchPreferences(formData)`:** `getUser` guard; build the input with `pref_cities: formData.getAll("pref_cities")` (multi-value) and the scalar fields via `formData.get(...)`; `matchPreferencesSchema.safeParse`; on invalid `redirect("/onboarding/preferences?error=1")`; update the preference columns (including `pref_cities` as `text[]`); then `update({ status: "pending_review" })`; `redirect("/pending")`.

Actions follow the existing pattern; each checks `{ error }` is not required by the existing code style (existing actions don't), but DO branch on the update error for the status-setting write in `saveMatchPreferences` for parity with the hardened admin action — OPTIONAL, note only.

## Screens

- **`app/(app)/onboarding/family/page.tsx`** (server) — port banani `ProfileStep3.jsx`. `<form action={saveFamilyBackground}>` with inputs: `father_name` (text, required), `sect` (select from SECT_OPTIONS, required), `sub_lineage` (text, optional), `education` (select from EDUCATION_OPTIONS, required), `profession` (text, required), `family_intro` (textarea, optional, maxlength 300). 4-step progress bar at 3/4. **Warning under `family_intro`:** "Do not add your mobile number or other contact details here — only family and background information. This is shown publicly before contact." `?error=1` banner.
- **`app/(app)/onboarding/preferences/page.tsx`** (server) + **`preferences-form.tsx`** (client) — port banani `ProfileStep4.jsx`. The page is the server wrapper (error banner); the form is a **client component** (needed for the city multi-select state). `<form action={saveMatchPreferences}>` with: looking-for (male/female buttons submitting `pref_looking_for`), `pref_age_min`/`pref_age_max` (number inputs), **`pref_cities` = a multi-select** (banani chip UI: a picker/dropdown from a `CITY_OPTIONS` list adds selected cities as removable chips; each selected city renders a hidden `<input name="pref_cities" value={city}>` so the action reads `formData.getAll("pref_cities")` → `text[]`), `pref_sect` (select, optional), `pref_sub_lineage` (text, optional), `pref_min_education` (select, optional), `pref_marital_status` (select, optional). Progress bar 4/4. Submit button reads "Submit for Review". `?error=1` banner. Export a `CITY_OPTIONS` list (major Pakistani cities: Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Hyderabad, Sialkot, …) from `lib/validation.ts`.
- **`app/(app)/profile/[id]/page.tsx`** (modify) — the masked-view query now also selects `sect, education, profession, sub_lineage, family_intro`; render them (banani MaskedProfile has these sections). Keep VerifiedBadge; contact/shortlist buttons remain stubbed (2C/2D).
- **Admin `app/(admin)/admin/verification/page.tsx` + `review-panel.tsx`** (modify) — the queue query selects the family fields (`father_name, sect, sub_lineage, education, profession, family_intro`) in addition to the current `full_name, date_of_birth, gender, city`; the review panel displays them so reviewers can vet family background.

### i18n
English-as-key `t('...')` for banani copy (consistent with Phase 1); existing dot-keys untouched; no `messages/en.json` edits for banani strings.

## Trust / privacy

- The masked view still masks the name and exposes only matching-criteria fields; `father_name` and preferences never enter the view. Verified by an integration test.
- `family_intro` is free text surfaced pre-contact per the product decision; the form warns the member it's public. (Accepted identity-leak surface — flagged.)
- No change to the status guard, RLS policies, or the CNIC/hash handling.

## Testing

- **Unit:** `familyBackgroundSchema` (valid accept; missing required reject; family_intro > 300 reject) and `matchPreferencesSchema` (valid accept; age min>max reject; out-of-range age reject) in `tests/unit/validation.test.ts` (extend existing file or add `tests/unit/preferences.test.ts`).
- **Integration:** extend `tests/integration/` — a member can update the new family + preference columns on their own row (owner update succeeds); after setting a profile verified with family fields, `public_profiles` returns `sect/education/profession/sub_lineage/family_intro` but the row has NO `father_name` or `pref_*` keys (privacy boundary). Behavior of existing suites unchanged.
- **Flow:** `npm run build`; existing 23 unit + 15 integration stay green; the onboarding chain (cnic → family → preferences → pending) verified by build + manual/dev-server pass.

## Out of scope (later sub-projects)
- Using match preferences to filter/rank `/search` results (later).
- Home Dashboard, Shortlist, Contact Request/Reveal (2B/2C/2D).
- Editing profile fields after submission (a settings/edit-profile screen — later).
- Resuming onboarding at the exact last-completed step: with `submitCnic` no longer setting `pending_review`, a member who stops mid-onboarding stays `draft`, and the post-login router (`destinationForStatus`) sends `draft` users to `/onboarding/account-type` (the start), not their last step. Acceptable for now; a step-resume refinement is a later concern.
