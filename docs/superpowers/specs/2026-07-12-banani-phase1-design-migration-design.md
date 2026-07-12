# Phase 1 — Banani Design-System Migration + Re-skin (Design Spec)

**Date:** 2026-07-12
**Status:** Approved (design), pending spec review
**Part of:** the multi-phase "full product build-out" redesigning Mehramm to the banani design system. This spec covers **Phase 1 only**. Later phases (onboarding/auth completion, extended profile creation, home dashboard, discovery/shortlist, contact request & reveal, notifications) are out of scope here and get their own spec/plan/build cycles.

## Goal

Adopt the banani visual language across the app's **already-built surface**, with **zero backend changes**. Every server action, Supabase query, RLS rule, redirect, validation schema, and route behavior stays exactly as it is today. Only markup, styling, shared components, and fonts change. When banani's static mockups conflict with the app's real behavior, **real behavior wins**; features banani shows that don't exist yet render as **disabled/stub UI**.

## Source of truth

Banani design sources are committed at `docs/design/banani/`:
- `theme.css` — the banani `@theme` token set (colors, radii, text sizes, fonts).
- `components/{VerifiedBadge,ProfileCard,BottomNav}.jsx` — shared components.
- `screens/*.jsx` — all 23 screen designs (Phase 1 uses the subset below; the rest are reference for later phases).

Banani conventions observed: inline SVG icons (no icon library), semantic Tailwind utility classes (`bg-surface`, `text-success`, `border-border`) backed by `@theme` tokens **plus** precise inline `style={{}}` values, and `t('English text')` for all strings. The screens are static prototypes (no wiring, mock data).

## Global decisions (approved)

1. **Bottom nav:** render banani's full 5-tab bar (Home / Search / Shortlist / Alerts / Profile). **Only Search is live** in Phase 1; Home / Shortlist / Alerts / **Profile** render **disabled** ("soon"). Profile is disabled because no self-profile ("my profile") route exists yet — it becomes live in the Home Dashboard phase. Active tab derived from the current route.
2. **Splash on web:** `/` becomes the banani Splash (client component) that auto-advances to `/welcome` after a short delay. The Welcome screen (CTAs) moves to `/welcome`; internal links/CTAs that pointed at `/` for the welcome content are repointed to `/welcome`. Auth redirects are **left unchanged** (`signUp` → `/onboarding/account-type`, `signIn` → `/`, `signOut` → `/login`); an authenticated user hitting `/` still passes through the brief splash to `/welcome` — the same pre-existing "logged-in user sees Welcome" quirk as today, plus the splash. Proper status-based post-login routing (draft→onboarding, pending→/pending, verified→home) is explicitly a later-phase concern, not Phase 1.
3. **i18n:** adopt **English-as-key** `t('...')` as banani writes it. The existing `t()` (`lib/i18n.ts`) already returns the key string when it's not in the dictionary, so banani's calls render correctly with zero mapping. Existing dot-keys keep working (same `t()`); no migration of the old 9 screens' keys is required. Urdu later maps English→Urdu.

## Work breakdown

### A. Tokens & fonts
- **`app/globals.css`:** replace the current `@theme` block with banani's token set from `docs/design/banani/theme.css` (background `#FAF6EC`, foreground `#1C1A17`, primary `#0F3D3A`, primary-foreground, secondary(+fg), muted(+fg), accent `#B8925A`(+fg), success/warning/error (+ `-bg` variants), surface `#FFFFFF`, teal-light/deep, ivory, cream, border `#E5DFD0`, input `#F0EAD8`; radii sm 6 / md 12 / lg 16 / xl 24; text xs 11 → 4xl 36). **Keep the shadcn token names** (`--background`, `--primary`, `--border`, `--ring`, `--radius`, …) mapped onto banani's semantic values so `components/ui/{button,input,label}` keep working. The old Mehramm-specific names (`--color-teal`, `--color-sand`, etc.) may be dropped or aliased; nothing in the re-skinned screens should depend on them afterward.
- **`app/layout.tsx`:** load **Inter** via `next/font/google` (single family for body + headings) and drop Source Serif 4 / IBM Plex Sans / IBM Plex Mono. Update the font CSS variables accordingly.
- **Logo asset:** download banani's Splash logo (the Firebase URL in `screens/Splash.jsx`) into `public/` (e.g. `public/mehramm-logo.png`) and reference it locally. If the download fails, fall back to a simple inline wordmark and note it.

