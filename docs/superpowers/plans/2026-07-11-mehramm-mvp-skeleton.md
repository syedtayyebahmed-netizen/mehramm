# Mehramm MVP Walking Skeleton — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a thin, end-to-end "walking skeleton" of Mehramm where a member signs up (email), creates a basic profile, uploads a CNIC, a reviewer approves it in an admin queue, and only then does the profile appear as a masked card in another member's search — with every privacy rule enforced at the Postgres (RLS) layer.

**Architecture:** Next.js 16 App Router (mobile-first member app + desktop admin console as route groups) talking to a **hosted** Supabase project (Postgres + Auth + Storage). Trust is enforced in the database: base tables are unreadable by non-owners, discovery goes through a masked `public_profiles` view, and CNIC files live in a private Storage bucket readable only by a `reviewer` role. Pure domain logic (masking, hashing, validation) is isolated in `lib/` and unit-tested; the RLS rules are covered by integration tests that hit the linked Supabase project as different roles.

**Tech Stack:** Next.js 16.2.x, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, `@supabase/ssr` + `@supabase/supabase-js`, zod, react-hook-form, Vitest.

## Global Constraints

- **Node** ≥ 24 (present: v24.15.0). Package manager: **npm**.
- **No Docker / no local Supabase** — use a hosted Supabase project; apply migrations with `npx supabase db push` against the linked remote.
- **Next.js is 16.x** — App Router, `async` `cookies()`/`headers()`, server components by default. This is NOT older Next.js; when unsure, read `node_modules/next/dist/docs/`.
- **Design tokens (exact):** teal `#0f3d3a`, ivory `#faf6ec`, sand `#efe8d8`, bronze `#b8925a`, ink `#1c1a17`, teal-tint `#e7ede9`, error `#a13d33`, amber `#8a6d3f`, admin-slate `#20242a`.
- **Fonts:** Source Serif 4 (headings), IBM Plex Sans (body/UI), IBM Plex Mono (labels, CNIC numbers).
- **Copy tone:** calm, declarative, factual. No exclamation marks, no scores/percentages, no "matches!" hype.
- **Privacy defaults:** `photo_visibility` defaults to `mutual_only`; profiles are never discoverable unless `status = 'verified'` and not paused.
- **CNIC number is never stored in plaintext** — only a salted hash (`cnic_number_hash`).
- **All UI strings go through the `t()` dictionary** (English filled in; Urdu additive later).
- **Every task ends with a commit.** DRY, YAGNI, TDD.

---

## File Structure

```
mehramm/
  app/
    layout.tsx                     # root layout, fonts, <html lang>
    globals.css                    # Tailwind v4 + design tokens
    (auth)/
      welcome/page.tsx             # Screen 01 splash
      signup/page.tsx              # email signup
      login/page.tsx               # email login
    (app)/
      layout.tsx                   # authed shell + gating
      onboarding/
        account-type/page.tsx      # Screen 03
        basic/page.tsx             # Screen 04 (Step 1)
        cnic/page.tsx              # Screen 05 (Step 2)
      pending/page.tsx             # Screen 08
      search/page.tsx              # Screen 10
      profile/[id]/page.tsx        # Screen 11 masked detail (view-only)
      actions.ts                   # server actions: profile + cnic submit
    (admin)/
      layout.tsx                   # reviewer-role gating + slate shell
      admin/verification/page.tsx  # Screen 19 queue
      admin/actions.ts             # server actions: approve/reject/flag
  lib/
    supabase/
      server.ts                    # server component / action client
      browser.ts                   # client component client
      middleware.ts                # session refresh helper
      admin.ts                     # service-role client (server-only)
    env.ts                         # validated env access
    masking.ts                     # maskName, ageFromDob
    cnic.ts                        # hashCnic
    validation.ts                  # zod schemas
    i18n.ts                        # t() helper
  messages/en.json                 # UI strings
  middleware.ts                    # Next middleware -> supabase session
  supabase/
    migrations/                    # SQL migrations (pushed to remote)
  tests/
    integration/rls.test.ts        # RLS behaviour vs. roles
  vitest.config.ts
  .env.local                       # (gitignored) supabase keys + hash secret
  components.json                  # shadcn config
```

---

## Task 1: Scaffold Next.js app, design tokens, fonts, i18n dictionary

**Files:**
- Create (via generator): whole Next.js app tree, `package.json`, `tsconfig.json`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx`
- Create: `lib/i18n.ts`, `messages/en.json`, `tests/unit/i18n.test.ts`, `vitest.config.ts`
- Modify: `app/layout.tsx`, `app/globals.css`

**Interfaces:**
- Produces: `t(key: string): string` from `lib/i18n.ts`; Tailwind theme tokens `--color-teal`, `--color-ivory`, `--color-sand`, `--color-bronze`, `--color-ink`, `--color-teal-tint`, `--color-error`, `--color-amber`, `--color-slate`.

- [ ] **Step 1: Move the committed docs aside so the generator sees an (almost) empty dir**

Run:
```bash
cd "/c/claude code work/mehramm" && mv docs ../mehramm-docs-tmp
```

- [ ] **Step 2: Scaffold Next.js in place (non-interactive)**

Run:
```bash
cd "/c/claude code work/mehramm" && npx create-next-app@latest . \
  --ts --tailwind --eslint --app --no-src-dir --turbopack \
  --import-alias "@/*" --use-npm --yes
```
Expected: creates `app/`, `package.json`, `next.config.ts`, `tsconfig.json`. If it warns the directory is not empty because of `.git`, that is fine — it keeps `.git`.

- [ ] **Step 3: Restore docs**

Run:
```bash
cd "/c/claude code work/mehramm" && rm -rf docs && mv ../mehramm-docs-tmp docs
```

- [ ] **Step 4: Install runtime + test dependencies**

Run:
```bash
cd "/c/claude code work/mehramm" && npm install @supabase/ssr @supabase/supabase-js zod react-hook-form @hookform/resolvers date-fns && npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react
```

- [ ] **Step 5: Add test scripts + install shadcn base**

Modify `package.json` `"scripts"` to add:
```json
"test": "vitest run",
"test:watch": "vitest"
```
Then run:
```bash
cd "/c/claude code work/mehramm" && npx shadcn@latest init -d -y && npx shadcn@latest add button input label -y
```
Expected: creates `components.json`, `components/ui/button.tsx`, etc. (If shadcn prompts, accept defaults: Neutral base color, CSS variables yes.)

- [ ] **Step 6: Write design tokens + fonts into `app/globals.css`**

Replace `app/globals.css` with:
```css
@import "tailwindcss";

@theme {
  --color-teal: #0f3d3a;
  --color-teal-tint: #e7ede9;
  --color-ivory: #faf6ec;
  --color-sand: #efe8d8;
  --color-bronze: #b8925a;
  --color-ink: #1c1a17;
  --color-muted: #6b665c;
  --color-error: #a13d33;
  --color-amber: #8a6d3f;
  --color-slate: #20242a;
  --font-serif: "Source Serif 4", Georgia, serif;
  --font-sans: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}

body { background: var(--color-sand); color: var(--color-ink); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }
h1, h2, h3 { font-family: var(--font-serif); }
```

- [ ] **Step 7: Wire fonts + lang in `app/layout.tsx`**

Replace `app/layout.tsx` with:
```tsx
import type { Metadata } from "next";
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "600", "700"] });
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "600"] });

