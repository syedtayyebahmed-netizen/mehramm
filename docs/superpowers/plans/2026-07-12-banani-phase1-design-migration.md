# Banani Design Migration — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin the app's already-built screens to the banani design system (tokens + Inter + shared components) with **zero backend changes** and all existing tests still passing.

**Architecture:** Swap the Tailwind v4 `@theme` tokens and fonts centrally in `app/globals.css` + `app/layout.tsx`, add three shared presentational components, then port each existing screen's markup from its committed banani source (`docs/design/banani/screens/*.jsx`) into the corresponding route — preserving every server action, Supabase query, redirect, and validation exactly. Features banani shows that don't exist yet render as disabled/stub UI.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, `@supabase/ssr`, Vitest + @testing-library/react.

## Global Constraints

- **No backend changes.** Server actions, Supabase clients, RLS, migrations, redirects, and `basicDetailsSchema` are untouched. Only markup, styling, shared components, and fonts change. If a change would alter behavior, it is out of scope.
- **Existing tests must stay green, unchanged:** `npm test` = 15/15 unit, `npm run test:int` = 15/15 integration. A failing existing test means an accidental behavior change — fix the change, not the test.
- **Design source of truth:** `docs/design/banani/theme.css`, `docs/design/banani/components/*.jsx`, `docs/design/banani/screens/*.jsx`. Port their JSX/markup faithfully; adapt only where this plan specifies (wiring, stubs).
- **i18n:** English-as-key `t('...')` (banani style). `lib/i18n.ts` already returns the key when absent from the dictionary, so `t('Create Account')` renders "Create Account" with no mapping. Do NOT add `messages/en.json` entries for banani strings. Existing dot-key screens keep working.
- **Icons:** inline SVG exactly as banani provides (no icon library).
- **Fonts:** Inter only (body + headings), via `next/font/google`.
- **Palette (exact):** primary `#0F3D3A`, primary-foreground/ivory `#FAF6EC`, accent/bronze `#B8925A`, background `#FAF6EC`, foreground `#1C1A17`, surface `#FFFFFF`, border `#E5DFD0`, input `#F0EAD8`, muted `#EDE8DC`, muted-foreground `#6B665C`, success `#2D7A4F` (bg `#E8F5EE`), warning `#C17D2B` (bg `#FEF3E2`), error `#B03A2E` (bg `#FDEDEB`), secondary `#E8F0EF` (fg `#0F3D3A`), teal-light `#1A5C58`, teal-deep `#0F3D3A`, cream `#F5F1E8`.
- **Every task ends with a commit.** DRY, YAGNI, frequent commits.

---

## Task 1: Design tokens + Inter fonts + logo asset

**Files:**
- Modify: `app/globals.css` (replace the `@theme` block; keep the shadcn `:root`/`.dark`/`@theme inline` mappings working)
- Modify: `app/layout.tsx` (Inter via next/font; drop Source Serif / IBM Plex)
- Create: `public/mehramm-logo.png` (downloaded banani logo)

**Interfaces:**
- Consumes: nothing.
- Produces: banani `@theme` utility classes (`bg-primary`, `text-accent`, `bg-surface`, `text-success`, `border-border`, `bg-muted`, `text-muted-foreground`, radii `rounded-md`/`-lg`/`-xl`, text sizes) available app-wide; `--font-sans` = Inter.

- [ ] **Step 1: Download the banani logo into `public/`**

The logo URL is in `docs/design/banani/screens/Splash.jsx` (the `<img src="https://firebasestorage.googleapis.com/...">`). Download it:
```bash
cd "/c/claude code work/mehramm" && node -e "const https=require('https');const fs=require('fs');const url=require('fs').readFileSync('docs/design/banani/screens/Splash.jsx','utf8').match(/src=\"(https:[^\"]+)\"/)[1];https.get(url,r=>{const f=fs.createWriteStream('public/mehramm-logo.png');r.pipe(f);f.on('finish',()=>console.log('saved',f.bytesWritten||'ok'))}).on('error',e=>{console.error('DL FAILED',e.message);process.exit(1)})"
```
If the download fails, create `public/mehramm-logo.svg` with a simple bronze-on-teal "M" wordmark instead and use that path in Task 3; note the substitution in the report.

