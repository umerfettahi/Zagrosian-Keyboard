-- Run this in the Supabase SQL Editor.
-- Enable Anonymous Sign-Ins in Authentication > Providers before testing public polls.

create table if not exists public.polls (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(question) between 1 and 240),
  question_fa text,
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 8),
  published boolean not null default false,
  results_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.poll_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.poll_votes (
  id uuid primary key default gen_random_uuid(),
  poll_id uuid not null references public.polls(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  option_index integer not null check (option_index >= 0),
  created_at timestamptz not null default now(),
  unique (poll_id, user_id)
);

create or replace function public.is_poll_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists (select 1 from public.poll_admins where user_id = auth.uid()); $$;

alter table public.polls enable row level security;
alter table public.poll_admins enable row level security;
alter table public.poll_votes enable row level security;

drop policy if exists "Published polls are public; admins see all" on public.polls;
create policy "Published polls are public; admins see all" on public.polls
for select using (published or public.is_poll_admin());
drop policy if exists "Admins manage polls" on public.polls;
create policy "Admins manage polls" on public.polls
for all using (public.is_poll_admin()) with check (public.is_poll_admin());

drop policy if exists "Users can see own admin flag" on public.poll_admins;
create policy "Users can see own admin flag" on public.poll_admins
for select using (user_id = auth.uid());

drop policy if exists "Users can cast one vote" on public.poll_votes;
create policy "Users can cast one vote" on public.poll_votes
for insert with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.polls p
    where p.id = poll_id and p.published
      and option_index >= 0 and option_index < jsonb_array_length(p.options)
  )
);
drop policy if exists "Voters see own votes; public results are readable; admins see all" on public.poll_votes;
create policy "Voters see own votes; public results are readable; admins see all" on public.poll_votes
for select using (
  user_id = auth.uid()
  or public.is_poll_admin()
  or exists (select 1 from public.polls p where p.id = poll_id and p.results_public)
);

-- After creating the administrator's account through Supabase Auth, replace
-- ADMIN_USER_UUID with that account's UUID and run:
-- insert into public.poll_admins (user_id) values ('ADMIN_USER_UUID');

grant select on public.polls to anon, authenticated;
grant insert, update, delete on public.polls to authenticated;
grant select on public.poll_admins to authenticated;
grant select, insert on public.poll_votes to anon, authenticated;