export const metadata: Metadata = { title: "Mehramm", description: "A verified path to marriage, for Syed families across Pakistan." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Write the failing test for `t()`**

Create `messages/en.json`:
```json
{ "welcome.title": "Mehramm", "welcome.tagline": "A verified path to marriage, for Syed families across Pakistan." }
```
Create `tests/unit/i18n.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { t } from "@/lib/i18n";

describe("t", () => {
  it("returns the string for a known key", () => {
    expect(t("welcome.title")).toBe("Mehramm");
  });
  it("returns the key itself for an unknown key", () => {
    expect(t("does.not.exist")).toBe("does.not.exist");
  });
});
```

- [ ] **Step 9: Create `vitest.config.ts` and run the test to see it fail**

Create `vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", globals: true },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```
Run: `npm test -- i18n`
Expected: FAIL — cannot find module `@/lib/i18n`.

- [ ] **Step 10: Implement `lib/i18n.ts`**

Create `lib/i18n.ts`:
```ts
import en from "@/messages/en.json";

const dictionary: Record<string, string> = en;

export function t(key: string): string {
  return dictionary[key] ?? key;
}
```

- [ ] **Step 11: Run the test to verify it passes**

Run: `npm test -- i18n`
Expected: PASS (2 tests).

- [ ] **Step 12: Replace the generated home page with the Welcome/splash (Screen 01)**

Replace `app/page.tsx` with:
```tsx
import Link from "next/link";
import { t } from "@/lib/i18n";

export default function Welcome() {
  return (
    <main className="min-h-dvh bg-teal flex flex-col items-center justify-center gap-6 px-8 text-center">
      <div>
        <h1 className="text-ivory text-4xl font-bold">{t("welcome.title")}</h1>
        <p className="text-[#c9b98a] text-lg font-serif mt-1">محرم</p>
      </div>
      <p className="text-[#d8e3df] max-w-xs leading-relaxed">{t("welcome.tagline")}</p>
      <div className="flex flex-col gap-2.5 w-full max-w-xs mt-2">
        <Link href="/signup" className="w-full py-3.5 rounded-[10px] bg-bronze text-ink font-semibold">Create Account</Link>
        <Link href="/login" className="w-full py-3.5 rounded-[10px] border border-ivory/35 text-ivory font-semibold">I already have an account</Link>
      </div>
      <p className="text-[#9fb3ad] text-xs mt-2">CNIC-verified profiles only · Privacy protected by default</p>
    </main>
  );
}
```

- [ ] **Step 13: Typecheck + build + commit**

Run: `npm run build`
Expected: compiles successfully.
```bash
cd "/c/claude code work/mehramm" && printf "\n.env.local\n.vercel\n" >> .gitignore && git add -A && git commit -m "feat: scaffold Next.js app, design tokens, fonts, i18n, welcome screen"
```

---

## Task 2: Env validation + Supabase clients + Next middleware session

**Files:**
- Create: `lib/env.ts`, `lib/supabase/server.ts`, `lib/supabase/browser.ts`, `lib/supabase/admin.ts`, `lib/supabase/middleware.ts`, `middleware.ts`
- Create: `tests/unit/env.test.ts`, `.env.local.example`

**Interfaces:**
- Consumes: nothing.
- Produces:
  - `getEnv(): { url: string; anonKey: string; serviceRoleKey: string; cnicHashSecret: string }` from `lib/env.ts`
  - `createServerClient()` (async) from `lib/supabase/server.ts` — returns a Supabase client bound to the request cookies.
  - `createBrowserClient()` from `lib/supabase/browser.ts`
  - `createAdminClient()` from `lib/supabase/admin.ts` — service-role client, server-only.
  - `updateSession(request)` from `lib/supabase/middleware.ts`

- [ ] **Step 1: Write the failing test for `getEnv`**

Create `tests/unit/env.test.ts`:
```ts
import { describe, it, expect, afterEach } from "vitest";
import { getEnv } from "@/lib/env";

const KEYS = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "CNIC_HASH_SECRET"];

afterEach(() => { for (const k of KEYS) delete process.env[k]; });

describe("getEnv", () => {
  it("throws when a required var is missing", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co";
    expect(() => getEnv()).toThrow(/SUPABASE_SERVICE_ROLE_KEY/);
  });
  it("returns all values when present", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service";
    process.env.CNIC_HASH_SECRET = "pepper";
    expect(getEnv().anonKey).toBe("anon");
  });
});
```

- [ ] **Step 2: Run it to see it fail**

Run: `npm test -- env`
Expected: FAIL — cannot find module `@/lib/env`.

- [ ] **Step 3: Implement `lib/env.ts`**

Create `lib/env.ts`:
```ts
import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  CNIC_HASH_SECRET: z.string().min(1),
});

export function getEnv() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const missing = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(`Invalid or missing environment variables: ${missing}`);
  }
  const e = parsed.data;
  return { url: e.NEXT_PUBLIC_SUPABASE_URL, anonKey: e.NEXT_PUBLIC_SUPABASE_ANON_KEY, serviceRoleKey: e.SUPABASE_SERVICE_ROLE_KEY, cnicHashSecret: e.CNIC_HASH_SECRET };
}
```

- [ ] **Step 4: Run it to verify it passes**

Run: `npm test -- env`
Expected: PASS (2 tests).

- [ ] **Step 5: Implement the Supabase clients**

Create `lib/supabase/server.ts`:
```ts
import { createServerClient as createSSRClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getEnv } from "@/lib/env";

export async function createServerClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = getEnv();
  return createSSRClient(url, anonKey, {
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(toSet) {
        try { toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch { /* called from a Server Component: ignore */ }
      },
    },
  });
}
```
Create `lib/supabase/browser.ts`:
```ts
"use client";
import { createBrowserClient as createSSRBrowserClient } from "@supabase/ssr";

export function createBrowserClient() {
  return createSSRBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}
```
Create `lib/supabase/admin.ts`:
```ts
import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getEnv } from "@/lib/env";

export function createAdminClient() {
  const { url, serviceRoleKey } = getEnv();
  return createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
}
```

- [ ] **Step 6: Implement middleware session refresh**

Create `lib/supabase/middleware.ts`:
```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getEnv } from "@/lib/env";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { url, anonKey } = getEnv();
  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(toSet) {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}
```
Create `middleware.ts` (project root):
```ts
import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"] };
```

- [ ] **Step 7: Create `.env.local.example`**

Create `.env.local.example`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CNIC_HASH_SECRET=
```

- [ ] **Step 8: Commit**

```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: env validation, supabase clients, middleware session"
```

---

## Task 3: Create the hosted Supabase project, link, and core schema migration

**Files:**
- Create: `supabase/migrations/0001_core_schema.sql`
- Create: `tests/integration/setup.ts`, `tests/integration/schema.test.ts`

**Interfaces:**
- Produces (DB): tables `user_roles`, `profiles`, `cnic_documents`, `verification_reviews`; enums `account_type`, `profile_status`, `review_decision`, `app_role`; function `has_role(role app_role)`.

- [ ] **Step 1: (USER) Create a hosted Supabase project and log the CLI in**

The implementer must ask the user to: (a) create a free project at https://supabase.com/dashboard, (b) copy Project URL, `anon` key, and `service_role` key into `.env.local` (plus any random string for `CNIC_HASH_SECRET`), (c) run `npx supabase login` once. Then run:
```bash
cd "/c/claude code work/mehramm" && npx supabase link --project-ref <PROJECT_REF>
```
Expected: "Finished supabase link."

- [ ] **Step 2: Write the core schema migration**

Create `supabase/migrations/0001_core_schema.sql`:
```sql
-- Enums
create type account_type as enum ('self', 'guardian');
create type profile_status as enum ('draft', 'pending_review', 'verified', 'rejected');
create type review_decision as enum ('approved', 'rejected', 'flagged');
create type app_role as enum ('member', 'reviewer', 'admin');

-- Roles
create table user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null default 'member',
  primary key (user_id, role)
);

-- Role check helper (security definer so policies can read user_roles safely)
create or replace function has_role(check_role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from user_roles ur
    where ur.user_id = auth.uid() and ur.role = check_role
  );
$$;

-- Profiles
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  account_type account_type not null default 'self',
  full_name text,
  date_of_birth date,
  gender text check (gender in ('male', 'female')),
  marital_status text check (marital_status in ('never_married', 'divorced', 'widowed', 'khula')),
  city text,
  status profile_status not null default 'draft',
  photo_visibility text not null default 'mutual_only' check (photo_visibility in ('mutual_only', 'never')),
  is_paused boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- CNIC documents (no plaintext CNIC number)
