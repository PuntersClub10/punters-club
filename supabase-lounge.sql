-- Private Punters' Lounge: run in Supabase SQL editor before enabling client.
-- Do not add private member emails to source control.
create table if not exists public.lounge_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 2 and 40),
  role text not null default 'member' check (role in ('member','admin')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists lounge_members_nickname_ci on public.lounge_members(lower(nickname));
create table if not exists public.lounge_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.lounge_members(user_id),
  body text not null check (char_length(trim(body)) between 1 and 2000),
  image_path text,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists lounge_posts_created on public.lounge_posts(created_at desc);
create table if not exists public.lounge_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.lounge_posts(id) on delete cascade,
  author_id uuid not null references public.lounge_members(user_id),
  body text not null check (char_length(trim(body)) between 1 and 800),
  created_at timestamptz not null default now()
);
create index if not exists lounge_comments_post on public.lounge_comments(post_id, created_at);

-- Security definer checks avoid recursive policies on the member table.
create or replace function public.lounge_is_member(uid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.lounge_members where user_id=uid and approved=true) $$;
create or replace function public.lounge_is_admin(uid uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.lounge_members where user_id=uid and approved=true and role='admin') $$;
revoke all on function public.lounge_is_member(uuid) from public;
revoke all on function public.lounge_is_admin(uuid) from public;
grant execute on function public.lounge_is_member(uuid) to authenticated;
grant execute on function public.lounge_is_admin(uuid) to authenticated;

alter table public.lounge_members enable row level security;
alter table public.lounge_posts enable row level security;
alter table public.lounge_comments enable row level security;

create policy "approved members may view member nicknames" on public.lounge_members for select to authenticated
using (public.lounge_is_member(auth.uid()));
create policy "admins may add members" on public.lounge_members for insert to authenticated
with check (public.lounge_is_admin(auth.uid()));
create policy "admins may edit membership" on public.lounge_members for update to authenticated
using (public.lounge_is_admin(auth.uid())) with check (public.lounge_is_admin(auth.uid()));

create policy "members read posts" on public.lounge_posts for select to authenticated
using (public.lounge_is_member(auth.uid()));
create policy "members write their posts" on public.lounge_posts for insert to authenticated
with check (public.lounge_is_member(auth.uid()) and author_id=auth.uid() and pinned=false);
create policy "authors or admins delete posts" on public.lounge_posts for delete to authenticated
using (public.lounge_is_member(auth.uid()) and (author_id=auth.uid() or public.lounge_is_admin(auth.uid())));

create policy "members read replies" on public.lounge_comments for select to authenticated
using (public.lounge_is_member(auth.uid()));
create policy "members write their replies" on public.lounge_comments for insert to authenticated
with check (public.lounge_is_member(auth.uid()) and author_id=auth.uid());
create policy "authors or admins delete replies" on public.lounge_comments for delete to authenticated
using (public.lounge_is_member(auth.uid()) and (author_id=auth.uid() or public.lounge_is_admin(auth.uid())));

-- Photos stay in a private bucket; signed links are created only for approved members.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('lounge-slips','lounge-slips',false,5242880,ARRAY['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "members view lounge images" on storage.objects for select to authenticated
using (bucket_id='lounge-slips' and public.lounge_is_member(auth.uid()));
create policy "members upload to own folder" on storage.objects for insert to authenticated
with check (bucket_id='lounge-slips' and public.lounge_is_member(auth.uid())
  and (storage.foldername(name))[1]=auth.uid()::text);
create policy "member deletes own images" on storage.objects for delete to authenticated
using (bucket_id='lounge-slips' and public.lounge_is_member(auth.uid())
  and (storage.foldername(name))[1]=auth.uid()::text);

-- Bootstrap: invite the club organiser via Supabase Authentication, then insert
-- their auth.users UUID into lounge_members with role='admin', approved=true
-- using the Supabase SQL editor. Invite the remaining nine and insert approved
-- membership records only after confirming their nickname/email.
-- Keep Supabase service_role keys PRIVATE, NEVER in GitHub or browser JavaScript.
