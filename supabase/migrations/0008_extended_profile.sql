alter table profiles
  add column father_name text,
  add column sect text,
  add column sub_lineage text,
  add column education text,
  add column profession text,
  add column family_intro text,
  add column pref_looking_for text,
  add column pref_age_min int,
  add column pref_age_max int,
  add column pref_cities text[],
  add column pref_sect text,
  add column pref_sub_lineage text,
  add column pref_min_education text,
  add column pref_marital_status text;

-- Recreate the masked discovery view to also expose non-identifying matching
-- criteria (sect/education/profession/sub_lineage/family_intro). father_name and
-- all pref_* columns are intentionally NEVER selected here.
create or replace view public_profiles
with (security_invoker = off)
as
  select
    p.id,
    left(p.full_name, 1) || '. ' || split_part(p.full_name, ' ', array_length(string_to_array(p.full_name, ' '), 1)) as masked_name,
    extract(year from age(p.date_of_birth))::int as age,
    p.city,
    p.gender,
    p.sect,
    p.education,
    p.profession,
    p.sub_lineage,
    p.family_intro
  from profiles p
  where p.status = 'verified' and p.is_paused = false;

grant select on public_profiles to authenticated;