create table cnic_documents (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  front_path text not null,
  back_path text not null,
  cnic_number_hash text not null unique,
  consent_at timestamptz not null,
  uploaded_at timestamptz not null default now()
);

-- Verification audit trail (append-only)
create table verification_reviews (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  reviewer_id uuid not null references auth.users(id),
  decision review_decision not null,
  note text,
  created_at timestamptz not null default now()
);

-- Auto-create a draft profile + default member role on signup
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id);
  insert into public.user_roles (user_id, role) values (new.id, 'member');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
```

- [ ] **Step 3: Push the migration to the linked project**

Run:
```bash
cd "/c/claude code work/mehramm" && npx supabase db push
```
Expected: "Applying migration 0001_core_schema.sql..." then success.

- [ ] **Step 4: Write the integration test setup helper**

Create `tests/integration/setup.ts`:
```ts
import { createClient } from "@supabase/supabase-js";

export function admin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}
export function anon() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
}
// Creates a confirmed user and returns a client authenticated as them.
export async function makeUser(email: string) {
  const a = admin();
  const password = "Password123!";
  const { data, error } = await a.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  const c = anon();
  await c.auth.signInWithPassword({ email, password });
  return { id: data.user!.id, client: c };
}
export async function cleanup(emailLike: string) {
  const a = admin();
  const { data } = await a.auth.admin.listUsers();
  for (const u of data.users) if (u.email?.includes(emailLike)) await a.auth.admin.deleteUser(u.id);
}
```

- [ ] **Step 5: Add an integration test config + script**

Modify `vitest.config.ts` to load `.env.local` for integration runs by adding at the top:
```ts
import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
```
Run: `npm install -D dotenv`
Add to `package.json` scripts: `"test:int": "vitest run tests/integration"`.

- [ ] **Step 6: Write a schema smoke test and run it**

Create `tests/integration/schema.test.ts`:
```ts
import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("schema-"));

describe("core schema", () => {
  it("auto-creates a draft profile and member role on signup", async () => {
    const { id } = await makeUser("schema-a@example.com");
    const a = admin();
    const { data: profile } = await a.from("profiles").select("status").eq("id", id).single();
    expect(profile?.status).toBe("draft");
    const { data: roles } = await a.from("user_roles").select("role").eq("user_id", id);
    expect(roles?.map((r) => r.role)).toContain("member");
  });
});
```
Run: `npm run test:int -- schema`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: core Supabase schema, signup trigger, integration harness"
```

---

## Task 4: RLS policies, masked `public_profiles` view, and CNIC storage bucket

**Files:**
- Create: `supabase/migrations/0002_rls_and_view.sql`, `supabase/migrations/0003_storage.sql`
- Create: `tests/integration/rls.test.ts`

**Interfaces:**
- Consumes: `has_role()`, all tables from Task 3.
- Produces (DB): RLS on all tables; view `public_profiles(id, masked_name, age, city, gender)`; private Storage bucket `cnic-documents` with policies.

- [ ] **Step 1: Write the RLS + view migration**

Create `supabase/migrations/0002_rls_and_view.sql`:
```sql
alter table profiles enable row level security;
alter table cnic_documents enable row level security;
alter table verification_reviews enable row level security;
alter table user_roles enable row level security;

-- profiles: owner full; reviewer read-all; nobody else on base table
create policy profiles_owner_select on profiles for select using (auth.uid() = id);
create policy profiles_owner_update on profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy profiles_reviewer_select on profiles for select using (has_role('reviewer'));

-- cnic_documents: owner insert own; reviewer read; nobody else
create policy cnic_owner_insert on cnic_documents for insert with check (
  exists (select 1 from profiles p where p.id = cnic_documents.profile_id and p.id = auth.uid())
);
create policy cnic_owner_select on cnic_documents for select using (
  exists (select 1 from profiles p where p.id = cnic_documents.profile_id and p.id = auth.uid())
);
create policy cnic_reviewer_select on cnic_documents for select using (has_role('reviewer'));

-- verification_reviews: reviewers only
create policy reviews_reviewer_all on verification_reviews for all using (has_role('reviewer')) with check (has_role('reviewer'));

-- user_roles: read own; admin manages
create policy roles_read_own on user_roles for select using (auth.uid() = user_id);
create policy roles_admin_all on user_roles for all using (has_role('admin')) with check (has_role('admin'));

-- Masked discovery view: only verified, non-paused; exposes masked columns only.
create view public_profiles
with (security_invoker = off)
as
  select
    p.id,
    left(p.full_name, 1) || '. ' || split_part(p.full_name, ' ', array_length(string_to_array(p.full_name, ' '), 1)) as masked_name,
    extract(year from age(p.date_of_birth))::int as age,
    p.city,
    p.gender
  from profiles p
  where p.status = 'verified' and p.is_paused = false;

-- Any authenticated member may read the masked view.
grant select on public_profiles to authenticated;
```
Note: `security_invoker = off` (definer) lets the view bypass the base-table RLS and expose *only* the masked columns to authenticated members.

- [ ] **Step 2: Write the storage migration**

Create `supabase/migrations/0003_storage.sql`:
```sql
insert into storage.buckets (id, name, public) values ('cnic-documents', 'cnic-documents', false)
on conflict (id) do nothing;

-- Owner may upload into a folder named by their user id: <uid>/front.jpg
create policy cnic_upload_own on storage.objects for insert to authenticated
  with check (bucket_id = 'cnic-documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- Owner may read their own files; reviewers may read any cnic file.
create policy cnic_read_own on storage.objects for select to authenticated
  using (bucket_id = 'cnic-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy cnic_read_reviewer on storage.objects for select to authenticated
  using (bucket_id = 'cnic-documents' and has_role('reviewer'));
```

- [ ] **Step 3: Push migrations**

Run: `cd "/c/claude code work/mehramm" && npx supabase db push`
Expected: applies 0002 and 0003 successfully.

- [ ] **Step 4: Write RLS behaviour tests**

Create `tests/integration/rls.test.ts`:
```ts
import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let ownerId: string, ownerClient: any, otherClient: any, reviewerId: string, reviewerClient: any;

beforeAll(async () => {
  const owner = await makeUser("rls-owner@example.com"); ownerId = owner.id; ownerClient = owner.client;
  const other = await makeUser("rls-other@example.com"); otherClient = other.client;
  const rev = await makeUser("rls-reviewer@example.com"); reviewerId = rev.id; reviewerClient = rev.client;
  const a = admin();
  await a.from("user_roles").insert({ user_id: reviewerId, role: "reviewer" });
  // Make owner a verified profile.
  await a.from("profiles").update({ full_name: "Sana Zaidi", date_of_birth: "1996-04-12", gender: "female", marital_status: "never_married", city: "Lahore", status: "verified" }).eq("id", ownerId);
});
afterAll(() => cleanup("rls-"));

describe("RLS", () => {
  it("a non-owner member cannot read another member's base profile row", async () => {
    const { data } = await otherClient.from("profiles").select("full_name").eq("id", ownerId);
    expect(data).toEqual([]);
  });
  it("a reviewer can read any base profile row", async () => {
    const { data } = await reviewerClient.from("profiles").select("full_name").eq("id", ownerId).single();
    expect(data?.full_name).toBe("Sana Zaidi");
  });
  it("the masked view exposes only masked name + age + city to another member", async () => {
    const { data } = await otherClient.from("public_profiles").select("*").eq("id", ownerId).single();
    expect(data?.masked_name).toBe("S. Zaidi");
    expect(data?.age).toBeGreaterThan(18);
    expect(data).not.toHaveProperty("full_name");
    expect(data).not.toHaveProperty("date_of_birth");
  });
  it("an unverified profile never appears in the masked view", async () => {
    const a = admin();
    await a.from("profiles").update({ status: "pending_review" }).eq("id", ownerId);
    const { data } = await otherClient.from("public_profiles").select("id").eq("id", ownerId);
    expect(data).toEqual([]);
    await a.from("profiles").update({ status: "verified" }).eq("id", ownerId); // restore
  });
});
```

