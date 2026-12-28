alter table public.university_links
  add column if not exists college_id uuid references public.colleges(id) on delete cascade;

create index if not exists university_links_college_idx
  on public.university_links(college_id);