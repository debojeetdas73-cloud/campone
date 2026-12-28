create or replace function public.is_club_owner(_club_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select auth.uid() is not null and exists (
    select 1
    from public.clubs c
    where c.id = _club_id
      and c.owner_id = auth.uid()
  );
$$;

revoke all on function public.is_club_owner(uuid) from public, anon;
grant execute on function public.is_club_owner(uuid) to authenticated;

alter policy "applicants read own club links"
  on public.club_links
  using (public.is_club_owner(club_id));