- [ ] **Step 5: Run the RLS tests**

Run: `npm run test:int -- rls`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: RLS policies, masked public_profiles view, CNIC storage bucket + tests"
```

---

## Task 5: Pure domain helpers — masking, age, CNIC hash, validation (TDD)

**Files:**
- Create: `lib/masking.ts`, `lib/cnic.ts`, `lib/validation.ts`
- Create: `tests/unit/masking.test.ts`, `tests/unit/cnic.test.ts`, `tests/unit/validation.test.ts`

**Interfaces:**
- Produces:
  - `maskName(fullName: string): string` — "Sana Zaidi" → "S. Zaidi"
  - `ageFromDob(dob: string | Date): number`
  - `hashCnic(cnicNumber: string, secret: string): string` — deterministic salted SHA-256 hex
  - `basicDetailsSchema` (zod) with fields `full_name, date_of_birth, gender, marital_status, city`
  - `normalizeCnic(raw: string): string` — strips dashes/spaces → 13 digits

- [ ] **Step 1: Write failing tests for masking**

Create `tests/unit/masking.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { maskName, ageFromDob } from "@/lib/masking";

describe("maskName", () => {
  it("keeps first initial + surname", () => { expect(maskName("Sana Zaidi")).toBe("S. Zaidi"); });
  it("handles three-part names", () => { expect(maskName("Ahmed Raza Zaidi")).toBe("A. Zaidi"); });
  it("handles a single name", () => { expect(maskName("Ali")).toBe("A. Ali"); });
});
describe("ageFromDob", () => {
  it("computes whole years", () => { expect(ageFromDob("2000-01-01")).toBeGreaterThanOrEqual(25); });
});
```

- [ ] **Step 2: Run to see it fail**

Run: `npm test -- masking`
Expected: FAIL — cannot find module `@/lib/masking`.

- [ ] **Step 3: Implement `lib/masking.ts`**

Create `lib/masking.ts`:
```ts
export function maskName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const initial = parts[0]?.[0]?.toUpperCase() ?? "";
  const surname = parts.length > 1 ? parts[parts.length - 1] : parts[0];
  return `${initial}. ${surname}`;
}

export function ageFromDob(dob: string | Date): number {
  const d = typeof dob === "string" ? new Date(dob) : dob;
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}
```

- [ ] **Step 4: Run to verify pass**

Run: `npm test -- masking`
Expected: PASS.

- [ ] **Step 5: Write failing tests for CNIC hashing/normalizing**

Create `tests/unit/cnic.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { hashCnic, normalizeCnic } from "@/lib/cnic";

describe("normalizeCnic", () => {
  it("strips dashes and spaces to 13 digits", () => { expect(normalizeCnic("35202-1234567-1")).toBe("3520212345671"); });
  it("rejects wrong length", () => { expect(() => normalizeCnic("123")).toThrow(); });
});
describe("hashCnic", () => {
  it("is deterministic for the same input + secret", () => {
    expect(hashCnic("3520212345671", "pepper")).toBe(hashCnic("3520212345671", "pepper"));
  });
  it("differs for different secrets", () => {
    expect(hashCnic("3520212345671", "a")).not.toBe(hashCnic("3520212345671", "b"));
  });
});
```

- [ ] **Step 6: Run to see it fail**

Run: `npm test -- cnic`
Expected: FAIL.

- [ ] **Step 7: Implement `lib/cnic.ts`**

Create `lib/cnic.ts`:
```ts
import { createHmac } from "node:crypto";

export function normalizeCnic(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 13) throw new Error("CNIC must be 13 digits");
  return digits;
}

export function hashCnic(cnicNumber: string, secret: string): string {
  const normalized = normalizeCnic(cnicNumber);
  return createHmac("sha256", secret).update(normalized).digest("hex");
}
```

- [ ] **Step 8: Run to verify pass**

Run: `npm test -- cnic`
Expected: PASS.

- [ ] **Step 9: Write failing tests for validation schema**

Create `tests/unit/validation.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { basicDetailsSchema } from "@/lib/validation";

const valid = { full_name: "Ahmed Raza Zaidi", date_of_birth: "1994-04-12", gender: "male", marital_status: "never_married", city: "Lahore" };

describe("basicDetailsSchema", () => {
  it("accepts a valid payload", () => { expect(basicDetailsSchema.safeParse(valid).success).toBe(true); });
  it("rejects an under-18 date of birth", () => {
    expect(basicDetailsSchema.safeParse({ ...valid, date_of_birth: new Date().toISOString().slice(0, 10) }).success).toBe(false);
  });
  it("rejects an empty name", () => { expect(basicDetailsSchema.safeParse({ ...valid, full_name: "" }).success).toBe(false); });
});
```

- [ ] **Step 10: Run to see it fail**

Run: `npm test -- validation`
Expected: FAIL.

- [ ] **Step 11: Implement `lib/validation.ts`**

Create `lib/validation.ts`:
```ts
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
```

- [ ] **Step 12: Run to verify pass + commit**

Run: `npm test -- validation`
Expected: PASS.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: domain helpers (masking, cnic hash, validation) with unit tests"
```

---

## Task 6: Auth flow — signup, login, and `(app)` route gating

**Files:**
- Create: `app/(auth)/signup/page.tsx`, `app/(auth)/login/page.tsx`, `app/(auth)/actions.ts`
- Create: `app/(app)/layout.tsx`
- Modify: `messages/en.json`

**Interfaces:**
- Consumes: `createServerClient` (Task 2).
- Produces: server actions `signUp(formData)`, `signIn(formData)`, `signOut()`; a gated `(app)` layout that redirects unauthenticated users to `/login` and routes users to the correct step based on `profiles.status`.

- [ ] **Step 1: Add auth strings to `messages/en.json`**

Merge into `messages/en.json`:
```json
{
  "auth.signup.title": "Create your account",
  "auth.login.title": "Welcome back",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.signup.cta": "Create Account",
  "auth.login.cta": "Sign In",
  "auth.error.generic": "Something went wrong. Please check your details and try again."
}
```

- [ ] **Step 2: Implement auth server actions**

Create `app/(auth)/actions.ts`:
```ts
"use server";
import { createServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function signUp(formData: FormData) {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const supabase = await createServerClient();
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) redirect(`/signup?error=1`);
  redirect("/onboarding/account-type");
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const supabase = await createServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(`/login?error=1`);
  redirect("/");
}

export async function signOut() {
  const supabase = await createServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
```
Note: for the skeleton, disable email confirmation in the Supabase dashboard (Auth → Providers → Email → "Confirm email" off) so signup logs the user straight in.

- [ ] **Step 3: Implement signup + login pages**

Create `app/(auth)/signup/page.tsx`:
```tsx
import { signUp } from "../actions";
import { t } from "@/lib/i18n";

export default async function SignUp({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="min-h-dvh bg-ivory flex flex-col justify-center px-6 max-w-md mx-auto">
      <h1 className="text-xl font-semibold mb-6">{t("auth.signup.title")}</h1>
      {error && <p className="text-error text-sm mb-4">{t("auth.error.generic")}</p>}
      <form action={signUp} className="flex flex-col gap-4">
        <label className="text-sm font-medium">{t("auth.email")}
          <input name="email" type="email" required className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white" />
        </label>
        <label className="text-sm font-medium">{t("auth.password")}
          <input name="password" type="password" required minLength={8} className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white" />
        </label>
        <button className="mt-2 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold">{t("auth.signup.cta")}</button>
      </form>
    </main>
  );
}
```
Create `app/(auth)/login/page.tsx` (identical structure, calling `signIn`, using `auth.login.*` keys).

- [ ] **Step 4: Implement the gated `(app)` layout with status routing**

Create `app/(app)/layout.tsx`:
```tsx
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <div className="min-h-dvh bg-ivory max-w-md mx-auto">{children}</div>;
}
```

