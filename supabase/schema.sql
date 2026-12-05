-- Supabase schema for the law quiz lottery static website.
-- Run this file once in Supabase Dashboard > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(trim(nickname)) between 1 and 20),
  phone text,
  joined_at timestamptz not null default now(),
  avatar_data text,
  is_winner boolean not null default false,
  winner_round integer,
  won_at timestamptz
);

create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and score <= total),
  duration_ms integer not null default 0 check (duration_ms >= 0),
  timed_out boolean not null default false,
  details jsonb not null default '{}'::jsonb,
  answered_at timestamptz not null default now()
);

create unique index if not exists users_nickname_unique
  on public.users (lower(trim(nickname)));

create unique index if not exists answers_one_attempt_per_user
  on public.answers(user_id);

alter table public.users enable row level security;
alter table public.answers enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    or lower(auth.jwt() ->> 'email') = '3698540483@qq.com',
    false
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "users_select_own_or_admin" on public.users;
create policy "users_select_own_or_admin"
on public.users
for select
to authenticated
using (auth.uid() = id or public.is_admin());

drop policy if exists "users_insert_self" on public.users;
create policy "users_insert_self"
on public.users
for insert
to authenticated
with check (
  auth.uid() = id
  and is_winner = false
  and winner_round is null
  and won_at is null
);

drop policy if exists "users_admin_update" on public.users;
create policy "users_admin_update"
on public.users
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "users_admin_delete" on public.users;
create policy "users_admin_delete"
on public.users
for delete
to authenticated
using (public.is_admin());

drop policy if exists "answers_select_own_or_admin" on public.answers;
create policy "answers_select_own_or_admin"
on public.answers
for select
to authenticated
using (auth.uid() = user_id or public.is_admin());

drop policy if exists "answers_insert_self" on public.answers;
create policy "answers_insert_self"
on public.answers
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "answers_admin_delete" on public.answers;
create policy "answers_admin_delete"
on public.answers
for delete
to authenticated
using (public.is_admin());

revoke all on table public.users from anon;
revoke all on table public.answers from anon;

grant select, insert, update, delete on table public.users to authenticated;
grant select, insert, update, delete on table public.answers to authenticated;

create or replace function public.upsert_profile(
  p_nickname text,
  p_phone text default null,
  p_avatar_data text default null
)
returns public.users
language plpgsql
security definer
set search_path = public
as $$
declare
  v_nickname text := left(trim(coalesce(p_nickname, '')), 20);
  v_phone text := nullif(left(trim(coalesce(p_phone, '')), 30), '');
  v_avatar text := nullif(p_avatar_data, '');
  v_user public.users;
begin
  if auth.uid() is null then
    raise exception 'AUTH_REQUIRED';
  end if;
  if char_length(v_nickname) = 0 then
    raise exception 'NICKNAME_REQUIRED';
  end if;
  if exists (
    select 1
    from public.users
    where lower(trim(nickname)) = lower(v_nickname)
      and id <> auth.uid()
  ) then
    raise exception 'NICKNAME_TAKEN' using errcode = '23505';
  end if;

  insert into public.users (id, nickname, phone, avatar_data, joined_at)
  values (auth.uid(), v_nickname, v_phone, v_avatar, now())
  on conflict (id) do update
    set nickname = excluded.nickname,
        phone = excluded.phone,
        avatar_data = coalesce(excluded.avatar_data, public.users.avatar_data)
  returning * into v_user;

  return v_user;
end;
$$;

revoke all on function public.upsert_profile(text, text, text) from public;
grant execute on function public.upsert_profile(text, text, text) to authenticated;

create or replace function public.public_stats()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'participant_count', (select count(*) from public.users),
    'qualified_count', (select count(*) from public.answers where score = total and timed_out = false),
    'winner_count', (select count(*) from public.users where is_winner),
    'round_count', (select coalesce(max(winner_round), 0) from public.users)
  );
$$;

revoke all on function public.public_stats() from public;
grant execute on function public.public_stats() to authenticated;

create or replace function public.draw_winners(p_count integer default 1)
returns table (
  id uuid,
  nickname text,
  avatar_data text,
  winner_round integer,
  won_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer := least(greatest(coalesce(p_count, 1), 1), 3);
  v_round integer;
  v_ids uuid[];
begin
  if not public.is_admin() then
    raise exception 'ADMIN_REQUIRED';
  end if;

  select coalesce(max(users.winner_round), 0) + 1
  into v_round
  from public.users;

  select array_agg(selected.id)
  into v_ids
  from (
    select users.id
    from public.users
    join public.answers on answers.user_id = users.id
    where answers.score = answers.total
      and answers.timed_out = false
      and users.is_winner = false
    order by random()
    limit v_count
    for update of users skip locked
  ) as selected;

  if coalesce(array_length(v_ids, 1), 0) < v_count then
    raise exception 'NOT_ENOUGH_ELIGIBLE';
  end if;

  return query
  update public.users
  set is_winner = true,
      winner_round = v_round,
      won_at = now()
  where users.id = any(v_ids)
  returning users.id, users.nickname, users.avatar_data, users.winner_round, users.won_at;
end;
$$;

revoke all on function public.draw_winners(integer) from public;
grant execute on function public.draw_winners(integer) to authenticated;

create or replace function public.reset_winners()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'ADMIN_REQUIRED';
  end if;

  update public.users
  set is_winner = false,
      winner_round = null,
      won_at = null
  where is_winner = true;
end;
$$;

revoke all on function public.reset_winners() from public;
grant execute on function public.reset_winners() to authenticated;
