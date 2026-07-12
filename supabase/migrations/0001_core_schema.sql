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
