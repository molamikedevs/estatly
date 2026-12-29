-- =====================================================================
-- 04 Access rules                             Run on: 2026-12-29 (done)
--
-- What this fixes and why:
-- 1. Sign-up is open (the app needs it to add team members), so anyone
--    can create an account. It starts inactive, but "using (true)" still
--    let it read every listing and the agency settings.
-- 2. A deactivated agent kept access to their own clients, viewings and
--    listings, because the rules only checked the owner, not the status.
-- 3. Agents could publish their own listing without approval. The button
--    was hidden, but the database allowed it.
-- 4. The photo buckets accepted any file of any size.
-- 5. Two column defaults were wrong: new profiles defaulted to admin,
--    and the listing status default had extra quotes inside it.
--
-- The key idea: get_user_role() returns null for inactive accounts, so
-- every rule below asks for a role first.
--
-- Safe to re-run.
-- =====================================================================

-- 1. Only active team members can read listings and agency settings
alter policy "Authenticated can view all properties" on public.properties
  using ((select public.get_user_role()) is not null);

alter policy "Authenticated can view agency" on public.agencies
  using ((select public.get_user_role()) is not null);

-- 2. Agents need to be active AND own the row
alter policy "Agents can manage clients" on public.clients
  using ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and assigned_agent_id = (select auth.uid())))
  with check ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and assigned_agent_id = (select auth.uid())));

alter policy "Agents can manage own viewings" on public.viewings
  using ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and agent_id = (select auth.uid())))
  with check ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and agent_id = (select auth.uid())));

alter policy "Agents can update own properties" on public.properties
  using ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and agent_id = (select auth.uid())))
  with check ((select public.get_user_role()) in ('admin', 'manager')
         or ((select public.get_user_role()) = 'agent'
             and agent_id = (select auth.uid())));

-- Reading your own profile stays open: sign-in reads is_active from it
-- to show "Your account is not active".
alter policy "Own profile or admin can update" on public.user_profiles
  using ((select public.get_user_role()) = 'admin'
         or ((select public.get_user_role()) is not null
             and user_id = (select auth.uid())))
  with check ((select public.get_user_role()) = 'admin'
         or ((select public.get_user_role()) is not null
             and user_id = (select auth.uid())));

create or replace function public.increment_property_views(property_id bigint)
returns integer
language sql
security definer
set search_path = public
as $$
  update properties
  set views_count = coalesce(views_count, 0) + 1
  where id = property_id
    and get_user_role() is not null
  returning views_count;
$$;

-- 3. The approval step. RLS checks WHICH rows you can change. It cannot
--    compare the old and new status, so this rule needs a trigger.
create or replace function public.protect_listing_status()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  -- Managers and admins can set any status
  if current_user <> 'authenticated' or get_user_role() <> 'agent' then
    return new;
  end if;

  if tg_op = 'INSERT' and new.status is distinct from 'pending-approval' then
    raise exception 'New listings need approval first' using errcode = '42501';
  end if;

  -- Agents move live listings only: published, under offer, sold, rented
  if tg_op = 'UPDATE'
     and new.status is distinct from old.status
     and old.status not in ('published', 'under-offer') then
    raise exception 'Only a manager can approve or re-list' using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists protect_listing_status on public.properties;
create trigger protect_listing_status
  before insert or update on public.properties
  for each row execute function public.protect_listing_status();

revoke execute on function public.protect_listing_status() from public, anon, authenticated;

-- 4. Photos: images only, 5 MB each. The app shrinks photos before upload.
update storage.buckets
set file_size_limit = 5 * 1024 * 1024,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id in ('avatars', 'property-images');

-- Agents delete only photos they uploaded
alter policy "Authenticated can delete property images" on storage.objects
  using (bucket_id = 'property-images'
         and ((select public.get_user_role()) in ('admin', 'manager')
              or ((select public.get_user_role()) = 'agent'
                  and owner_id = (select auth.uid())::text)));

-- 5. Safe defaults
alter table public.user_profiles alter column role set default 'agent';
alter table public.user_profiles alter column is_active set default false;
alter table public.properties alter column status set default 'pending-approval';