- [ ] **Step 2: Replace the `@theme` block in `app/globals.css`**

Open `docs/design/banani/theme.css` and copy its entire `@theme { … }` body. In `app/globals.css`, replace the existing Mehramm `@theme { --color-teal … }` block with banani's tokens. Keep `@import "tailwindcss";` at the top. Set `--font-body` and `--font-headings` to `var(--font-sans)` (wired in Step 3) so Inter flows through. Keep the existing shadcn blocks below it (`:root`, `.dark`, `@theme inline`) BUT update the `:root` shadcn values to reference banani tokens so shadcn components match:
```css
:root {
  --radius: 0.5rem;
  --background: #FAF6EC;
  --foreground: #1C1A17;
  --card: #FFFFFF;
  --card-foreground: #1C1A17;
  --popover: #FFFFFF;
  --popover-foreground: #1C1A17;
  --primary: #0F3D3A;
  --primary-foreground: #FAF6EC;
  --secondary: #E8F0EF;
  --secondary-foreground: #0F3D3A;
  --muted: #EDE8DC;
  --muted-foreground: #6B665C;
  --accent: #B8925A;
  --accent-foreground: #FAF6EC;
  --destructive: #B03A2E;
  --destructive-foreground: #FAF6EC;
  --border: #E5DFD0;
  --input: #F0EAD8;
  --ring: #0F3D3A;
}
```
Keep the existing `.dark { … }` and `@theme inline { … }` mapping blocks as they are (they map `--color-*` → the `:root` vars). Update `body` base styles to `background: var(--color-background); color: var(--color-foreground); font-family: var(--font-sans);` and remove the `h1,h2,h3 { font-family: serif }` rule (Inter is used for everything now).