### B. Shared components (`components/`)
- **`VerifiedBadge.tsx`** — transcribe banani's component (props: `size`). Presentational.
- **`ProfileCard.tsx`** — banani styling; typed props from real masked data (`id, masked_name, age, city, gender`); wraps a `next/link` to `/profile/[id]`. No mock fields.
- **`BottomNav.tsx`** — 5 tabs. Only `search` → `/search` is live. `home`, `shortlist`, `notifications`, and `profile` all render **disabled** (muted, non-navigating, "soon") in Phase 1 — there is no self-profile route yet. `active` derived from `usePathname()`.

### C. Re-skin existing screens (markup/styling only; wiring preserved)

| Route | Banani screen | Wiring preserved | Stub/disable |
|---|---|---|---|
| `/` | `Splash.jsx` | new client screen; auto-advance to `/welcome` | — |
| `/welcome` | `Welcome.jsx` | CTAs → `/signup`, `/login` | — |
| `/signup` | `SignUp.jsx` | `signUp` action, email+password | social login, OTP, any non-email auth |
| `/login` | `Login.jsx` | `signIn` action, email+password | social login; Forgot-Password link disabled/hidden |
| `/onboarding/account-type` | `ProfileOwnership.jsx` | `setAccountType('self'\|'guardian')` | — |
| `/onboarding/basic` | `ProfileStep1.jsx` | `saveBasicDetails` + `basicDetailsSchema` fields only | any fields belonging to Steps 3/4 |
| `/onboarding/cnic` | `ProfileStep2.jsx` | `submitCnic` (files, consent, hash) | — |
| `/pending` | `VerificationStatus.jsx` | real pending vs rejected branch | — |
| `/search` | `SearchFilters.jsx` | `public_profiles` query + gender/city filters; uses ProfileCard + BottomNav | filters for fields we don't store yet |
| `/profile/[id]` | `MaskedProfile.jsx` | real masked-view data; VerifiedBadge | contact-request / shortlist buttons (Phase 6/5) |
| `/admin/verification` | *(no banani design)* | layout & logic unchanged | — (inherits new tokens/Inter only) |

Progress bars on onboarding screens keep banani's 4-step visual even though only Steps 1–2 exist; Steps 3–4 segments render as upcoming/inactive.

### D. Explicitly NOT in Phase 1
No new backend, DB columns, migrations, routes, or tables. No OTP/phone auth, Forgot-Password flow, Family Background, Match Preferences, Home Dashboard, Shortlist, Notifications, or contact reveal. Those are stubbed/disabled in the UI and built in later phases.

## Architecture / isolation

- **Tokens** live once in `globals.css`; every screen consumes them via utility classes. Changing a token restyles the app centrally.
- **Shared components** (`VerifiedBadge`, `ProfileCard`, `BottomNav`) each have one clear responsibility and a typed prop interface; screens compose them. `ProfileCard`/`BottomNav` are the only components that know about routes.
- **Screens** remain server components where they are today (data-fetching pages stay server-side); only `Splash` and any interactive nav become client components. Server actions and Supabase clients are untouched.

## Testing & verification

- **No behavior change**, so the existing suites must pass **unchanged**: `npm test` (15 unit) and `npm run test:int` (15 integration). Any test that fails indicates an accidental behavior change to fix.
- `npm run build` must compile.
- Visual verification via the dev server: each re-skinned route renders, public routes 200, protected routes still redirect to `/login`, and the approved-profile still appears in `/search` (Men filter) as a masked card.
- Pure-visual changes do not require new automated tests; no test is added unless a component contains real logic (e.g. `BottomNav` active-state or disabled-tab behavior may get a small unit test).

## Risks

- **Token reconciliation:** banani's semantic tokens must still satisfy the shadcn components' variable names. Mitigate by mapping shadcn names onto banani values and building after the change.
- **Splash routing:** moving Welcome to `/welcome` touches the `signIn` redirect and any internal links to `/`. Audit links (`/` → `/welcome`) during implementation.
- **Banani screens referencing unbuilt features:** must be stubbed consistently, not wired to nonexistent routes/data.
