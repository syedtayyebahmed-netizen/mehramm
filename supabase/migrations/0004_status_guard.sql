-- Trust-boundary hardening: RLS cannot restrict which COLUMNS an allowed UPDATE
-- may touch, so profiles_owner_update (0002) would otherwise let a member set
-- their own status='verified', bypassing reviewer approval. This BEFORE UPDATE
-- trigger locks the privileged columns (status, account_type): only a reviewer/
-- admin (Task 10 approval flow, acting through their authenticated session) or
-- the service_role (server-side admin tooling and integration tests) may change
-- them. Members can still edit their own non-privileged fields (name, dob, city).
create or replace function guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (new.status is distinct from old.status
      or new.account_type is distinct from old.account_type)
     and not (
       has_role('reviewer')
       or has_role('admin')
       or coalesce(auth.jwt() ->> 'role', '') = 'service_role'
     ) then
    raise exception 'not authorized to change verification status';
  end if;
  return new;
end;
$$;

create trigger profiles_guard_privileged
  before update on profiles
  for each row execute function guard_profile_privileged_columns();
