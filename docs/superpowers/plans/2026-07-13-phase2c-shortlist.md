# Phase 2C — Shortlist — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Private save/unsave shortlist with a `/shortlist` screen, save from cards + profile detail, live Shortlist nav tab, and a real saved-count on `/home`.

**Architecture:** New `shortlists` table (owner-only RLS); a `toggleShortlist` server action + `ShortlistButton` client component; ProfileCard embeds the button (outside its Link anchor); `/shortlist` reads the member's saved ids then the masked `public_profiles` view.

**Tech Stack:** Next.js 16 App Router, TS, Tailwind v4 (banani tokens), `@supabase/ssr`, Vitest. Hosted Supabase.

## Global Constraints
- **Shortlisting is private:** `shortlists` RLS = owner-only (`member_id = auth.uid()`); the saved profile's owner has NO visibility into who saved them. Saved profiles are shown via the masked `public_profiles` view only — never another member's base row.
- **HTML validity:** the `ShortlistButton` (`<button>`) must NOT be nested inside ProfileCard's `next/link` `<a>` (interactive content in an anchor is invalid — the Phase-1 bug). Keep it a sibling/absolute-positioned outside the anchor.
- Migration `db push` is USER-run (agent is blocked); the implementer writes SQL + test, commits, and STOPS for the controller to coordinate the push.
- i18n English-as-key `t('...')`; no `messages/en.json` edits. Banani source: `docs/design/banani/screens/Shortlist.jsx`.
- Existing 32 unit + 17 integration stay green. Every task ends with a commit.

---

## Task 1: Migration 0009 — shortlists table + RLS (USER-run push)

**Files:** Create `supabase/migrations/0009_shortlists.sql`, `tests/integration/shortlist.test.ts`

- [ ] **Step 1: Write the migration** `supabase/migrations/0009_shortlists.sql`:
```sql
create table shortlists (
  member_id uuid not null references auth.users(id) on delete cascade,
  profile_id uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (member_id, profile_id)
);
alter table shortlists enable row level security;
create policy shortlist_select_own on shortlists for select using (member_id = auth.uid());
create policy shortlist_insert_own on shortlists for insert with check (member_id = auth.uid());
create policy shortlist_delete_own on shortlists for delete using (member_id = auth.uid());
```

- [ ] **Step 2: Write integration test** `tests/integration/shortlist.test.ts`:
```ts
import { describe, it, expect, afterAll } from "vitest";
import { makeUser, cleanup } from "./setup";

afterAll(() => cleanup("sl-"));

describe("shortlists RLS", () => {
  it("a member can save, read, and remove their own shortlist entries; others cannot see them", async () => {
    const a = await makeUser("sl-a@example.com");
    const b = await makeUser("sl-b@example.com");
    const target = await makeUser("sl-target@example.com");
    // A saves target
    const ins = await a.client.from("shortlists").insert({ member_id: a.id, profile_id: target.id });
    expect(ins.error).toBeNull();
    // A sees it
    const aRead = await a.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(aRead.data?.map((r) => r.profile_id)).toContain(target.id);
    // B cannot see A's shortlist
    const bRead = await b.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(bRead.data ?? []).toEqual([]);
    // A cannot insert on B's behalf (RLS with check)
    const spoof = await a.client.from("shortlists").insert({ member_id: b.id, profile_id: target.id });
    expect(spoof.error).not.toBeNull();
    // A removes
    const del = await a.client.from("shortlists").delete().eq("member_id", a.id).eq("profile_id", target.id);
    expect(del.error).toBeNull();
    const aRead2 = await a.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(aRead2.data ?? []).toEqual([]);
  });
});
```

- [ ] **Step 3: Commit** — `git add -A && git commit -m "feat(shortlist): 0009 shortlists table + owner-only RLS + integration test"`. `npm run build` + `npm test` should still pass (no app code yet).
- [ ] **Step 4: STOP for USER-run push.** Do NOT run `supabase db push` or the shortlist integration test. Report DONE_WITH_CONCERNS: migration+test committed, UNPUSHED; integration test pending controller's user-push.
- [ ] **Step 5 (controller, after push): Run** `npm run test:int -- shortlist` → expect PASS. If fail, dispatch fix.

---

