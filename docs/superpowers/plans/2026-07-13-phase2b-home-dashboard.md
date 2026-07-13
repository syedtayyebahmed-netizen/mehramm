# Phase 2B — Home Dashboard + Live Nav + My Profile — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A `/home` dashboard + read-only `/me` profile for verified members, live Home/Profile bottom-nav tabs, and verified users routed to `/home` — no new backend.

**Architecture:** Pure frontend + routing. `destinationForStatus` returns `/home` for verified; `BottomNav` gains live Home/Profile links; `(app)` layout guard extends to `/home`; two new server-component screens read existing data (`public_profiles` for recommendations, owner-RLS `profiles` for `/me`).

**Tech Stack:** Next.js 16 App Router, TS, Tailwind v4 (banani tokens), `@supabase/ssr`, Vitest.

## Global Constraints
- **No new backend** — no tables, RLS, migrations, or server actions. Reads only.
- **No behavior regression** — existing 32 unit + 17 integration stay green.
- `/home` recommendations read ONLY `public_profiles` (masked). `/me` reads the caller's OWN `profiles` row (`.eq("id", user.id)`).
- i18n English-as-key `t('...')`; no `messages/en.json` edits.
- Banani sources: `docs/design/banani/screens/HomeDashboard.jsx`, shared `components/{profile-card,bottom-nav,verified-badge}`.
- Every task ends with a commit.

---

## Task 1: Routing + BottomNav live tabs + home guard

**Files:**
- Modify: `lib/auth-routing.ts`, `tests/unit/auth-routing.test.ts`
- Modify: `components/bottom-nav.tsx`, `tests/unit/components.test.tsx`
- Modify: `app/(app)/layout.tsx`

**Interfaces:**
- Produces: verified users route to `/home`; `BottomNav` Home→`/home`, Profile→`/me` live; `/home` gated verified-only.

- [ ] **Step 1: Update failing unit tests first.**
  In `tests/unit/auth-routing.test.ts`, change the verified expectation:
  ```ts
  it("sends verified users into the app (home)", () => {
    expect(destinationForStatus("verified")).toBe("/home");
  });
  ```
  In `tests/unit/components.test.tsx`, update the BottomNav test so Home and Profile are now real links and shortlist/notifications are not:
  ```ts
  it("links Home to /home, Search to /search, Profile to /me; leaves shortlist/alerts non-links", () => {
    render(<BottomNav active="home" />);
    const hrefs = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/home");
    expect(hrefs).toContain("/search");
    expect(hrefs).toContain("/me");
    expect(hrefs).not.toContain("/shortlist");
    expect(hrefs).not.toContain("/notifications");
  });
  ```
  (Replace the previous BottomNav test that asserted Home is not a link.)

- [ ] **Step 2: Run to see them fail** — `npm test -- auth-routing` and `npm test -- components` → FAIL.

- [ ] **Step 3: Implement `lib/auth-routing.ts`** — change the `"verified"` case to `return "/home";` (leave pending_review/rejected → `/pending`, default → `/onboarding/account-type`).

- [ ] **Step 4: Implement `components/bottom-nav.tsx`** — read the current file. Make the `home` item render `<Link href="/home">` and the `profile` item render `<Link href="/me">` (same active/inactive styling as the search item; remove their disabled/opacity treatment). Keep `shortlist` and `notifications` as the disabled non-navigating `<div>`s. Keep icons/active-indicator/badge markup.

- [ ] **Step 5: Extend the `(app)` layout guard** — in `app/(app)/layout.tsx`, find the existing guard `if (profile && profile.status !== "verified" && path.startsWith("/search")) redirect("/pending");` and broaden the path test to also cover `/home`:
  ```ts
  if (profile && profile.status !== "verified" && (path.startsWith("/search") || path.startsWith("/home"))) redirect("/pending");
  ```
  Leave everything else (the `if (!user) redirect("/login")`, the profile fetch, the x-pathname read) unchanged.

- [ ] **Step 6: Verify** — `npm test -- auth-routing` and `npm test -- components` → PASS; `npm test` (full unit green); `npm run build` (compiles).
- [ ] **Step 7: Commit** — `git add -A && git commit -m "feat(home): route verified users to /home; live Home/Profile nav; guard /home"`

