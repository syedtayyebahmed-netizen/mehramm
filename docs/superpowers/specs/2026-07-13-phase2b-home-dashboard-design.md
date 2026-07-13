# Phase 2B — Home Dashboard + Live Nav + My Profile — Design Spec

**Date:** 2026-07-13
**Status:** Approved (design), pending spec review
**Part of:** banani redesign, Phase 2 (sub-project 2B). Follows 2A (Extended Profile). Later: 2C Shortlist, 2D Contact Request + Reveal.
**Branch:** `feature/banani-phase2b-home` (stacked on `feature/banani-phase2a-extended-profile`).

## Goal

Give verified members a real home: a `/home` dashboard, a read-only `/me` "my profile" screen, live Home + Profile bottom-nav tabs, and route verified users to `/home`. **No new backend** — pure frontend + routing over existing data.

## Design decisions (approved)

1. **Recommended profiles** on `/home` = verified masked profiles whose `gender` matches the member's `pref_looking_for` preference (excluding self), a small set (~5). Richer ranking is later.
2. **Not-yet-built sections** (contact requests, recent updates/notifications, shortlist preview) render as **empty-state placeholders** (non-functional) in 2B; wired in 2C/2D.
3. **`/me`** is **read-only** (editing = a later settings sub-project). The banani "Profile approved" celebration screen is **deferred** — verified users go straight to `/home`.

## Screens / routes

- **`/home`** (`app/(app)/home/page.tsx`, server component) — port banani `HomeDashboard.jsx`:
  - Header: logo, notification bell (empty/disabled stub), avatar (links to `/me`).
  - Greeting: `Assalam-o-Alaikum, {firstName}` where `firstName` = first whitespace token of the member's `full_name` (own row, owner RLS); Identity-Verified badge.
  - **Contact request** section → empty-state placeholder ("No contact requests yet").
  - **Recommended profiles**: query `public_profiles` `.eq("gender", myLookingFor).neq("id", myId)` limit 5, render `<ProfileCard>`; "See all" → `/search`. If `pref_looking_for` is null, fall back to any verified profiles (still exclude self).
  - **Recent updates** section → empty-state placeholder ("No updates yet").
  - **Your shortlist** section → empty-state placeholder ("No saved profiles yet").
  - `<BottomNav active="home" />`.
- **`/me`** (`app/(app)/me/page.tsx`, server component) — read-only own profile: read the member's own `profiles` row (owner RLS via `createServerClient`), show full_name, age (from date_of_birth), city, gender, marital_status, account_type, sect, education, profession, sub_lineage, family_intro, father_name; `<VerifiedBadge>` if `status='verified'`; `<BottomNav active="profile" />`. No edit controls (2B).

## Shared / routing changes

- **`lib/auth-routing.ts`**: `destinationForStatus("verified")` returns `"/home"` (was `"/search"`). Update `tests/unit/auth-routing.test.ts` accordingly.
- **`components/bottom-nav.tsx`**: `home` → `<Link href="/home">`, `profile` → `<Link href="/me">` (both now live, not disabled). `search` stays `/search`. `shortlist` + `notifications` stay disabled. Update `tests/unit/components.test.tsx` (Home is now a link to `/home`; add Profile → `/me`).
- **`app/(app)/layout.tsx`**: extend the existing unverified-redirect guard so a non-`verified` member visiting a path starting with `/home` (in addition to `/search`) is redirected to `/pending`. `/me` remains accessible to any authenticated member (their own profile). Keep the existing `if (!user) redirect("/login")` and the x-pathname mechanism as-is.

## Data / privacy

- `/home` recommendations read ONLY `public_profiles` (masked). `/me` reads the member's OWN base `profiles` row (allowed by `profiles_owner_select`); it shows the member their own data only (`.eq("id", user.id)`), never another member's. No new tables, RLS, or migration.

## i18n
English-as-key `t('...')` for banani copy; existing dot-keys kept; no `messages/en.json` edits.

## Testing
- **Unit:** `auth-routing.test.ts` updated (verified → `/home`); `components.test.tsx` updated (BottomNav Home → `/home` link, Profile → `/me` link; shortlist/notifications still not links).
- **Build:** `npm run build` compiles; `/home` and `/me` routes present.
- **Integration:** none new required (recommendations reuse the already-tested `public_profiles` masked view; `/me` uses the already-tested owner-select policy). Existing 32 unit + 17 integration stay green.
- **Visual:** dev-server pass — verified account lands on `/home`, sees greeting + recommended masked cards + empty-state sections; bottom nav Home/Search/Profile navigate; `/me` shows own data.

## Out of scope (later)
- Real contact-request / notifications / shortlist data + counts (2C/2D).
- Editable profile / settings screen.
- "Profile approved" celebration interstitial.
- Recommendation ranking beyond the gender filter (sect/city/age weighting).
