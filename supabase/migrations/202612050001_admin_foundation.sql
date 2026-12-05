-- Fajr Campaign admin foundation and privacy hardening.
-- Run once in Supabase SQL Editor after reviewing this migration.
begin;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Profiles contain private storage paths; do not expose every row publicly.
drop policy if exists "Profiles are publicly readable without private fields" on public.profiles;
drop policy if exists "Profiles readable by owner or admin" on public.profiles;
create policy "Profiles readable by owner or admin"
on public.profiles for select
to authenticated
using (auth.uid() = id or public.is_admin());

-- Admins can manage campaign content; normal users can only read published campaigns.
drop policy if exists "Admins manage campaigns" on public.campaigns;
create policy "Admins manage campaigns"
on public.campaigns for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Admins may review reports; ordinary users retain access only to their own reports.
drop policy if exists "Admins read prayer reports" on public.prayer_reports;
create policy "Admins read prayer reports"
on public.prayer_reports for select
to authenticated
using (public.is_admin());

-- Admin-only review of profiles and private report photos.
drop policy if exists "Admins read prayer report photos" on storage.objects;
create policy "Admins read prayer report photos"
on storage.objects for select
to authenticated
using (bucket_id = 'prayer-reports' and public.is_admin());

-- Only admins can change settings.
drop policy if exists "Admins manage app settings" on public.app_settings;
create policy "Admins manage app settings"
on public.app_settings for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

commit();

-- IMPORTANT: promote an administrator by setting app_metadata.role = "admin"
-- for the chosen Auth user in Supabase Dashboard. Never use user_metadata for roles.
-- Do not put a service-role key in browser code or GitHub.
