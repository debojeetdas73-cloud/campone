
CREATE OR REPLACE FUNCTION public.has_scoped_role(_user_id uuid, _role public.app_role, _university uuid, _department uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.role_assignments
    WHERE user_id = _user_id
      AND role = _role
      AND (university_id IS NULL OR university_id = _university)
      AND (department_id IS NULL OR department_id = _department)
  );
$$;
REVOKE ALL ON FUNCTION public.has_scoped_role(uuid, public.app_role, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_scoped_role(uuid, public.app_role, uuid, uuid) TO authenticated;
