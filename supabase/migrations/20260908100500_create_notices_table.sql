-- Store department notices and the optional Storage attachment URL.
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'General',
  department_id uuid references public.departments(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  attachment_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint notices_category_check check (category in ('General', 'Exam', 'Class', 'Fees', 'Holiday'))
);

grant select, insert, update, delete on public.notices to authenticated;
grant all on public.notices to service_role;

alter table public.notices enable row level security;

create index if not exists notices_department_created_idx
on public.notices (department_id, created_at desc);

create policy "students read active department notices"
on public.notices
for select
to authenticated
using (
  is_active = true
  and department_id = public.current_department_id()
);

create policy "notice managers insert department notices"
on public.notices
for insert
to authenticated
with check (
  created_by = auth.uid()
  and (
    public.has_role(auth.uid(), 'admin')
    or public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, public.current_university_id(), department_id)
    or public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, public.current_university_id(), null)
    or public.has_scoped_role(auth.uid(), 'college_admin'::public.app_role, public.current_university_id(), null)
  )
);

create policy "notice managers update department notices"
on public.notices
for update
to authenticated
using (
  public.has_role(auth.uid(), 'admin')
  or public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, public.current_university_id(), department_id)
  or public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, public.current_university_id(), null)
  or public.has_scoped_role(auth.uid(), 'college_admin'::public.app_role, public.current_university_id(), null)
)
with check (
  public.has_role(auth.uid(), 'admin')
  or public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, public.current_university_id(), department_id)
  or public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, public.current_university_id(), null)
  or public.has_scoped_role(auth.uid(), 'college_admin'::public.app_role, public.current_university_id(), null)
);

create policy "notice managers delete department notices"
on public.notices
for delete
to authenticated
using (
  public.has_role(auth.uid(), 'admin')
  or public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, public.current_university_id(), department_id)
  or public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, public.current_university_id(), null)
  or public.has_scoped_role(auth.uid(), 'college_admin'::public.app_role, public.current_university_id(), null)
);