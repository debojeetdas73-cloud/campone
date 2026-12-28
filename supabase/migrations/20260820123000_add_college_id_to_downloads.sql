alter table public.downloads
  add column if not exists college_id uuid references public.colleges(id) on delete set null;

create index if not exists downloads_college_idx
  on public.downloads(college_id);