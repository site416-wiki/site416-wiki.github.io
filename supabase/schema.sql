-- ============================================================================
-- Site-416 Wiki · Supabase Postgres Schema, RLS & Media Storage Policies
-- Run in Supabase SQL Editor after creating your project and enabling Discord Auth.
-- ============================================================================

-- 1. Helper: Extract verified Discord User ID from Supabase Auth JWT
create or replace function public.current_discord_id()
returns text
language sql
stable
as $$
  select coalesce(
    auth.jwt() -> 'user_metadata' ->> 'provider_id',
    auth.jwt() -> 'user_metadata' ->> 'sub'
  );
$$;

-- Permanent hardcoded Owner Discord ID (Access assignment only)
create or replace function public.is_wiki_owner()
returns boolean
language sql
stable
as $$
  select public.current_discord_id() = '822804221425614903';
$$;

-- 2. Permissions Table (Discord User ID -> Role & Allowed Routes)
create table if not exists public.cms_permissions (
  discord_id text primary key,
  role text not null check (role in ('fm', 'editor')),
  allowed_routes text[] not null default '{}',
  display_label text not null default '',
  updated_by text,
  updated_at timestamptz not null default now()
);

-- 3. Helper: Check if current Discord user is FM
create or replace function public.is_fm_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.cms_permissions p
    where p.discord_id = public.current_discord_id()
      and p.role = 'fm'
  );
$$;

-- 4. Helper: Check if current Discord user can edit a given route (Parent route grants all child subpages, e.g. /ec -> /ec/fad)
create or replace function public.can_edit_route(target_route text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.cms_permissions p
    where p.discord_id = public.current_discord_id()
      and (
        p.role = 'fm'
        or '*' = any(p.allowed_routes)
        or exists (
          select 1
          from unnest(p.allowed_routes) as r
          where target_route = r
             or (r <> '/' and target_route like r || '/%')
        )
      )
  );
$$;

-- 5. Live Page Content & Overrides Table
create table if not exists public.cms_pages (
  route text primary key,
  parent_route text,
  title text not null default '',
  category text not null default 'custom' check (category in ('department', 'subfaction', 'gang', 'custom')),
  is_custom_page boolean not null default false,
  logo_url text not null default '',
  hero_image_url text not null default '',
  og_image_url text not null default '',
  hero_subtitle text not null default '',
  theme_preset text not null default 'auto',
  text_overrides jsonb not null default '{}'::jsonb,
  image_overrides jsonb not null default '{}'::jsonb,
  hidden_sections text[] not null default '{}',
  section_order text[] not null default '{}',
  section_styles jsonb not null default '{}'::jsonb,
  hidden_items text[] not null default '{}',
  cloned_items jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  canvas_elements jsonb not null default '[]'::jsonb,
  updated_by_discord_id text,
  updated_by_name text,
  updated_at timestamptz not null default now()
);

-- 6. Immutable Version History / Rollback Snapshots Table
create table if not exists public.cms_revisions (
  id uuid primary key default gen_random_uuid(),
  route text not null,
  version_num integer not null,
  snapshot jsonb not null,
  change_summary text not null default 'Page update',
  editor_discord_id text not null,
  editor_name text not null default '',
  editor_avatar text not null default '',
  created_at timestamptz not null default now()
);

