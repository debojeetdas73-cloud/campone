
-- ENUMS
create type public.app_role as enum ('admin', 'student');

-- updated_at trigger fn
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;

-- UNIVERSITIES
create table public.universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  cover_url text,
  logo_url text,
  website text,
  address text,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.universities to authenticated;
grant all on public.universities to service_role;
alter table public.universities enable row level security;
create trigger universities_updated_at before update on public.universities
  for each row execute function public.tg_set_updated_at();

-- DEPARTMENTS
create table public.departments (
  id uuid primary key default gen_random_uuid(),
  university_id uuid not null references public.universities(id) on delete cascade,
  name text not null,
  code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (university_id, name)
);
grant select on public.departments to authenticated;
grant all on public.departments to service_role;
alter table public.departments enable row level security;
create index departments_university_idx on public.departments(university_id);
create trigger departments_updated_at before update on public.departments
  for each row execute function public.tg_set_updated_at();

-- SEMESTERS
create table public.semesters (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete cascade,
  number int not null check (number between 1 and 12),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (department_id, number)
);
grant select on public.semesters to authenticated;
grant all on public.semesters to service_role;
alter table public.semesters enable row level security;
create index semesters_department_idx on public.semesters(department_id);
create trigger semesters_updated_at before update on public.semesters
  for each row execute function public.tg_set_updated_at();

-- SUBJECTS
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete cascade,
  semester_id uuid not null references public.semesters(id) on delete cascade,
  name text not null,
  code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (semester_id, name)
);
grant select on public.subjects to authenticated;
grant all on public.subjects to service_role;
alter table public.subjects enable row level security;
create index subjects_semester_idx on public.subjects(semester_id);
create trigger subjects_updated_at before update on public.subjects
  for each row execute function public.tg_set_updated_at();

-- PROFILES
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  email text,
  university_id uuid references public.universities(id) on delete set null,
  department_id uuid references public.departments(id) on delete set null,
  semester_id uuid references public.semesters(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.tg_set_updated_at();

-- USER ROLES
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role);
$$;

create or replace function public.current_university_id()
returns uuid language sql stable security definer set search_path = public as $$
  select university_id from public.profiles where user_id = auth.uid();
$$;

create or replace function public.current_department_id()
returns uuid language sql stable security definer set search_path = public as $$
  select department_id from public.profiles where user_id = auth.uid();
$$;