- [ ] **Step 5: Manually verify the flow builds and runs**

Run: `npm run build`
Expected: compiles. (Full click-through happens in Task 7 once onboarding exists.)

- [ ] **Step 6: Commit**

```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: email signup/login server actions and gated app layout"
```

---

## Task 7: Onboarding — account type + Step 1 basic details

**Files:**
- Create: `app/(app)/onboarding/account-type/page.tsx`, `app/(app)/onboarding/basic/page.tsx`, `app/(app)/actions.ts`
- Create: `tests/integration/profile-actions.test.ts`
- Modify: `messages/en.json`

**Interfaces:**
- Consumes: `basicDetailsSchema` (Task 5), `createServerClient` (Task 2).
- Produces: server actions `setAccountType(type)`, `saveBasicDetails(formData)` — updates the caller's own `profiles` row; on success `saveBasicDetails` redirects to `/onboarding/cnic`.

- [ ] **Step 1: Add onboarding strings to `messages/en.json`**

Merge:
```json
{
  "account.title": "Who is this profile for?",
  "account.self": "For myself",
  "account.self.desc": "You are creating and managing your own profile.",
  "account.guardian": "On behalf of someone",
  "account.guardian.desc": "You're a parent or guardian creating a profile for a family member. This is common and fully supported.",
  "basic.title": "Basic Details",
  "basic.fullName": "Full name",
  "basic.dob": "Date of birth",
  "basic.gender": "Gender",
  "basic.marital": "Marital status",
  "basic.city": "City",
  "basic.continue": "Save & Continue"
}
```

- [ ] **Step 2: Write the failing integration test for `saveBasicDetails`**

Create `tests/integration/profile-actions.test.ts`:
```ts
import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("pa-"));

describe("profile row is owner-updatable to pending via basic+cnic", () => {
  it("owner can update their own profile basic fields", async () => {
    const { id, client } = await makeUser("pa-owner@example.com");
    const { error } = await client.from("profiles").update({
      full_name: "Ahmed Raza Zaidi", date_of_birth: "1994-04-12", gender: "male", marital_status: "never_married", city: "Lahore",
    }).eq("id", id);
    expect(error).toBeNull();
    const a = admin();
    const { data } = await a.from("profiles").select("full_name").eq("id", id).single();
    expect(data?.full_name).toBe("Ahmed Raza Zaidi");
  });
});
```

- [ ] **Step 3: Run to confirm current behaviour (should PASS — RLS already allows owner update)**

Run: `npm run test:int -- profile-actions`
Expected: PASS. (This test guards the RLS contract the server action relies on.)

- [ ] **Step 4: Implement the app server actions**

Create `app/(app)/actions.ts`:
```ts
"use server";
import { createServerClient } from "@/lib/supabase/server";
import { basicDetailsSchema } from "@/lib/validation";
import { redirect } from "next/navigation";

export async function setAccountType(type: "self" | "guardian") {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({ account_type: type }).eq("id", user.id);
  redirect("/onboarding/basic");
}

export async function saveBasicDetails(formData: FormData) {
  const parsed = basicDetailsSchema.safeParse({
    full_name: formData.get("full_name"),
    date_of_birth: formData.get("date_of_birth"),
    gender: formData.get("gender"),
    marital_status: formData.get("marital_status"),
    city: formData.get("city"),
  });
  if (!parsed.success) redirect("/onboarding/basic?error=1");
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({
    full_name: parsed.data.full_name,
    date_of_birth: parsed.data.date_of_birth.toISOString().slice(0, 10),
    gender: parsed.data.gender,
    marital_status: parsed.data.marital_status,
    city: parsed.data.city,
  }).eq("id", user.id);
  redirect("/onboarding/cnic");
}
```

- [ ] **Step 5: Implement the account-type page (Screen 03)**

Create `app/(app)/onboarding/account-type/page.tsx`:
```tsx
import { setAccountType } from "../../actions";
import { t } from "@/lib/i18n";

export default function AccountType() {
  return (
    <main className="p-5 flex flex-col gap-4">
      <h1 className="text-lg font-semibold">{t("account.title")}</h1>
      <form action={async () => { "use server"; await setAccountType("self"); }}>
        <button className="w-full text-left border-2 border-teal bg-teal-tint rounded-xl p-4">
          <div className="font-semibold">{t("account.self")}</div>
          <div className="text-sm text-muted mt-1">{t("account.self.desc")}</div>
        </button>
      </form>
      <form action={async () => { "use server"; await setAccountType("guardian"); }}>
        <button className="w-full text-left border border-black/15 bg-white rounded-xl p-4">
          <div className="font-semibold">{t("account.guardian")}</div>
          <div className="text-sm text-muted mt-1">{t("account.guardian.desc")}</div>
        </button>
      </form>
    </main>
  );
}
```

- [ ] **Step 6: Implement the basic-details page (Screen 04) with a 4-step progress bar**

Create `app/(app)/onboarding/basic/page.tsx`:
```tsx
import { saveBasicDetails } from "../../actions";
import { t } from "@/lib/i18n";

const field = "mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm";

export default async function Basic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="p-5">
      <div className="flex gap-1 mb-3">
        <div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" />
      </div>
      <p className="text-xs text-muted mb-3">Step 1 of 4 — {t("basic.title")}</p>
      {error && <p className="text-error text-sm mb-3">Please complete all fields correctly.</p>}
      <form action={saveBasicDetails} className="flex flex-col gap-3.5">
        <label className="text-sm font-medium">{t("basic.fullName")}<input name="full_name" required className={field} /></label>
        <label className="text-sm font-medium">{t("basic.dob")}<input name="date_of_birth" type="date" required className={field} /></label>
        <label className="text-sm font-medium">{t("basic.gender")}
          <select name="gender" required className={field}><option value="male">Male</option><option value="female">Female</option></select>
        </label>
        <label className="text-sm font-medium">{t("basic.marital")}
          <select name="marital_status" required className={field}>
            <option value="never_married">Never Married</option><option value="divorced">Divorced</option><option value="widowed">Widowed</option><option value="khula">Khula</option>
          </select>
        </label>
        <label className="text-sm font-medium">{t("basic.city")}<input name="city" required className={field} /></label>
        <button className="mt-2 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold">{t("basic.continue")}</button>
      </form>
    </main>
  );
}
```

- [ ] **Step 7: Build + commit**

Run: `npm run build`
Expected: compiles.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: onboarding account-type + basic details step"
```

---

## Task 8: CNIC upload (Step 2) + submit for review

**Files:**
- Create: `app/(app)/onboarding/cnic/page.tsx`, `app/(app)/onboarding/cnic/upload-form.tsx`
- Modify: `app/(app)/actions.ts` (add `submitCnic`)
- Create: `tests/integration/cnic-submit.test.ts`
- Modify: `messages/en.json`

**Interfaces:**
- Consumes: `hashCnic`, `normalizeCnic` (Task 5); `createServerClient`, `createAdminClient` (Task 2); `cnic-documents` bucket (Task 4).
- Produces: server action `submitCnic(formData)` with fields `cnic_number`, `front` (File), `back` (File), `consent` — uploads files to `<uid>/front|back`, inserts a `cnic_documents` row with `cnic_number_hash`, sets `profiles.status = 'pending_review'`, redirects to `/pending`. Duplicate CNIC hash → redirect with `?error=duplicate`.

- [ ] **Step 1: Add CNIC strings to `messages/en.json`**

Merge:
```json
{
  "cnic.title": "Confirm Your Identity",
  "cnic.help": "Upload clear photos of your CNIC. This is used only to verify your identity.",
  "cnic.number": "CNIC number",
  "cnic.front": "CNIC — Front",
  "cnic.back": "CNIC — Back",
  "cnic.consent": "I consent to Mehramm collecting my CNIC to verify my identity. It is never shown to other members and is reviewed manually within 24–48 hours.",
  "cnic.submit": "Save & Continue",
  "cnic.error.duplicate": "This CNIC is already registered. Each CNIC can be used for one account.",
  "cnic.error.generic": "Upload failed. Please retake clear photos and try again."
}
```

- [ ] **Step 2: Write the failing integration test for duplicate-hash rejection**

Create `tests/integration/cnic-submit.test.ts`:
```ts
import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";
import { hashCnic } from "@/lib/cnic";

