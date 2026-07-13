# Phase 2C — Shortlist — Design Spec

**Date:** 2026-07-13
**Status:** Approved (design), pending spec review
**Part of:** banani redesign Phase 2 (sub-project 2C). Follows 2B. Next: 2D Contact Request + Reveal.
**Branch:** `feature/banani-phase2c-shortlist` (stacked on `feature/banani-phase2b-home`).

## Goal
Let a verified member save/unsave profiles to a private shortlist, see them on a `/shortlist` screen, save straight from search/home cards + the profile detail, and see the real saved count on `/home`.

## Design decisions (approved)
1. Save/unsave control on the masked **profile detail** AND on **ProfileCard** (search + home cards) — ProfileCard gains a small client toggle.
2. `/home` "Your shortlist" section shows the **real saved count** with View → `/shortlist`.
3. The contact-request status badge banani shows on shortlist cards is **omitted** (belongs to 2D).

## Data (migration `0009_shortlists.sql`, USER-run push)
```sql
create table shortlists (
  member_id uuid not null references auth.users(id) on delete cascade,
  profile_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (member_id, profile_id)
);
alter table shortlists enable row level security;
-- A member manages ONLY their own shortlist. The saved profile's owner is NOT
-- granted any visibility into who shortlisted them (shortlisting is private).
create policy shortlist_select_own on shortlists for select using (member_id = auth.uid());
create policy shortlist_insert_own on shortlists for insert with check (member_id = auth.uid());
create policy shortlist_delete_own on shortlists for delete using (member_id = auth.uid());
```

## Server action (`app/(app)/actions.ts`)
- `toggleShortlist(profileId: string)`: getUser guard; look up an existing row `(member_id=user.id, profile_id)`; if present → `delete`; else → `insert`; `revalidatePath` for `/shortlist`, `/home`, `/search`, and `/profile/[id]`. (A member may only insert their own row per RLS; a `profile_id` that doesn't reference a real profile fails the FK — acceptable.)

## Components / screens
- **`components/shortlist-button.tsx`** (`"use client"`): `<ShortlistButton profileId isSaved />` — bookmark icon (filled when `isSaved`), calls `toggleShortlist(profileId)` inside `useTransition`; disabled while pending. Banani bookmark SVG.
- **`components/profile-card.tsx`** (modify): accept an optional `isSaved?: boolean` prop; render `<ShortlistButton profileId={id} isSaved={!!isSaved} />` in the card (replacing the decorative bookmark). ProfileCard stays a server component embedding the client button. **IMPORTANT (HTML validity):** ProfileCard currently wraps the whole card in a `next/link` `<a>`. The `<ShortlistButton>` is a real `<button>` and MUST NOT be nested inside that anchor (interactive content inside `<a>` is invalid — the exact bug fixed in Phase 1). Restructure so the `<Link>` wraps only the tappable info/photo area and the `<ShortlistButton>` is a SIBLING outside the anchor (e.g. the card is a positioned container; the Link is the content, the button is absolutely-positioned in the corner, or they're two flex children with the button outside the Link). Verify no `<button>`/`<a>` nests inside the card's `<a>`.
- **`app/(app)/search/page.tsx`** + **`app/(app)/home/page.tsx`** (modify): after fetching recommended/result profiles, also fetch the member's shortlist ids (`select("profile_id").eq("member_id", user.id)`), build a Set, and pass `isSaved={set.has(p.id)}` to each `<ProfileCard>`.
- **`app/(app)/profile/[id]/page.tsx`** (modify): fetch whether the viewed profile is shortlisted (`shortlists` where member_id=user.id and profile_id=id); render a wired `<ShortlistButton>` (replace the stubbed contact/shortlist buttons' shortlist part). Contact-request button stays stubbed (2D).
- **`app/(app)/shortlist/page.tsx`** (new, server): getUser guard; fetch `shortlists.profile_id` for the member, then `public_profiles` `.in("id", ids)` selecting masked fields (id, masked_name, age, city, gender, sect, profession); render banani `Shortlist.jsx` cards (masked name + verified badge + age/city + profession/sect) each with a Remove (`ShortlistButton`, isSaved=true) and View → `/profile/[id]`; empty state "No saved profiles yet." OMIT the request-status badge. `<BottomNav active="shortlist" />`. Only VERIFIED+non-paused saved profiles appear (the masked view filters), which is correct.
- **`components/bottom-nav.tsx`** (modify): `shortlist` tab → `<Link href="/shortlist">` (live now); update `tests/unit/components.test.tsx` (shortlist now a link).
- **`app/(app)/home/page.tsx`** shortlist section (modify): show real count via `shortlists` count for the member (`{ count: "exact", head: true }`); "N profiles saved" + View → `/shortlist`, or "No saved profiles yet" when 0.

## Privacy
- `shortlists` RLS: only the owner reads/writes their rows; no policy exposes shortlist membership to the saved profile's owner. Saved profiles are shown via the masked `public_profiles` view only. No base-`profiles` other-member read introduced.

## Gating
- `/shortlist` is under `(app)` (auth required). Extend the `(app)` layout unverified-guard to also redirect non-verified members away from `/shortlist` (like `/home`/`/search`) → `/pending`.

## i18n
English-as-key `t('...')`; existing dot-keys kept; no `messages/en.json` edits.

## Testing
- **Integration** (`tests/integration/shortlist.test.ts`): member A can insert + select + delete their own shortlist row; member B canNOT see A's shortlist row (RLS returns empty for B). Runs after the user pushes 0009.
- **Unit:** `components.test.tsx` updated (BottomNav shortlist → `/shortlist` link).
- **Build:** compiles; `/shortlist` route present. Existing 32 unit + 17 integration stay green.
- **Visual:** dev-server — save from a search card + profile detail; the card bookmark fills; `/shortlist` lists it; `/home` count updates; remove works.

## Out of scope (later)
- Contact-request status badge on shortlist cards (2D).
- Sort/filter of the shortlist; pagination.