-- Signup trigger
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, email, full_name, avatar_url)
  values (
    new.id, new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url'
  ) on conflict (user_id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'student') on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- NOTES
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  uploader_id uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references public.universities(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete cascade,
  semester_id uuid not null references public.semesters(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  title text not null,
  description text,
  pdf_url text,
  is_free boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.notes to authenticated;
grant all on public.notes to service_role;
alter table public.notes enable row level security;
create index notes_university_idx on public.notes(university_id);
create index notes_subject_idx on public.notes(subject_id);
create trigger notes_updated_at before update on public.notes
  for each row execute function public.tg_set_updated_at();

-- PYQ
create table public.pyqs (
  id uuid primary key default gen_random_uuid(),
  uploader_id uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references public.universities(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete cascade,
  semester_id uuid not null references public.semesters(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  year int not null check (year between 1970 and 2100),
  pdf_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.pyqs to authenticated;
grant all on public.pyqs to service_role;
alter table public.pyqs enable row level security;
create index pyqs_university_idx on public.pyqs(university_id);
create index pyqs_subject_idx on public.pyqs(subject_id);
create trigger pyqs_updated_at before update on public.pyqs
  for each row execute function public.tg_set_updated_at();

-- EXAM ROUTINES
create table public.exam_routines (
  id uuid primary key default gen_random_uuid(),
  uploader_id uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references public.universities(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete cascade,
  semester_id uuid references public.semesters(id) on delete set null,
  title text not null,
  start_date date,
  end_date date,
  payload jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.exam_routines to authenticated;
grant all on public.exam_routines to service_role;
alter table public.exam_routines enable row level security;
create index exam_routines_university_idx on public.exam_routines(university_id);
create index exam_routines_department_idx on public.exam_routines(department_id);
create trigger exam_routines_updated_at before update on public.exam_routines
  for each row execute function public.tg_set_updated_at();

-- NOTIFICATIONS
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references public.universities(id) on delete cascade,
  title text not null,
  body text,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create index notifications_user_idx on public.notifications(user_id);
create trigger notifications_updated_at before update on public.notifications
  for each row execute function public.tg_set_updated_at();

-- POLICIES
create policy "read universities" on public.universities for select to authenticated using (true);
create policy "admin write universities" on public.universities for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "read departments" on public.departments for select to authenticated using (true);
create policy "admin write departments" on public.departments for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "read semesters" on public.semesters for select to authenticated using (true);
create policy "admin write semesters" on public.semesters for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "read subjects" on public.subjects for select to authenticated using (true);
create policy "admin write subjects" on public.subjects for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "read own profile" on public.profiles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "insert own profile" on public.profiles for insert to authenticated
  with check (user_id = auth.uid());
create policy "update own profile" on public.profiles for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "read own roles" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "admin manage roles" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "read notes in own university" on public.notes for select to authenticated
  using (university_id = public.current_university_id() or public.has_role(auth.uid(), 'admin'));
create policy "insert notes in own university" on public.notes for insert to authenticated
  with check (uploader_id = auth.uid() and university_id = public.current_university_id());
create policy "update own notes" on public.notes for update to authenticated
  using (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'))
  with check (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "delete own notes" on public.notes for delete to authenticated
  using (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create policy "read pyqs in own university" on public.pyqs for select to authenticated
  using (university_id = public.current_university_id() or public.has_role(auth.uid(), 'admin'));
create policy "insert pyqs in own university" on public.pyqs for insert to authenticated
  with check (uploader_id = auth.uid() and university_id = public.current_university_id());
create policy "update own pyqs" on public.pyqs for update to authenticated
  using (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'))
  with check (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "delete own pyqs" on public.pyqs for delete to authenticated
  using (uploader_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create policy "read exam routines in own university" on public.exam_routines for select to authenticated
  using (university_id = public.current_university_id() or public.has_role(auth.uid(), 'admin'));
create policy "insert exam routines in own dept" on public.exam_routines for insert to authenticated
  with check (
    uploader_id = auth.uid()
    and university_id = public.current_university_id()
    and department_id = public.current_department_id()
  );
create policy "update exam routines in own dept" on public.exam_routines for update to authenticated
  using (
    (department_id = public.current_department_id() and university_id = public.current_university_id())
    or public.has_role(auth.uid(), 'admin')
  )
  with check (
    (department_id = public.current_department_id() and university_id = public.current_university_id())
    or public.has_role(auth.uid(), 'admin')
  );
create policy "delete exam routines in own dept" on public.exam_routines for delete to authenticated
  using (
    (department_id = public.current_department_id() and university_id = public.current_university_id())
    or public.has_role(auth.uid(), 'admin')
  );

create policy "read own notifications" on public.notifications for select to authenticated
  using (user_id = auth.uid());
create policy "update own notifications" on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "admin insert notifications" on public.notifications for insert to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

-- Storage policies
create policy "auth read notes pdfs" on storage.objects for select to authenticated
  using (bucket_id = 'notes-pdfs');
create policy "auth upload notes pdfs" on storage.objects for insert to authenticated
  with check (bucket_id = 'notes-pdfs' and owner = auth.uid());
create policy "owner update notes pdfs" on storage.objects for update to authenticated
  using (bucket_id = 'notes-pdfs' and owner = auth.uid());
create policy "owner delete notes pdfs" on storage.objects for delete to authenticated
  using (bucket_id = 'notes-pdfs' and owner = auth.uid());

create policy "auth read pyq pdfs" on storage.objects for select to authenticated
  using (bucket_id = 'pyq-pdfs');
create policy "auth upload pyq pdfs" on storage.objects for insert to authenticated
  with check (bucket_id = 'pyq-pdfs' and owner = auth.uid());
create policy "owner update pyq pdfs" on storage.objects for update to authenticated
  using (bucket_id = 'pyq-pdfs' and owner = auth.uid());
create policy "owner delete pyq pdfs" on storage.objects for delete to authenticated
  using (bucket_id = 'pyq-pdfs' and owner = auth.uid());

create policy "auth read university assets" on storage.objects for select to authenticated
  using (bucket_id = 'university-assets');
create policy "admin manage university assets" on storage.objects for all to authenticated
  using (bucket_id = 'university-assets' and public.has_role(auth.uid(), 'admin'))
  with check (bucket_id = 'university-assets' and public.has_role(auth.uid(), 'admin'));

-- SEED
with u as (
  insert into public.universities (name, slug, description, website)
  values
    ('Dibrugarh University', 'dibrugarh-university', 'A premier university in Assam.', 'https://dibru.ac.in'),
    ('Tezpur University', 'tezpur-university', 'Central university in Tezpur, Assam.', 'https://tezu.ernet.in')
  returning id, slug
),
d as (
  insert into public.departments (university_id, name, code)
  select u.id, x.name, x.code from u
  cross join (values
    ('Computer Science Engineering', 'CSE'),
    ('Mechanical Engineering', 'ME'),
    ('Electrical Engineering', 'EE')
  ) as x(name, code)
  returning id, university_id, name
),
s as (
  insert into public.semesters (department_id, number)
  select d.id, gs.n from d cross join generate_series(1,8) as gs(n)
  returning id, department_id, number
)
insert into public.subjects (department_id, semester_id, name, code)
select s.department_id, s.id, subj.name, subj.code
from s
join d on d.id = s.department_id
cross join lateral (
  select * from (values
    ('Operating Systems', 'OS'),
    ('Computer Networks', 'CN'),
    ('Database Management Systems', 'DBMS'),
    ('Software Engineering', 'SE'),
    ('Artificial Intelligence', 'AI')
  ) as t(name, code)
  where d.name = 'Computer Science Engineering' and s.number = 5
  union all
  select * from (values
    ('Data Structures', 'DS'),
    ('Discrete Math', 'DM')
  ) as t(name, code)
  where d.name = 'Computer Science Engineering' and s.number = 3
  union all
  select * from (values
    ('Thermodynamics', 'THERMO'),
    ('Fluid Mechanics', 'FM')
  ) as t(name, code)
  where d.name = 'Mechanical Engineering' and s.number = 3
  union all
  select * from (values
    ('Circuit Theory', 'CT'),
    ('Signals and Systems', 'SS')
  ) as t(name, code)
  where d.name = 'Electrical Engineering' and s.number = 3
) subj;
