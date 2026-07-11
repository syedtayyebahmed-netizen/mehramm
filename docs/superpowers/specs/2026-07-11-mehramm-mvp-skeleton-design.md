# Mehramm — MVP Walking Skeleton (Slice 1)

**Date:** 2026-07-11
**Status:** Design — awaiting user review before planning
**Product:** Mehramm (محرم) — a verification-first matrimonial platform for Syed families in Pakistan.
**This document covers:** the first build slice only. It is a thin, end-to-end "walking skeleton" that proves the core trust loop. Later slices are named but not specified here.

---

## 1. Purpose of this slice

Prove the platform's single most important loop — **verified identity gates visibility** — end to end, on a production-shaped foundation:

```
sign up (email) → create profile (basic details) → upload CNIC (front + back)
   → profile enters "pending review" (NOT searchable)
   → reviewer sees a queue, views CNIC beside submitted data, approves / rejects / flags
   → approved profile becomes "verified" and appears in masked search
```

Everything built after this (family-background & preference steps, contact request/reveal, guardian-managed profiles, notifications, moderation) layers onto this spine. Building it first de-risks the parts that are hard to change later: auth, secure file handling, the human verification gate, and the database-enforced "invisible until verified / masked until mutual interest" rules.

## 2. Guiding principles (inherited, non-negotiable)

1. **Verification before visibility** — no unverified profile is ever discoverable.
2. **Consent-gated contact** — contact details are never exposed until both sides agree (contact flow itself is a later slice, but the data model must make exposure impossible by default now).
3. **Privacy as default** — photos and full names default to the most private setting.
4. **Dignified by design** — calm, declarative tone; no swipes, likes, streaks, scores, or celebratory hype.
5. **Guardian-aware** — the account model records self vs. guardian from the start, even though guardian *logic* is deferred.

## 3. Scope

### In scope (this slice)
- Email/password sign-up + sign-in (Supabase Auth).
- Account-type selection (self / on-behalf) — **stored**; only "self" is fully wired this slice.
- Profile creation **Step 1 — Basic details**: full name, date of birth, gender, marital status, city.
- Profile creation **Step 2 — CNIC upload**: front + back images into a private, access-restricted bucket; explicit consent checkbox; CNIC number captured and stored **only as a hash**.
- Submit → profile status `pending_review`.
- **Verification-pending** screen with progress checklist and rejected state.
- **Admin verification queue** (desktop web): list, side-by-side CNIC images vs. submitted claims, Approve / Reject / Flag with an audit note.
- On approval: status `verified`; profile appears in **masked search**.
- **Search & filter** (basic): gender + city (+ age range). Only verified, active profiles returned.
- **Masked profile detail** (view-only): masked name (initial + surname), age, city, verified badge. Contact-request and shortlist actions are **not** functional this slice.
- i18n scaffolding: all UI strings via a `t()` dictionary (English filled in).
- The Mehramm design system (tokens below) applied to every screen.

### Explicitly OUT of this slice (named for later)
Phone + OTP auth · guardian-managed ward logic · profile Steps 3–4 (family background, match preferences) · recommendations feed · contact request (send/incoming) · contact reveal · shortlist · notifications · privacy/settings screen · reported-profiles moderation · Urdu + RTL · OCR / liveness / NADRA · photo upload & display (masked silhouette only for now).

### Out of software scope entirely (founder's parallel track)
Legal/compliance sign-off for CNIC/PII handling under PECA 2016 and Pakistan's data-protection regime, Terms of Service, and Privacy Policy. **The software is built to be secure and deletable now; real users must not upload real CNICs until legal has cleared it.**

## 4. Design system (from the approved mockups)

| Token | Value | Use |
|---|---|---|
| `teal` | `#0f3d3a` | Primary actions, verified-context surfaces |
| `ivory` | `#faf6ec` | Member-app background / cards |
| `sand` | `#efe8d8` | Page background |
| `bronze` | `#b8925a` | Verified badge (hexagon), accents |
| `ink` | `#1c1a17` | Primary text |
| `teal-tint` | `#e7ede9` | Selected/info surfaces |
| `error` | `#a13d33` | Reject / destructive |
| `amber` | `#8a6d3f` | Pending / flag |
| `slate` | `#20242a` | Admin console sidebar |

- **Fonts:** Source Serif 4 (headings), IBM Plex Sans (body/UI), IBM Plex Mono (labels, CNIC numbers).
- **Tone:** calm, declarative, factual. No exclamation marks, no percentages/scores, no "matches!" language.
- **Form factor:** member app is mobile-first; admin console is a separate, cooler-toned desktop web tool.
- **Verified badge:** bronze hexagon + "Verified".

## 5. Architecture

**Stack:** Next.js 16 (App Router) + Supabase (Postgres, Auth, Storage), TypeScript, Tailwind + shadcn/ui, zod + react-hook-form. Supabase run locally via the CLI for development.