**Transitional legacy aliases (important):** screens that aren't re-skinned until later tasks still reference the OLD token names (`bg-teal`, `text-ivory`, `bg-ivory`, `bg-sand`, `bg-bronze`, `text-ink`, `text-muted`, `text-error`, `text-amber`, `bg-teal-tint`, `bg-slate`). To keep every not-yet-migrated screen styled during the migration, ADD these legacy names inside the same `@theme` block as aliases onto banani values, so the app stays fully styled after every task:
```css
  --color-teal: #0F3D3A;
  --color-teal-tint: #E8F0EF;
  --color-sand: #EFE8D8;
  --color-bronze: #B8925A;
  --color-ink: #1C1A17;
  --color-amber: #C17D2B;
  --color-slate: #20242a;
```
(These are the names NOT already in banani's set — `--color-ivory` and `--color-error` are canonical banani tokens, so they need no alias. These aliases are removed in Task 8 once all screens are migrated.) Note `--color-muted`/`--color-muted-foreground` exist in banani, so `text-muted-foreground` works; old bare `text-muted` usages get migrated per-screen.

- [ ] **Step 3: Wire Inter in `app/layout.tsx`**

Replace the font imports/wiring. New `app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = { title: "Mehramm", description: "A verified path to marriage, for Syed families across Pakistan." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 4: Build + run existing tests**

Run: `npm run build` — Expected: compiles, no undefined-utility errors.
Run: `npm test` — Expected: 15/15 pass (font/token changes don't affect logic).

- [ ] **Step 5: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): adopt banani tokens + Inter fonts + logo asset"
```

---

## Task 2: Shared components — VerifiedBadge, ProfileCard, BottomNav (TDD)

**Files:**
- Create: `components/verified-badge.tsx`, `components/profile-card.tsx`, `components/bottom-nav.tsx`
- Create: `tests/unit/components.test.tsx`

**Interfaces:**
- Consumes: banani tokens (Task 1).
- Produces:
  - `VerifiedBadge({ size?: "sm" | "md" | "lg" })`
  - `ProfileCard({ id: string; masked_name: string | null; age: number | null; city: string | null; gender: string | null })` — renders a `next/link` to `/profile/${id}`.
  - `BottomNav({ active: "home" | "search" | "shortlist" | "notifications" | "profile" })` — `search` links to `/search`; the other four are disabled (no navigation).

- [ ] **Step 1: Write the failing component tests**

Create `tests/unit/components.test.tsx`:
```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { VerifiedBadge } from "@/components/verified-badge";
import { ProfileCard } from "@/components/profile-card";
import { BottomNav } from "@/components/bottom-nav";

describe("VerifiedBadge", () => {
  it("renders the Verified label", () => {
    render(<VerifiedBadge />);
    expect(screen.getByText("Verified")).toBeDefined();
  });
});

describe("ProfileCard", () => {
  it("shows masked name + age and links to the profile detail", () => {
    render(<ProfileCard id="abc" masked_name="S. Zaidi" age={29} city="Lahore" gender="female" />);
    expect(screen.getByText(/S\. Zaidi/)).toBeDefined();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/profile/abc");
  });
});

describe("BottomNav", () => {
  it("links Search to /search and renders Home as a non-link", () => {
    render(<BottomNav active="search" />);
    const links = screen.getAllByRole("link");
    expect(links.some((l) => l.getAttribute("href") === "/search")).toBe(true);
    // Home has no destination in Phase 1 → not a link
    expect(links.some((l) => l.getAttribute("href") === "/home")).toBe(false);
  });
});
```

- [ ] **Step 2: Run to see it fail**

Run: `npm test -- components` — Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `components/verified-badge.tsx`**

Port `docs/design/banani/components/VerifiedBadge.jsx` to TSX: keep the exact inline SVG and styles, type the prop as `{ size?: "sm" | "md" | "lg" }`, and keep `{t('Verified')}` → replace `t('Verified')` with the literal `"Verified"` wrapped by the app's `t`: `import { t } from "@/lib/i18n";` then `{t("Verified")}`. (Banani's bare `t(...)` must become an import of the app's `t`.)

- [ ] **Step 4: Implement `components/profile-card.tsx`**

Port `docs/design/banani/components/ProfileCard.jsx` to TSX. Replace its mock props with the typed interface above. Wrap the card in `<Link href={`/profile/${id}`}>` (`import Link from "next/link"`). Render `masked_name`, `age`, `city` from props (not mock data). Any photo/avatar area uses the banani gradient placeholder (no real photos in Phase 1). Import `t` from `@/lib/i18n` for any banani `t(...)` strings. Mark `"use client"` only if it uses interactivity; otherwise keep it a server-compatible component (prefer no `"use client"`).

- [ ] **Step 5: Implement `components/bottom-nav.tsx`**

Port `docs/design/banani/components/BottomNav.jsx` to TSX as a client component (`"use client"`, uses `usePathname` from `next/navigation` for active state if `active` prop not passed — but accept the `active` prop per the interface). Wire only the `search` item as `<Link href="/search">`; render `home`, `shortlist`, `notifications`, `profile` as `<div>` (or `<button disabled>`) with reduced opacity (`opacity-40`) and no navigation, plus a small "soon" affordance is optional. Keep banani's inline SVG icons, active-indicator bar, and the alerts badge dot markup (static). Import `t` if needed.

- [ ] **Step 6: Run tests + build**

Run: `npm test -- components` — Expected: PASS.
Run: `npm test` — Expected: full unit suite green (now 4 files or more).
Run: `npm run build` — Expected: compiles.

- [ ] **Step 7: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): banani shared components (VerifiedBadge, ProfileCard, BottomNav) + tests"
```

---

## Task 3: Splash at `/` + Welcome at `/welcome`

**Files:**
- Modify: `app/page.tsx` (becomes the Splash client screen)
- Create: `app/welcome/page.tsx` (the re-skinned Welcome, moved from root)

**Interfaces:**
- Consumes: logo asset (Task 1), tokens (Task 1).
- Produces: `/` route = splash auto-advancing to `/welcome`; `/welcome` = Welcome with CTAs.

- [ ] **Step 1: Create `app/welcome/page.tsx` from banani Welcome**

Port `docs/design/banani/screens/Welcome.jsx` markup into `app/welcome/page.tsx`. Preserve the real CTAs: the primary button links to `/signup` (Create Account), the secondary to `/login` (I already have an account). Use `next/link` for both. Replace banani `t(...)` calls with `import { t } from "@/lib/i18n"`. Use `next/image` or `<img src="/mehramm-logo.png">` for the logo. This is a server component.

- [ ] **Step 2: Replace `app/page.tsx` with the Splash**

Port `docs/design/banani/screens/Splash.jsx` into `app/page.tsx` as a **client component**:
```tsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";

