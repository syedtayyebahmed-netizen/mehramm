-- Narrow the profile privileged-column guard (0004) to STATUS only.
-- account_type ('self' vs 'guardian') is a legitimate member-set field during
-- onboarding (the setAccountType server action + the guardian path the product
-- explicitly supports), not a trust/verification column. Guarding it broke the
-- guardian onboarding path (the UPDATE raised, was swallowed, and account_type
-- silently stayed 'self'). Only status remains locked to reviewer/admin/service_role.
create or replace function guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status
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
