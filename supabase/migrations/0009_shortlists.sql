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