export default function Splash() {
  const router = useRouter();
  useEffect(() => {
    const id = setTimeout(() => router.replace("/welcome"), 1600);
    return () => clearTimeout(id);
  }, [router]);
  return (
    /* banani Splash.jsx markup here: teal gradient, <img src="/mehramm-logo.png">,
       tagline via t(...), the three loading dots, and the © footer */
  );
}
```
Fill the JSX body from `docs/design/banani/screens/Splash.jsx` (swap the firebase `<img src>` for `/mehramm-logo.png`, and its bare `t(...)` for the imported `t`).

- [ ] **Step 3: Repoint any internal links to `/` that meant "welcome"**

Grep for links to the root: `grep -rn "href=\"/\"" app` . For any that navigated to the Welcome content (e.g. a logo/back link), repoint to `/welcome`. Do NOT change the auth server-action redirects in `app/(auth)/actions.ts` (they stay `/onboarding/account-type`, `/`, `/login` as-is per the spec).

- [ ] **Step 4: Build + verify routes**

Run: `npm run build` — Expected: compiles; `/` and `/welcome` both listed as routes.
Run: `npm test` — Expected: unit suite green.

- [ ] **Step 5: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): splash at / auto-advancing to re-skinned /welcome"
```

---

## Task 4: Re-skin auth screens — signup + login

**Files:**
- Modify: `app/(auth)/signup/page.tsx`
- Modify: `app/(auth)/login/page.tsx`

**Interfaces:**
- Consumes: tokens (Task 1). Preserves `signUp` / `signIn` server actions from `app/(auth)/actions.ts`.
- Produces: re-skinned signup/login screens; email+password only.

- [ ] **Step 1: Re-skin `app/(auth)/signup/page.tsx`**

Port `docs/design/banani/screens/SignUp.jsx` markup. **Preserve exactly** the existing `<form action={signUp}>` with `name="email"` (type email, required) and `name="password"` (type password, required, minLength 8) inputs, and the existing `searchParams` error handling (`{error && <p>{t("auth.error.generic")}</p>}`). **Stub/remove** any banani social-login buttons, phone/OTP fields, or third-party auth — they are not wired in Phase 1 (render nothing or a visibly disabled control). Keep `import { signUp } from "../actions"` and `import { t } from "@/lib/i18n"`. Replace banani `t('English')` calls with the imported `t`.

- [ ] **Step 2: Re-skin `app/(auth)/login/page.tsx`**

