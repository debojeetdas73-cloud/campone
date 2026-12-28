alter table public.universities
  add column if not exists short_name text,
  add column if not exists institution_type text default 'state',
  add column if not exists state text,
  add column if not exists city text,
  add column if not exists status text not null default 'active',
  add column if not exists is_verified boolean not null default false,
  add column if not exists deleted_at timestamptz;