-- Refine the status guard so members can SUBMIT for review. A non-privileged
-- member may move their own profile into 'draft' or 'pending_review' (the
-- submitCnic flow: draft -> pending_review), but may NEVER set 'verified' or
-- 'rejected' — those are reviewer-only outcomes. Reviewers, admins, and the
-- service_role may still set any status. This keeps the self-verification trust
-- boundary intact while unblocking the legitimate member submit transition.
create or replace function guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status
     and new.status not in ('draft', 'pending_review')
     and not (
       has_role('reviewer')
       or has_role('admin')
       or coalesce(auth.jwt() ->> 'role', '') = 'service_role'
     ) then
    raise exception 'not authorized to set this verification status';
  end if;
  return new;
end;
$$;