-- 7. Owner Universal Site Backups (Full pages + permissions snapshot)
create table if not exists public.cms_universal_backups (
  id uuid primary key default gen_random_uuid(),
  label text not null default 'Universal Backup',
  pages jsonb not null default '[]'::jsonb,
  permissions jsonb not null default '[]'::jsonb,
  created_by_discord_id text not null,
  created_by_name text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_cms_revisions_route_created
  on public.cms_revisions (route, created_at desc);

-- Automatically prune revisions past the latest 10 versions per route
create or replace function public.prune_old_cms_revisions()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.cms_revisions
  where id in (
    select id
    from public.cms_revisions
    where route = new.route
    order by version_num desc, created_at desc
    offset 10
  );
  return null;
end;
$$;

drop trigger if exists trg_prune_old_cms_revisions on public.cms_revisions;
create trigger trg_prune_old_cms_revisions
  after insert on public.cms_revisions
  for each row
  execute function public.prune_old_cms_revisions();

-- ============================================================================
-- Row-Level Security (RLS)
-- ============================================================================

alter table public.cms_permissions enable row level security;
alter table public.cms_pages enable row level security;
alter table public.cms_revisions enable row level security;
alter table public.cms_universal_backups enable row level security;

-- cms_permissions policies (Owner 822804221425614903 + FM can manage access)
drop policy if exists "Read own permission or FM read all" on public.cms_permissions;
create policy "Read own permission or FM read all"
  on public.cms_permissions
  for select
  to authenticated
  using (discord_id = public.current_discord_id() or public.is_wiki_owner() or public.is_fm_admin());

drop policy if exists "FM manage permissions" on public.cms_permissions;
create policy "FM manage permissions"
  on public.cms_permissions
  for all
  to authenticated
  using (public.is_wiki_owner() or public.is_fm_admin())
  with check (public.is_wiki_owner() or public.is_fm_admin());

-- cms_pages policies (Public read, authorized Discord IDs write)
drop policy if exists "Public read cms_pages" on public.cms_pages;
create policy "Public read cms_pages"
  on public.cms_pages
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authorized editors write cms_pages" on public.cms_pages;
create policy "Authorized editors write cms_pages"
  on public.cms_pages
  for all
  to authenticated
  using (public.can_edit_route(route) or public.is_wiki_owner())
  with check (public.can_edit_route(route) or public.is_wiki_owner());

-- cms_revisions policies (Authorized read & insert only; immutable! Owner can read all for disaster recovery)
drop policy if exists "Authorized editors read cms_revisions" on public.cms_revisions;
create policy "Authorized editors read cms_revisions"
  on public.cms_revisions
  for select
  to authenticated
  using (public.can_edit_route(route) or public.is_wiki_owner());

drop policy if exists "Authorized editors insert cms_revisions" on public.cms_revisions;
create policy "Authorized editors insert cms_revisions"
  on public.cms_revisions
  for insert
  to authenticated
  with check (public.can_edit_route(route) or public.is_wiki_owner());

drop policy if exists "Authorized editors prune cms_revisions on rollback" on public.cms_revisions;
create policy "Authorized editors prune cms_revisions on rollback"
  on public.cms_revisions
  for delete
  to authenticated
  using (public.can_edit_route(route) or public.is_wiki_owner());

-- cms_universal_backups policies (Owner 822804221425614903 exclusive)
drop policy if exists "Owner manage universal backups" on public.cms_universal_backups;
create policy "Owner manage universal backups"
  on public.cms_universal_backups
  for all
  to authenticated
  using (public.is_wiki_owner())
  with check (public.is_wiki_owner());

-- ============================================================================
-- Storage Bucket: cms-media (Public Read, Authorized Editor Upload/Delete)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cms-media',
  'cms-media',
  true,
  10485760,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

drop policy if exists "Public read cms-media" on storage.objects;
create policy "Public read cms-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'cms-media');

drop policy if exists "Authorized editors upload cms-media" on storage.objects;
create policy "Authorized editors upload cms-media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'cms-media'
    and exists (
      select 1 from public.cms_permissions p
      where p.discord_id = public.current_discord_id()
    )
  );

drop policy if exists "Authorized editors delete cms-media" on storage.objects;
create policy "Authorized editors delete cms-media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'cms-media'
    and exists (
      select 1 from public.cms_permissions p
      where p.discord_id = public.current_discord_id()
    )
  );

-- ============================================================================
-- Bootstrap Initial Super Admin (Replace YOUR_DISCORD_ID before running)
-- ============================================================================
-- insert into public.cms_permissions (discord_id, role, allowed_routes, display_label)
-- values ('YOUR_DISCORD_ID', 'super_admin', array['*'], 'Site-416 Wiki Owner')
-- on conflict (discord_id) do update set role = 'super_admin', allowed_routes = array['*'];