**Route groups**
- `(auth)` — welcome/splash, sign-up, sign-in.
- `(app)` — account-type, profile Step 1, CNIC upload, verification-pending, search, masked profile detail. Gated: signed in.
- `(admin)` — verification queue. Gated: `reviewer` role.
- Middleware manages the Supabase SSR session and enforces gating.

**i18n:** a typed dictionary (`messages/en.json`) surfaced through a `t()` helper; no runtime language switch this slice, but every string routes through it so Urdu/RTL is additive later.

## 6. Data model

- **`profiles`** — `id` (FK `auth.users`), `account_type` (`self` | `guardian`), `full_name`, `date_of_birth`, `gender`, `marital_status`, `city`, `status` (`draft` | `pending_review` | `verified` | `rejected`), `photo_visibility` (default `mutual_only`), `created_at`, `updated_at`.
- **`cnic_documents`** — `id`, `profile_id`, `front_path`, `back_path`, `cnic_number_hash` (unique — duplicate-ID detection), `consent_at`, `uploaded_at`. **No plaintext CNIC number stored.**
- **`verification_reviews`** — `id`, `profile_id`, `reviewer_id`, `decision` (`approved` | `rejected` | `flagged`), `note`, `created_at`. Append-only audit trail.
- **`user_roles`** — `user_id`, `role` (`member` | `reviewer` | `admin`).
- **`public_profiles`** (view) — masked projection over verified profiles only: `masked_name` (first initial + surname, e.g. "S. Zaidi"), `age` (derived from DOB), `city`, `gender`. No DOB, no full name, no contact fields.

## 7. Trust enforcement (Row-Level Security)

The privacy rules live in the database, not just the UI:

- **`profiles`**: owner may `select`/`insert`/`update` their own row. `reviewer` may `select` any row. **All other members: no access to the base table.**
- **`public_profiles` view**: readable by any authenticated member, exposing only masked columns for `status = 'verified'` and not paused. This is how "unverified never appears in search" and "full name masked until mutual interest" become impossible to bypass — the underlying data simply isn't selectable.
- **`cnic_documents`** + Storage bucket `cnic-documents` (private, encrypted at rest): owner may `insert` their own; **only `reviewer` may `select`/read**; nobody else. Reviewer reads are recorded.
- **`verification_reviews`**: `insert`/`select` restricted to `reviewer`/`admin`.
- **`user_roles`**: a member may read their own role; only `admin` may modify.
- A `security definer` `has_role()` helper backs the policies.

**Reviewer bootstrap:** the first `reviewer` is seeded via a migration/SQL insert (no self-service admin signup this slice).

## 8. Key flows & error handling

1. **Sign up** (email/pw) → Supabase auth user created → a `profiles` row is created in `draft`.
2. **Account type** → stores `self` | `guardian` (guardian continues as `self`-style this slice).
3. **Step 1 Basic** → zod-validated form; inline errors; large tap targets (older/guardian users).
4. **Step 2 CNIC** → both images required + consent checked before Continue enables; image-type/size limits; on submit, files land in the private bucket, `cnic_number_hash` computed, **duplicate hash rejected with a clear message**, status → `pending_review`.
5. **Verification pending** → checklist (basic ✓, CNIC ✓, under review); rejected state shows a re-upload banner.
6. **Reviewer** opens the queue → selects an applicant → sees CNIC front/back beside submitted claims → Approve / Reject / Flag with an optional note → writes a `verification_reviews` row → sets status. Approve → `verified`.
7. **Search** → masked cards from `public_profiles`, filtered by gender + city (+ age); empty state ("No profiles match these filters — try widening your search").
8. **Masked detail** → view-only; contact/shortlist actions absent or visibly inert this slice.

## 9. Testing (trust rules are TDD-first)

Write tests before implementation for the security-critical behaviour:
- A non-owner member **cannot** read another member's base `profiles` row.
- A non-reviewer **cannot** read any `cnic_documents` row or file.
- `public_profiles` exposes **only** masked columns and **only** verified, non-paused rows.
- An unverified/rejected profile **never** appears in search results.
- Duplicate `cnic_number_hash` is rejected on upload.
- Unit: name-masking helper (→ "S. Zaidi"), age-from-DOB, CNIC hashing.
- Form-validation unit tests for Steps 1–2.

## 10. Deferred decisions (from PRD §11, not blocking this slice)

In-app messaging vs. contact-exchange-only (design assumes exchange-only); sub-lineage as hard filter vs. informational (design treats it as informational/self-declared); minimum-age policy; monetization; who staffs ongoing manual verification. None gate slice 1.

## 11. Definition of done

A reviewer can approve a profile that a member created and CNIC-uploaded through the real UI, after which that profile — and only then — appears as a masked card in another member's search, with all trust rules enforced at the database layer and covered by passing tests.
