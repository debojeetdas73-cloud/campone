-- Allow notice managers to read inactive notices so soft-delete updates can
-- return the changed row and the UI can verify that the update succeeded.
create policy "notice managers read all department notices"
on public.notices
for select
to authenticated
using (
  public.has_role(auth.uid(), 'admin')
  or public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, public.current_university_id(), department_id)
  or public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, public.current_university_id(), null)
  or public.has_scoped_role(auth.uid(), 'college_admin'::public.app_role, public.current_university_id(), null)
);