afterAll(() => cleanup("cs-"));

describe("cnic uniqueness", () => {
  it("rejects a second row with the same cnic_number_hash", async () => {
    const u1 = await makeUser("cs-1@example.com");
    const u2 = await makeUser("cs-2@example.com");
    const a = admin();
    const hash = hashCnic("3520212345671", "test-secret");
    const first = await a.from("cnic_documents").insert({ profile_id: u1.id, front_path: `${u1.id}/front`, back_path: `${u1.id}/back`, cnic_number_hash: hash, consent_at: new Date().toISOString() });
    expect(first.error).toBeNull();
    const second = await a.from("cnic_documents").insert({ profile_id: u2.id, front_path: `${u2.id}/front`, back_path: `${u2.id}/back`, cnic_number_hash: hash, consent_at: new Date().toISOString() });
    expect(second.error?.code).toBe("23505"); // unique_violation
  });
});
```

- [ ] **Step 3: Run to verify it passes (unique constraint from Task 3 enforces this)**

Run: `npm run test:int -- cnic-submit`
Expected: PASS.

- [ ] **Step 4: Add `submitCnic` to `app/(app)/actions.ts`**

Append to `app/(app)/actions.ts`:
```ts
import { hashCnic } from "@/lib/cnic";
import { getEnv } from "@/lib/env";

export async function submitCnic(formData: FormData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const cnicNumber = String(formData.get("cnic_number") ?? "");
  const front = formData.get("front") as File | null;
  const back = formData.get("back") as File | null;
  const consent = formData.get("consent") === "on";
  if (!front || !back || !consent || front.size === 0 || back.size === 0) redirect("/onboarding/cnic?error=generic");

  let hash: string;
  try { hash = hashCnic(cnicNumber, getEnv().cnicHashSecret); }
  catch { redirect("/onboarding/cnic?error=generic"); }

  const frontPath = `${user.id}/front-${Date.now()}`;
  const backPath = `${user.id}/back-${Date.now()}`;
  const up1 = await supabase.storage.from("cnic-documents").upload(frontPath, front, { contentType: front.type });
  const up2 = await supabase.storage.from("cnic-documents").upload(backPath, back, { contentType: back.type });
  if (up1.error || up2.error) redirect("/onboarding/cnic?error=generic");

  const insert = await supabase.from("cnic_documents").insert({
    profile_id: user.id, front_path: frontPath, back_path: backPath, cnic_number_hash: hash!, consent_at: new Date().toISOString(),
  });
  if (insert.error) {
    if (insert.error.code === "23505") redirect("/onboarding/cnic?error=duplicate");
    redirect("/onboarding/cnic?error=generic");
  }
  await supabase.from("profiles").update({ status: "pending_review" }).eq("id", user.id);
  redirect("/pending");
}
```

- [ ] **Step 5: Implement the upload form (client component for file inputs + consent gating)**

Create `app/(app)/onboarding/cnic/upload-form.tsx`:
```tsx
"use client";
import { useState } from "react";
import { submitCnic } from "../../actions";
import { t } from "@/lib/i18n";

const field = "mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm";

export function UploadForm() {
  const [front, setFront] = useState(false);
  const [back, setBack] = useState(false);
  const [consent, setConsent] = useState(false);
  return (
    <form action={submitCnic} className="flex flex-col gap-3">
      <label className="text-sm font-medium">{t("cnic.number")}<input name="cnic_number" inputMode="numeric" placeholder="35202-1234567-1" required className={field} /></label>
      <label className="text-sm font-medium">{t("cnic.front")}
        <input name="front" type="file" accept="image/*" capture="environment" required onChange={(e) => setFront(!!e.target.files?.length)} className={field} />
      </label>
      <label className="text-sm font-medium">{t("cnic.back")}
        <input name="back" type="file" accept="image/*" capture="environment" required onChange={(e) => setBack(!!e.target.files?.length)} className={field} />
      </label>
      <label className="flex gap-2 items-start text-xs text-muted">
        <input name="consent" type="checkbox" onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
        <span>{t("cnic.consent")}</span>
      </label>
      <button disabled={!front || !back || !consent} className="mt-1 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold disabled:opacity-40">{t("cnic.submit")}</button>
    </form>
  );
}
```

- [ ] **Step 6: Implement the CNIC page (Screen 05) with error banners**

Create `app/(app)/onboarding/cnic/page.tsx`:
```tsx
import { UploadForm } from "./upload-form";
import { t } from "@/lib/i18n";

export default async function Cnic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="p-5">
      <div className="flex gap-1 mb-3">
        <div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" />
      </div>
      <p className="text-xs text-muted mb-1">Step 2 of 4 — {t("cnic.title")}</p>
      <p className="text-sm text-muted mb-3">{t("cnic.help")}</p>
      {error === "duplicate" && <p className="text-error text-sm mb-3">{t("cnic.error.duplicate")}</p>}
      {error === "generic" && <p className="text-error text-sm mb-3">{t("cnic.error.generic")}</p>}
      <UploadForm />
    </main>
  );
}
```

- [ ] **Step 7: Build + commit**

Run: `npm run build`
Expected: compiles.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: CNIC upload step, hashing, duplicate rejection, submit for review"
```

---

## Task 9: Verification-pending screen + status routing

**Files:**
- Create: `app/(app)/pending/page.tsx`
- Modify: `app/(app)/layout.tsx` (route by status), `messages/en.json`

**Interfaces:**
- Consumes: `createServerClient`, `profiles.status`.
- Produces: `/pending` screen (Screen 08) showing checklist + rejected state; `(app)/layout` now sends `pending_review` users to `/pending` and unverified users away from `/search`.

- [ ] **Step 1: Add pending strings to `messages/en.json`**

Merge:
```json
{
  "pending.title": "Your profile is under review",
  "pending.body": "Our team is verifying your CNIC and profile details. This typically takes 24–48 hours. You'll be notified as soon as it's approved.",
  "pending.basic": "Basic info submitted",
  "pending.cnic": "CNIC uploaded",
  "pending.review": "Under manual review",
  "pending.rejected": "We couldn't verify your CNIC. Please re-upload clear photos.",
  "pending.reupload": "Re-upload CNIC"
}
```

- [ ] **Step 2: Implement the pending page (Screen 08)**

Create `app/(app)/pending/page.tsx`:
```tsx
import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function Pending() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user!.id).single();
  const rejected = profile?.status === "rejected";
  return (
    <main className="min-h-dvh bg-teal text-ivory flex flex-col items-center text-center px-6 py-10 gap-4">
      <h1 className="text-ivory text-lg font-semibold mt-4">{t("pending.title")}</h1>
      <p className="text-[#cfe0da] text-sm max-w-xs">{t("pending.body")}</p>
      {rejected ? (
        <div className="w-full mt-4">
          <p className="bg-error/20 text-ivory rounded-lg p-3 text-sm">{t("pending.rejected")}</p>
          <Link href="/onboarding/cnic" className="mt-4 inline-block w-full py-3 rounded-[10px] border border-ivory/30 text-ivory font-semibold">{t("pending.reupload")}</Link>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-2 mt-4">
          <div className="flex gap-2 items-center bg-white/5 rounded-lg px-3 py-2.5"><span className="text-[#7fb3a4]">✓</span><span className="text-sm">{t("pending.basic")}</span></div>
          <div className="flex gap-2 items-center bg-white/5 rounded-lg px-3 py-2.5"><span className="text-[#7fb3a4]">✓</span><span className="text-sm">{t("pending.cnic")}</span></div>
          <div className="flex gap-2 items-center bg-bronze/15 rounded-lg px-3 py-2.5 text-[#d9c391]"><span>◔</span><span className="text-sm">{t("pending.review")}</span></div>
        </div>
      )}
    </main>
  );
}
```

