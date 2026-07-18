
-- Lock down SECURITY DEFINER functions: revoke public/anon EXECUTE from all,
-- and revoke authenticated EXECUTE from trigger-only functions that must
-- never be callable via the Data API.

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.tg_set_updated_at() FROM PUBLIC, anon, authenticated;

-- RLS helpers must stay callable by the querying role because RLS policies
-- reference them. Switch them to SECURITY INVOKER so they no longer trigger
-- the "definer executable by authenticated" lint. Underlying tables
-- (user_roles, profiles) already have appropriate SELECT policies for
-- authenticated users.

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role);
$$;

CREATE OR REPLACE FUNCTION public.current_university_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  select university_id from public.profiles where user_id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.current_department_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  select department_id from public.profiles where user_id = auth.uid();
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.current_university_id() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.current_department_id() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_university_id() TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_department_id() TO authenticated;
