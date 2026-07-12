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
