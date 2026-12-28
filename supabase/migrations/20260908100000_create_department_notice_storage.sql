-- Store notice attachments in Supabase Storage.
insert into storage.buckets (id, name, public, file_size_limit)
values (
  'department-notices',
  'department-notices',
  true,
  10485760
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit;

create policy "authenticated users read department notice files"
on storage.objects
for select
to authenticated
using (bucket_id = 'department-notices');

create policy "authenticated users upload department notice files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'department-notices'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "users update own department notice files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'department-notices'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'department-notices'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "users delete own department notice files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'department-notices'
  and (storage.foldername(name))[1] = auth.uid()::text
);