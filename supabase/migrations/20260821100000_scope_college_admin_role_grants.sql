ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'college_admin';

DROP INDEX IF EXISTS public.role_assignments_uniq;
CREATE UNIQUE INDEX role_assignments_uniq
  ON public.role_assignments (
    user_id,
    role,
    COALESCE(university_id, '00000000-0000-0000-0000-000000000000'::uuid),
    COALESCE(college_id, '00000000-0000-0000-0000-000000000000'::uuid),
    COALESCE(department_id, '00000000-0000-0000-0000-000000000000'::uuid)
  );

CREATE OR REPLACE FUNCTION public.has_college_admin_scope(
  _user_id uuid,
  _college_id uuid
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.role_assignments
    WHERE user_id = _user_id
      AND role = 'college_admin'::public.app_role
      AND college_id = _college_id
  );
$$;

REVOKE ALL ON FUNCTION public.has_college_admin_scope(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_college_admin_scope(uuid, uuid) TO authenticated;

DROP POLICY IF EXISTS "college admins insert scoped role_assignments" ON public.role_assignments;
CREATE POLICY "college admins insert scoped role_assignments"
  ON public.role_assignments
  FOR INSERT
  WITH CHECK (
    public.has_college_admin_scope(auth.uid(), college_id)
    AND university_id = (
      SELECT university_id
      FROM public.colleges
      WHERE id = college_id
    )
    AND role IN (
      'student'::public.app_role,
      'dept_moderator'::public.app_role,
      'content_contributor'::public.app_role
    )
  );

DROP POLICY IF EXISTS "college admins delete scoped role_assignments" ON public.role_assignments;
CREATE POLICY "college admins delete scoped role_assignments"
  ON public.role_assignments
  FOR DELETE
  USING (
    public.has_college_admin_scope(auth.uid(), college_id)
    AND role IN (
      'student'::public.app_role,
      'dept_moderator'::public.app_role,
      'content_contributor'::public.app_role
    )
  );

DROP POLICY IF EXISTS "college admins manage scoped institution links" ON public.university_links;
CREATE POLICY "college admins manage scoped institution links"
  ON public.university_links
  FOR ALL
  USING (
    public.has_college_admin_scope(auth.uid(), college_id)
  )
  WITH CHECK (
    public.has_college_admin_scope(auth.uid(), college_id)
    AND university_id = (
      SELECT university_id
      FROM public.colleges
      WHERE id = college_id
    )
  );

DROP POLICY IF EXISTS "college admins read scoped institution links" ON public.university_links;
CREATE POLICY "college admins read scoped institution links"
  ON public.university_links
  FOR SELECT
  USING (
    public.has_college_admin_scope(auth.uid(), college_id)
  );
