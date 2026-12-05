-- Apply this migration when the tables already exist.
-- Resolve any duplicate nickname rows reported below before creating the index.

select
  lower(trim(nickname)) as normalized_nickname,
  count(*) as duplicate_count
from public.users
group by lower(trim(nickname))
having count(*) > 1;

create unique index if not exists users_nickname_unique
  on public.users (lower(trim(nickname)));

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