## Task 2: toggleShortlist action + ShortlistButton component

**Files:** Modify `app/(app)/actions.ts`; Create `components/shortlist-button.tsx`

**Interfaces:** Produces `toggleShortlist(profileId: string)`; `ShortlistButton({ profileId: string; isSaved: boolean })`.

- [ ] **Step 1: Add `toggleShortlist` to `app/(app)/actions.ts`:**
```ts
export async function toggleShortlist(profileId: string) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: existing } = await supabase.from("shortlists").select("profile_id").eq("member_id", user.id).eq("profile_id", profileId).maybeSingle();
  if (existing) {
    await supabase.from("shortlists").delete().eq("member_id", user.id).eq("profile_id", profileId);
  } else {
    await supabase.from("shortlists").insert({ member_id: user.id, profile_id: profileId });
  }
  revalidatePath("/shortlist");
  revalidatePath("/home");
  revalidatePath("/search");
  revalidatePath(`/profile/${profileId}`);
}
```
(Add `import { revalidatePath } from "next/cache";` if not already imported in the file — check first.)

- [ ] **Step 2: Create `components/shortlist-button.tsx`** (`"use client"`):
```tsx
"use client";
import { useTransition } from "react";
import { toggleShortlist } from "@/app/(app)/actions";
import { t } from "@/lib/i18n";

export function ShortlistButton({ profileId, isSaved }: { profileId: string; isSaved: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      aria-label={isSaved ? t("Remove from shortlist") : t("Save to shortlist")}
      disabled={pending}
      onClick={() => start(() => { toggleShortlist(profileId); })}
      className="flex items-center justify-center disabled:opacity-50"
      style={{ width: "36px", height: "36px" }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          stroke="#0F3D3A" strokeWidth="1.5"
          fill={isSaved ? "#0F3D3A" : "rgba(15,61,58,0.1)"} />
      </svg>
    </button>
  );
}
```
Note: `toggleShortlist` is a server action; calling it from the client triggers the mutation + revalidation.

- [ ] **Step 3: Verify** — `npm run build` (compiles); `npm test` (32 green).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat(shortlist): toggleShortlist action + ShortlistButton client component"`

---

## Task 3: ProfileCard embeds the button (no nested anchor) + wire search/home; gate /shortlist

**Files:** Modify `components/profile-card.tsx`, `app/(app)/search/page.tsx`, `app/(app)/home/page.tsx`, `app/(app)/layout.tsx`

- [ ] **Step 1: Restructure `components/profile-card.tsx`** — add optional prop `isSaved?: boolean`. Currently the whole card is wrapped in `<Link href={`/profile/${id}`}>`. Change so the `<Link>` wraps ONLY the info/photo content, and `<ShortlistButton profileId={id} isSaved={!!isSaved} />` (import from `@/components/shortlist-button`) is rendered as a SIBLING OUTSIDE the anchor (e.g. make the outer element a relative-positioned `<div>`, put the `<Link>` as the tappable content and the `<ShortlistButton>` absolutely positioned top-right, OR a flex row with the Link as one child and the button as a separate child). Ensure NO `<button>`/`<a>` sits inside the `<Link>`'s `<a>`. Keep the existing masked_name/age/city rendering.
- [ ] **Step 2: Wire `isSaved` on `/search`** — in `app/(app)/search/page.tsx`, after fetching `results`, fetch the member's saved ids: `const { data: { user } } = await supabase.auth.getUser(); const { data: saved } = user ? await supabase.from("shortlists").select("profile_id").eq("member_id", user.id) : { data: [] }; const savedSet = new Set((saved ?? []).map((s) => s.profile_id));` then render `<ProfileCard {...p} isSaved={savedSet.has(p.id)} />`.
- [ ] **Step 3: Wire `isSaved` on `/home`** — same pattern in `app/(app)/home/page.tsx` for the recommended cards (reuse the `user` already fetched there).
- [ ] **Step 4: Gate `/shortlist`** — in `app/(app)/layout.tsx`, broaden the unverified guard path test to also include `/shortlist`: `(path.startsWith("/search") || path.startsWith("/home") || path.startsWith("/shortlist"))`.
- [ ] **Step 5: Verify** — `npm run build` (compiles); `npm test` (32 green — note: the components.test for ProfileCard still asserts the card links to `/profile/:id`; keep that working — the Link must still have that href). If the ProfileCard test breaks due to restructure, ensure the link href is preserved (do not weaken the test).
- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat(shortlist): ProfileCard save button (outside link) + wire isSaved on search/home; gate /shortlist"`