- [ ] **Step 3: Add status routing to `(app)/layout.tsx`**

Replace the body of `app/(app)/layout.tsx` after the `user` check with:
```tsx
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user.id).single();
  const { headers } = await import("next/headers");
  const path = (await headers()).get("x-pathname") ?? "";
  // Guard: unverified users may not reach search; pending/rejected land on /pending.
  if (profile && profile.status !== "verified" && path.startsWith("/search")) redirect("/pending");
  return <div className="min-h-dvh bg-ivory max-w-md mx-auto">{children}</div>;
```
And add a header passthrough in root `middleware.ts` `updateSession` response is fine; simpler: set the pathname header in `middleware.ts`:
```ts
export async function middleware(request: NextRequest) {
  const res = await updateSession(request);
  res.headers.set("x-pathname", request.nextUrl.pathname);
  return res;
}
```

- [ ] **Step 4: Build + commit**

Run: `npm run build`
Expected: compiles.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: verification-pending screen and status-based routing"
```

---

## Task 10: Admin verification queue (approve / reject / flag)

**Files:**
- Create: `app/(admin)/layout.tsx`, `app/(admin)/admin/verification/page.tsx`, `app/(admin)/admin/verification/review-panel.tsx`, `app/(admin)/admin/actions.ts`
- Create: `tests/integration/review-actions.test.ts`
- Modify: `messages/en.json`

**Interfaces:**
- Consumes: `createServerClient`, `createAdminClient`; `has_role('reviewer')`; `cnic_documents`, `verification_reviews`.
- Produces: server actions `decideVerification(profileId, decision, note)` where `decision ∈ 'approved'|'rejected'|'flagged'` → inserts a `verification_reviews` row and sets `profiles.status` (`approved→verified`, `rejected→rejected`, `flagged→pending_review`). Admin layout gates on `reviewer` role and applies the slate desktop shell. Reviewer sees a signed URL for each CNIC image.

- [ ] **Step 1: Add admin strings to `messages/en.json`**

Merge:
```json
{
  "admin.queue.title": "Verification Queue",
  "admin.pending": "Pending",
  "admin.approve": "Approve",
  "admin.reject": "Reject",
  "admin.flag": "Flag for Review",
  "admin.note": "Reviewer note",
  "admin.submittedName": "Full name (submitted)",
  "admin.empty": "No submissions waiting for review"
}
```

- [ ] **Step 2: Write the failing integration test for the decision contract**

Create `tests/integration/review-actions.test.ts`:
```ts
import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let reviewerClient: any, applicantId: string;

beforeAll(async () => {
  const rev = await makeUser("ra-reviewer@example.com");
  reviewerClient = rev.client;
  await admin().from("user_roles").insert({ user_id: rev.id, role: "reviewer" });
  const applicant = await makeUser("ra-applicant@example.com");
  applicantId = applicant.id;
  await admin().from("profiles").update({ full_name: "Test Applicant", status: "pending_review" }).eq("id", applicantId);
});
afterAll(() => cleanup("ra-"));

describe("reviewer decision", () => {
  it("a reviewer can insert a verification_reviews row", async () => {
    const { error } = await reviewerClient.from("verification_reviews").insert({ profile_id: applicantId, reviewer_id: (await reviewerClient.auth.getUser()).data.user.id, decision: "approved", note: "looks good" });
    expect(error).toBeNull();
  });
  it("a reviewer can set the applicant profile to verified", async () => {
    const { error } = await reviewerClient.from("profiles").update({ status: "verified" }).eq("id", applicantId);
    expect(error).toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", applicantId).single();
    expect(data?.status).toBe("verified");
  });
});
```
Note: this requires a reviewer UPDATE policy on `profiles`. Add it if missing (Step 3).

- [ ] **Step 3: Add a reviewer-update migration and push**

Create `supabase/migrations/0004_reviewer_update.sql`:
```sql
create policy profiles_reviewer_update on profiles for update using (has_role('reviewer')) with check (has_role('reviewer'));
```
Run: `cd "/c/claude code work/mehramm" && npx supabase db push`
Expected: applies 0004.

- [ ] **Step 4: Run the review-actions test**

Run: `npm run test:int -- review-actions`
Expected: PASS (2 tests).

- [ ] **Step 5: Implement the admin gating layout**

Create `app/(admin)/layout.tsx`:
```tsx
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  if (!roles?.some((r) => r.role === "reviewer" || r.role === "admin")) redirect("/");
  return (
    <div className="min-h-dvh flex bg-white text-ink">
      <aside className="w-48 bg-slate text-white p-5 flex-none">
        <div className="font-serif font-bold">Mehramm</div>
        <div className="text-[10px] uppercase tracking-wide text-white/50 mb-4">Admin Console</div>
        <div className="bg-white/10 rounded px-2.5 py-2 text-sm">Verification Queue</div>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
```

- [ ] **Step 6: Implement the decision server action**

Create `app/(admin)/admin/actions.ts`:
```ts
"use server";
import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const NEXT_STATUS = { approved: "verified", rejected: "rejected", flagged: "pending_review" } as const;

export async function decideVerification(profileId: string, decision: "approved" | "rejected" | "flagged", note: string) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("unauthorized");
  await supabase.from("verification_reviews").insert({ profile_id: profileId, reviewer_id: user.id, decision, note: note || null });
  await supabase.from("profiles").update({ status: NEXT_STATUS[decision] }).eq("id", profileId);
  revalidatePath("/admin/verification");
}
```

- [ ] **Step 7: Implement the review panel (client) + queue page (Screen 19)**

Create `app/(admin)/admin/verification/review-panel.tsx`:
```tsx
"use client";
import { useState } from "react";
import { decideVerification } from "../actions";
import { t } from "@/lib/i18n";

type Applicant = { id: string; full_name: string | null; date_of_birth: string | null; gender: string | null; city: string | null; frontUrl: string; backUrl: string };