---

## Task 2: /home Home Dashboard screen

**Files:**
- Create: `app/(app)/home/page.tsx`

**Interfaces:**
- Consumes: `public_profiles` view; `ProfileCard`, `BottomNav`, `VerifiedBadge`.

- [ ] **Step 1: Implement `app/(app)/home/page.tsx`** (server component) — port `docs/design/banani/screens/HomeDashboard.jsx`'s visual layout with real data:
  - `const supabase = await createServerClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect("/login");`
  - Read own row for the greeting + preference: `const { data: me } = await supabase.from("profiles").select("full_name, pref_looking_for, status").eq("id", user.id).single();`
  - Greeting: `Assalam-o-Alaikum, {me?.full_name?.split(/\s+/)[0] ?? ""}` + the Identity-Verified badge (banani's inline shield markup or `<VerifiedBadge>`).
  - **Recommended profiles:** build the query on `public_profiles` selecting `id, masked_name, age, city, gender`; if `me?.pref_looking_for` is set, `.eq("gender", me.pref_looking_for)`; always `.neq("id", user.id)`; `.limit(5)`. Render each with `<ProfileCard {...p} />` (import from `@/components/profile-card`). Section header "Recommended profiles" with a "See all" `<Link href="/search">`.
  - **Empty-state placeholder sections** (static, non-functional): "Contact requests" → "No contact requests yet"; "Recent updates" → "No updates yet"; "Your shortlist" → "No saved profiles yet". Use the banani card styling but as inert empty states (no links to unbuilt routes; the notification bell + avatar: bell is an inert stub, avatar links to `/me`).
  - `<BottomNav active="home" />` (import from `@/components/bottom-nav`).
  - banani bare `t('...')` → `import { t } from "@/lib/i18n"`. Do NOT read base `profiles` for other members — recommendations come only from `public_profiles`.
- [ ] **Step 2: Verify** — `npm run build` (compiles, `/home` route present); `npm test` (green).
- [ ] **Step 3: Commit** — `git add -A && git commit -m "feat(home): Home Dashboard with recommended profiles + empty-state sections"`

---

## Task 3: /me read-only my-profile screen

**Files:**
- Create: `app/(app)/me/page.tsx`

**Interfaces:**
- Consumes: own `profiles` row (owner RLS); `VerifiedBadge`, `BottomNav`.

- [ ] **Step 1: Implement `app/(app)/me/page.tsx`** (server component):
  - `getUser` guard (redirect `/login` if none).
  - Read own row: `const { data: me } = await supabase.from("profiles").select("full_name, date_of_birth, gender, marital_status, city, account_type, status, sect, education, profession, sub_lineage, family_intro, father_name").eq("id", user.id).single();`
  - Render a read-only profile view styled with banani tokens (reuse the `MaskedProfile.jsx` visual language for the detail rows, but this shows the member's OWN full data): full name, age (compute from date_of_birth), city, gender, marital status, account type, and the family section (sect, education, profession, sub-lineage, father's name, family intro). Omit null/empty fields. Show `<VerifiedBadge>` when `me?.status === "verified"`.
  - A small "read-only" affordance is fine; no edit controls (2B).
  - `<BottomNav active="profile" />`.
  - This reads ONLY the caller's own row (`.eq("id", user.id)`); it never queries another member.
- [ ] **Step 2: Verify** — `npm run build` (compiles, `/me` route present); `npm test` (green).
- [ ] **Step 3: Commit** — `git add -A && git commit -m "feat(home): read-only my-profile screen (/me)"`

---

## Final verification (after all tasks)
- `npm test` → all unit pass (incl. updated auth-routing + bottom-nav).
- `npm run test:int` → 17/17 (unchanged; no new backend).
- `npm run build` → compiles; `/home` and `/me` routes present.
- Dev-server: a verified account logs in → lands on `/home` (greeting + recommended masked cards + empty-state sections); bottom nav Home/Search/Profile navigate; `/me` shows own data with verified badge; a non-verified member hitting `/home` is redirected to `/pending`.