Port `docs/design/banani/screens/Login.jsx` markup. Preserve the `<form action={signIn}>` with the same email/password inputs and error handling. **Disable/hide** the banani "Forgot Password" link (route doesn't exist until Phase 2) — render it as a non-navigating muted span, or omit it. Stub social login. Keep `import { signIn } from "../actions"`.

- [ ] **Step 3: Build + verify auth behavior unchanged**

Run: `npm run build` — Expected: compiles.
Run: `npm test` — Expected: unit suite green.
Run: `npm run test:int -- schema` — Expected: still passes (sanity that Supabase wiring untouched).

- [ ] **Step 4: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): re-skin signup + login to banani (email/password preserved)"
```

---

## Task 5: Re-skin onboarding — account type, basic details, CNIC

**Files:**
- Modify: `app/(app)/onboarding/account-type/page.tsx`
- Modify: `app/(app)/onboarding/basic/page.tsx`
- Modify: `app/(app)/onboarding/cnic/page.tsx` and `app/(app)/onboarding/cnic/upload-form.tsx`

**Interfaces:**
- Consumes: tokens (Task 1). Preserves `setAccountType`, `saveBasicDetails`, `submitCnic` from `app/(app)/actions.ts`.
- Produces: re-skinned onboarding steps 1–2 (of banani's 4).

- [ ] **Step 1: Re-skin account-type from `ProfileOwnership.jsx`**

Port `docs/design/banani/screens/ProfileOwnership.jsx`. Preserve the two `<form action={async () => { "use server"; await setAccountType("self"|"guardian"); }}>` submit buttons wiring exactly. Replace banani `t(...)` with imported `t`.

- [ ] **Step 2: Re-skin basic details from `ProfileStep1.jsx`**

Port `docs/design/banani/screens/ProfileStep1.jsx`. **Preserve exactly** the `<form action={saveBasicDetails}>` with inputs `name="full_name"`, `name="date_of_birth"` (type date), `name="gender"` (select: male/female), `name="marital_status"` (select: never_married/divorced/widowed/khula), `name="city"`, and the `?error=1` banner. Keep banani's 4-step progress bar visual but only these Step-1 fields are present. **Do NOT add** any Family Background / Match Preferences fields (Steps 3–4, later phases). Keep `import { saveBasicDetails } from "../../actions"`.

- [ ] **Step 3: Re-skin CNIC from `ProfileStep2.jsx`**

Port `docs/design/banani/screens/ProfileStep2.jsx` into `page.tsx` (server) + `upload-form.tsx` (client). Preserve the client `<form action={submitCnic}>` with `name="cnic_number"`, `name="front"` (file), `name="back"` (file), `name="consent"` (checkbox), the submit-button gating on front+back+consent, and the `?error=duplicate`/`?error=generic` banners. Replace banani `t(...)` with imported `t`.

- [ ] **Step 4: Build + verify onboarding behavior unchanged**

Run: `npm run build` — Expected: compiles.
Run: `npm test` — Expected: green.
Run: `npm run test:int -- profile-actions` and `npm run test:int -- cnic-submit` — Expected: still pass (owner update + CNIC uniqueness behavior intact).

- [ ] **Step 5: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): re-skin onboarding (account-type, basic, cnic) to banani"
```

---

## Task 6: Re-skin verification-pending screen

**Files:**
- Modify: `app/(app)/pending/page.tsx`

**Interfaces:**
- Consumes: tokens (Task 1). Preserves the existing `createServerClient` status read + `if (!user) redirect("/login")` guard + pending/rejected branch.
- Produces: re-skinned `/pending`.

- [ ] **Step 1: Re-skin from `VerificationStatus.jsx`**

Port `docs/design/banani/screens/VerificationStatus.jsx`. **Preserve** the server-side `const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect("/login");` guard and the `rejected = profile?.status === "rejected"` branch — banani's "pending" layout is the non-rejected branch, and the rejected state keeps the existing "Re-upload CNIC" `Link` to `/onboarding/cnic`. Replace banani `t(...)` with imported `t`. (Banani also has a separate `VerificationApproved.jsx` — NOT used in Phase 1; the verified state routing is a later phase.)

- [ ] **Step 2: Build + verify**

Run: `npm run build` — Expected: compiles.
Run: `npm test` — Expected: green.

