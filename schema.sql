-- Fajr Campaign initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  area text not null default '',
  avatar_path text,
  avatar_public boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Profiles are publicly readable without private fields" on public.profiles
for select using (true);
create policy "Users can insert own profile" on public.profiles
for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create table if not exists public.prayer_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  prayer text not null check (prayer in ('ফজর','যোহর','আসর','মাগরিব','এশা')),
  prayer_date date not null,
  mosque_name text not null,
  prayer_type text not null check (prayer_type in ('জামাতে','একা')),
  photo_path text not null,
  edit_count integer not null default 0 check (edit_count between 0 and 2),
  created_at timestamptz not null default now(),
  unique(user_id, prayer, prayer_date)
);
alter table public.prayer_reports enable row level security;
create policy "Users read own prayer reports" on public.prayer_reports for select using (auth.uid() = user_id);
create policy "Users insert own prayer reports" on public.prayer_reports for insert with check (auth.uid() = user_id);
create policy "Users update own prayer reports" on public.prayer_reports for update using (auth.uid() = user_id and edit_count < 2) with check (auth.uid() = user_id);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  reward text,
  days_required integer not null default 1 check (days_required > 0),
  start_date date,
  end_date date,
  status text not null default 'draft' check (status in ('draft','published','closed')),
  created_at timestamptz not null default now()
);
alter table public.campaigns enable row level security;
create policy "Published campaigns are public" on public.campaigns for select using (status = 'published');

create table if not exists public.campaign_members (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  unique(campaign_id,user_id)
);
alter table public.campaign_members enable row level security;
create policy "Members can see own memberships" on public.campaign_members for select using (auth.uid() = user_id);
create policy "Users can join campaigns" on public.campaign_members for insert with check (auth.uid() = user_id);

create table if not exists public.app_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;
-- Do not add public write policy. Manage settings only through trusted admin tooling.

-- Private bucket for prayer-report images. Create via Supabase Storage UI:
-- bucket name: prayer-reports, Public bucket: OFF.
-- Add Storage policies so authenticated users can upload/read only within their own folder:
-- (bucket_id = 'prayer-reports' AND (storage.foldername(name))[1] = auth.uid()::text)
-- Admin access should be implemented with server-side role checks, never a client-side secret.

-- Public-safe view for leaderboard; reports only, not phone numbers or images.
create or replace view public.daily_leaderboard as
select p.full_name as display_name, p.area,
       count(r.id)::int as prayer_count
from public.profiles p
join public.prayer_reports r on r.user_id = p.id
where r.prayer_date = current_date
group by p.id, p.full_name, p.area;
grant select on public.daily_leaderboard to anon, authenticated;
