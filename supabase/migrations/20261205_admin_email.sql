-- Allow the confirmed Supabase Auth account to access admin-only RLS policies.
-- The email must also be configured as SUPABASE_ADMIN_EMAIL in app.js.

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