export function ReviewPanel({ applicant }: { applicant: Applicant }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function decide(d: "approved" | "rejected" | "flagged") {
    setBusy(true); await decideVerification(applicant.id, d, note); setBusy(false); setNote("");
  }
  return (
    <div className="p-6 flex flex-col gap-4">
      <h2 className="font-serif text-lg">{applicant.full_name}</h2>
      <div className="grid grid-cols-2 gap-3">
        <img src={applicant.frontUrl} alt="CNIC front" className="h-40 object-cover rounded border" />
        <img src={applicant.backUrl} alt="CNIC back" className="h-40 object-cover rounded border" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-sm bg-[#faf9f5] border rounded p-3">
        <div><div className="text-[10px] uppercase text-muted">{t("admin.submittedName")}</div>{applicant.full_name}</div>
        <div><div className="text-[10px] uppercase text-muted">DOB</div>{applicant.date_of_birth}</div>
        <div><div className="text-[10px] uppercase text-muted">City</div>{applicant.city}</div>
      </div>
      <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional note for audit trail…" className="border rounded p-2 text-sm" />
      <div className="flex gap-2">
        <button disabled={busy} onClick={() => decide("approved")} className="flex-1 py-2.5 rounded bg-teal text-white font-semibold">{t("admin.approve")}</button>
        <button disabled={busy} onClick={() => decide("rejected")} className="flex-1 py-2.5 rounded border border-error/40 text-error font-semibold">{t("admin.reject")}</button>
        <button disabled={busy} onClick={() => decide("flagged")} className="flex-1 py-2.5 rounded border border-amber/40 text-amber font-semibold">{t("admin.flag")}</button>
      </div>
    </div>
  );
}
```
Create `app/(admin)/admin/verification/page.tsx`:
```tsx
import { createServerClient } from "@/lib/supabase/server";
import { ReviewPanel } from "./review-panel";
import { t } from "@/lib/i18n";

export default async function VerificationQueue() {
  const supabase = await createServerClient();
  const { data: pending } = await supabase.from("profiles").select("id, full_name, date_of_birth, gender, city").eq("status", "pending_review").order("updated_at");
  if (!pending || pending.length === 0) return <div className="p-8 text-muted">{t("admin.empty")}</div>;

  const first = pending[0];
  const { data: doc } = await supabase.from("cnic_documents").select("front_path, back_path").eq("profile_id", first.id).order("uploaded_at", { ascending: false }).limit(1).single();
  const frontUrl = doc ? (await supabase.storage.from("cnic-documents").createSignedUrl(doc.front_path, 300)).data?.signedUrl ?? "" : "";
  const backUrl = doc ? (await supabase.storage.from("cnic-documents").createSignedUrl(doc.back_path, 300)).data?.signedUrl ?? "" : "";

  return (
    <div className="flex">
      <div className="w-72 border-r min-h-dvh">
        <div className="p-4 font-semibold border-b">{t("admin.queue.title")}</div>
        {pending.map((p) => (
          <div key={p.id} className={`p-3 border-b text-sm ${p.id === first.id ? "bg-[#f2ede0]" : ""}`}>
            <div className="font-semibold">{p.full_name}</div>
            <div className="text-xs text-muted">{p.city}</div>
          </div>
        ))}
      </div>
      <div className="flex-1">
        <ReviewPanel applicant={{ ...first, frontUrl, backUrl }} />
      </div>
    </div>
  );
}
```

- [ ] **Step 8: Build + commit**

Run: `npm run build`
Expected: compiles.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: admin verification queue with approve/reject/flag + audit"
```

---

## Task 11: Masked search + masked profile detail (view-only)

**Files:**
- Create: `app/(app)/search/page.tsx`, `app/(app)/profile/[id]/page.tsx`
- Modify: `messages/en.json`

**Interfaces:**
- Consumes: `public_profiles` view (Task 4); `maskName`/age are already applied by the view.
- Produces: `/search` (Screen 10) filtered by gender + city; `/profile/[id]` (Screen 11) masked, view-only. Contact/shortlist actions are intentionally absent this slice.

- [ ] **Step 1: Add search strings to `messages/en.json`**

Merge:
```json
{
  "search.title": "Search",
  "search.lookingFor": "Looking for",
  "search.men": "Men",
  "search.women": "Women",
  "search.city": "City",
  "search.apply": "Apply Filters",
  "search.empty": "No profiles match these filters — try widening your search.",
  "search.matchCount": "profiles match",
  "profile.protected": "Photo protected until mutual acceptance",
  "profile.privacyNote": "Full name, photo, and contact details are shared only after both sides accept a contact request."
}
```

- [ ] **Step 2: Implement the search page (Screen 10)**

Create `app/(app)/search/page.tsx`:
```tsx
import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function Search({ searchParams }: { searchParams: Promise<{ gender?: string; city?: string }> }) {
  const { gender = "female", city = "" } = await searchParams;
  const supabase = await createServerClient();
  let query = supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("gender", gender);
  if (city) query = query.ilike("city", `%${city}%`);
  const { data: results } = await query;

  return (
    <main className="p-5">
      <div className="flex items-baseline justify-between mb-3">
        <h1 className="text-lg font-semibold">{t("search.title")}</h1>
        <span className="text-xs text-muted">{results?.length ?? 0} {t("search.matchCount")}</span>
      </div>
      <form className="flex flex-col gap-3 mb-4">
        <div>
          <div className="text-sm font-medium mb-1">{t("search.lookingFor")}</div>
          <div className="flex border rounded-lg overflow-hidden">
            <label className={`flex-1 text-center py-2 text-sm ${gender === "male" ? "bg-teal text-ivory" : ""}`}><input type="radio" name="gender" value="male" defaultChecked={gender === "male"} className="hidden" />{t("search.men")}</label>
            <label className={`flex-1 text-center py-2 text-sm ${gender === "female" ? "bg-teal text-ivory" : ""}`}><input type="radio" name="gender" value="female" defaultChecked={gender === "female"} className="hidden" />{t("search.women")}</label>
          </div>
        </div>
        <label className="text-sm font-medium">{t("search.city")}<input name="city" defaultValue={city} className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm" /></label>
        <button className="py-2.5 rounded-[10px] bg-teal text-ivory font-semibold text-sm">{t("search.apply")}</button>
      </form>
      {(!results || results.length === 0) ? (
        <p className="text-muted text-sm">{t("search.empty")}</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {results.map((p) => (
            <Link key={p.id} href={`/profile/${p.id}`} className="border rounded-xl p-3 flex gap-3 bg-white">
              <div className="w-12 h-12 rounded-full flex-none bg-gradient-to-br from-teal to-[#1a5750]" />
              <div>
                <div className="font-semibold text-sm">{p.masked_name}, {p.age}</div>
                <div className="text-xs text-muted">{p.city}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
```

- [ ] **Step 3: Implement the masked profile detail (Screen 11, view-only)**

Create `app/(app)/profile/[id]/page.tsx`:
```tsx
import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function ProfileDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerClient();
  const { data: p } = await supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("id", id).single();
  if (!p) notFound();
  return (
    <main className="p-5 flex flex-col items-center text-center gap-3">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal to-[#1a5750] mt-2" />
      <div className="text-xs text-muted">{t("profile.protected")}</div>
      <div className="flex items-center gap-2">
        <span className="font-serif text-lg font-semibold">{p.masked_name}</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f3e7d3] border border-bronze/40 text-[10px] text-[#7a5a24] font-semibold">◈ Verified</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-[#f2ede0] text-xs">{p.age} yrs</span>
        <span className="px-2.5 py-1 rounded-full bg-[#f2ede0] text-xs">{p.city}</span>
      </div>
      <p className="text-xs text-[#2c4a44] bg-[#eef3f0] border border-teal/15 rounded-lg p-2.5 text-left">{t("profile.privacyNote")}</p>
    </main>
  );
}
```

- [ ] **Step 4: Full manual end-to-end verification (the definition of done)**

Run `npm run dev`, then in the browser:
1. Sign up a member, complete account-type → basic → CNIC upload (any 13-digit number + two images). Land on `/pending`.
2. In the Supabase dashboard, promote a second account: `insert into user_roles (user_id, role) values ('<reviewer-uid>', 'reviewer');` Visit `/admin/verification`, confirm the CNIC images render and Approve the applicant.
3. As the reviewer (or any member), visit `/search` filtered to the applicant's gender/city and confirm the applicant appears as a masked card (e.g. "A. Zaidi, 30"); open the detail and confirm no full name/photo is shown.
Expected: the applicant is discoverable only after approval, and only in masked form.

- [ ] **Step 5: Run the full test suite + commit**

Run: `npm test && npm run test:int`
Expected: all unit + integration tests PASS.
```bash
cd "/c/claude code work/mehramm" && git add -A && git commit -m "feat: masked search and view-only masked profile detail"
```

---

## Self-review notes (addressed)

- **Spec §3 in-scope items** each map to a task: auth (T6), account-type + basic (T7), CNIC secure upload + hash + duplicate (T8), pending + rejected (T9), admin queue with audit (T10), masked search + masked detail (T11), design tokens + i18n (T1), RLS + masked view + storage (T4), domain helpers (T5).
- **Spec §7 trust rules** are each asserted by an integration test in T4 (non-owner denied, reviewer allowed, masked-only columns, unverified excluded) and T8 (duplicate CNIC).
- **Deferred items** (phone OTP, guardian logic, steps 3–4, contact request/reveal, shortlist, notifications, settings, reported profiles, Urdu/RTL, OCR) are intentionally not present — no task implements them.
- **Type consistency:** `decideVerification(profileId, decision, note)`, `submitCnic(formData)`, `saveBasicDetails(formData)`, `maskName`, `ageFromDob`, `hashCnic`, `normalizeCnic`, `basicDetailsSchema` are referenced consistently across tasks.
```