- [ ] **Step 3: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): re-skin verification-pending screen to banani"
```

---

## Task 7: Re-skin search + masked profile detail

**Files:**
- Modify: `app/(app)/search/page.tsx`
- Modify: `app/(app)/profile/[id]/page.tsx`

**Interfaces:**
- Consumes: tokens (Task 1); `ProfileCard`, `BottomNav`, `VerifiedBadge` (Task 2). Preserves the `public_profiles` queries.
- Produces: re-skinned `/search` and `/profile/[id]`.

- [ ] **Step 1: Re-skin `/search` from `SearchFilters.jsx`**

Port `docs/design/banani/screens/SearchFilters.jsx`. **Preserve exactly** the query: `supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("gender", gender)` with the optional `.ilike("city", ...)`, the GET-form filter (`gender` radios defaulting per `searchParams`, `city` input, Apply), the result count, and the empty state. Render each result with `<ProfileCard {...p} />`. Add `<BottomNav active="search" />` at the bottom. Only keep filter controls for fields we store (gender, city); **stub/omit** banani's extra filters (age range, sect, etc. — later phases). Replace banani `t(...)` with imported `t`.

- [ ] **Step 2: Re-skin `/profile/[id]` from `MaskedProfile.jsx`**

Port `docs/design/banani/screens/MaskedProfile.jsx`. **Preserve exactly** the query `supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("id", id).single()` and `if (!p) notFound();`. Render masked fields + `<VerifiedBadge />`. **Stub/disable** banani's contact-request / "request to connect" / shortlist buttons (Phases 5–6) — render them visibly disabled (`opacity-40`, non-functional) so the design reads complete without implying working actions. Replace banani `t(...)` with imported `t`.

- [ ] **Step 3: Build + verify discovery behavior unchanged**

Run: `npm run build` — Expected: compiles.
Run: `npm test` — Expected: green.
Run: `npm run test:int -- rls` — Expected: passes (masked-view discovery rules intact).

- [ ] **Step 4: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): re-skin search + masked profile with banani components"
```

---

## Task 8: Admin console theming pass

**Files:**
- Modify (as needed): `app/(admin)/layout.tsx`, `app/(admin)/admin/verification/page.tsx`, `app/(admin)/admin/verification/review-panel.tsx`

**Interfaces:**
- Consumes: tokens (Task 1). Preserves all admin logic and `decideVerification`.
- Produces: admin console visually consistent with the new tokens/Inter (banani has no admin design, so this is a light consistency pass, not a re-skin).

- [ ] **Step 1: Migrate admin files off the legacy token names**

The admin screens use legacy tokens (`bg-slate`, `text-ink`, `bg-teal`, `text-error`, `text-amber`, `text-muted`, `bg-teal-tint`). Replace each with its banani equivalent so the admin console uses the real design tokens (not the transitional aliases): `bg-slate`→`bg-[#20242a]`, `text-ink`→`text-foreground`, `bg-teal`→`bg-primary`, `text-white`→(keep), `text-error`→`text-error` (unchanged — exists in banani), `text-amber`→`text-warning`, `text-muted`→`text-muted-foreground`, `bg-teal-tint`→`bg-secondary`. Keep the layout/structure identical.

- [ ] **Step 2: Remove the transitional legacy aliases from `app/globals.css`**

Now that every screen (member + admin) is migrated, delete the legacy alias lines added in Task 1: `--color-teal`, `--color-teal-tint`, `--color-sand`, `--color-bronze`, `--color-ink`, `--color-amber`, `--color-slate`. Do NOT touch banani's canonical tokens (including `--color-ivory` and `--color-error`, which stay). Then grep to confirm nothing still references a removed name: `grep -rnE "bg-teal\b|text-ink\b|bg-sand\b|bg-bronze\b|bg-teal-tint\b|bg-slate\b|text-amber\b" app components` — Expected: no matches. (`bg-ivory`/`text-ivory` and `text-error`/`bg-error` remain valid.)

- [ ] **Step 3: Build + verify admin route**

Run: `npm run build` — Expected: compiles.
Run: `npm run test:int -- review-actions` — Expected: passes (reviewer decision behavior intact).
Manually: `/admin/verification` renders styled (requires a reviewer session; at minimum confirm it compiles and the route is present).

- [ ] **Step 4: Commit**
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat(design): align admin console with banani tokens"
```

---

## Final verification (after all tasks)

- `npm test` → 15+ unit (existing 15 + component tests) all pass.
- `npm run test:int` → 15/15 integration pass (behavior fully preserved).
- `npm run build` → compiles.
- Dev-server visual pass: `/` (splash → `/welcome`), `/welcome`, `/signup`, `/login`, onboarding steps, `/pending`, `/search` (Men filter shows the masked card), `/profile/[id]`, `/admin/verification` — all render in the banani look with Inter, no console errors.