---

## Task 4: /shortlist screen + live Shortlist nav tab

**Files:** Create `app/(app)/shortlist/page.tsx`; Modify `components/bottom-nav.tsx`, `tests/unit/components.test.tsx`

- [ ] **Step 1: Make the Shortlist nav tab live** — in `components/bottom-nav.tsx`, change the `shortlist` item from a disabled `<div>` to `<Link href="/shortlist">` (styled like the other live tabs). Keep `notifications` disabled. Update `tests/unit/components.test.tsx` so the BottomNav test also asserts `/shortlist` is now among the link hrefs (and `/notifications` is not).
- [ ] **Step 2: Implement `app/(app)/shortlist/page.tsx`** (server component) — port `docs/design/banani/screens/Shortlist.jsx`:
  - getUser guard.
  - `const { data: saved } = await supabase.from("shortlists").select("profile_id, created_at").eq("member_id", user.id).order("created_at", { ascending: false });`
  - `const ids = (saved ?? []).map((s) => s.profile_id);`
  - `const { data: profiles } = ids.length ? await supabase.from("public_profiles").select("id, masked_name, age, city, gender, sect, profession").in("id", ids) : { data: [] };`
  - Header "Shortlist" + "{profiles.length} profiles saved".
  - Render each profile as a banani shortlist card (masked name + inline verified badge, `{age} yrs · {city}`, `{profession} · {sect}`), with a Remove control = `<ShortlistButton profileId={p.id} isSaved={true} />` and a "View" `<Link href={`/profile/${p.id}`}>`. **OMIT the request-status badge** (2D). Empty state: "No saved profiles yet."
  - `<BottomNav active="shortlist" />`. banani bare `t('...')` → imported `t`.
  - Reads only `shortlists` (own) + `public_profiles` (masked) — never another member's base row.
- [ ] **Step 3: Verify** — `npm run build` (`/shortlist` route present); `npm test` (32 green incl. updated components test).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat(shortlist): /shortlist screen + live Shortlist nav tab"`

---

## Task 5: Profile-detail save button + /home shortlist count

**Files:** Modify `app/(app)/profile/[id]/page.tsx`, `app/(app)/home/page.tsx`

- [ ] **Step 1: Profile-detail save button** — in `app/(app)/profile/[id]/page.tsx`, after the existing masked-view fetch, also determine if saved: `const { data: { user } } = await supabase.auth.getUser(); const { data: sl } = user ? await supabase.from("shortlists").select("profile_id").eq("member_id", user.id).eq("profile_id", id).maybeSingle() : { data: null };` Render a wired `<ShortlistButton profileId={id} isSaved={!!sl} />` (import from `@/components/shortlist-button`) in place of / alongside the previously-stubbed shortlist button. Leave the contact-request button stubbed (2D). Still reads only `public_profiles` for profile data + `shortlists` (own).
- [ ] **Step 2: /home shortlist count** — in `app/(app)/home/page.tsx`, replace the static "No saved profiles yet" shortlist placeholder with the real count: `const { count } = await supabase.from("shortlists").select("*", { count: "exact", head: true }).eq("member_id", user.id);` show `{count ?? 0} profiles saved` (or "No saved profiles yet" when 0) with a View → `<Link href="/shortlist">`.
- [ ] **Step 3: Verify** — `npm run build`; `npm test` (32 green); `npm run test:int -- rls` (masked discovery intact) and `npm run test:int -- shortlist` (still passes).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat(shortlist): profile-detail save button + real /home shortlist count"`

---

## Final verification
- `npm test` → all unit pass (incl. updated components test).
- `npm run test:int` → all pass (existing + shortlist).
- `npm run build` → compiles; `/shortlist` route present.
- Dev-server: save from a search card (bookmark fills) + from profile detail; `/shortlist` lists saved profiles with remove/view; `/home` shows real saved count; non-verified member redirected off `/shortlist`.
