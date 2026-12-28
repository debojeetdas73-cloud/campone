grant select on public.club_links to anon, authenticated;
revoke all on function public.can_review_club(uuid, uuid) from public, anon;
grant execute on function public.can_review_club(uuid, uuid) to authenticated;

alter policy "public read approved club links"
  on public.club_links
  using (
    review_status = 'approved'
    and exists (
      select 1
      from public.clubs c
      where c.id = club_id
        and c.status = 'approved'
    )
  );

alter policy "applicants read own club links"
  on public.club_links
  using (
    exists (
      select 1
      from public.clubs c
      where c.id = club_id
        and c.owner_id = auth.uid()
    )
  );

alter policy "reviewers read club links"
  on public.club_links
  using (
    exists (
      select 1
      from public.clubs c
      where c.id = club_id
        and public.can_review_club(c.university_id, c.college_id)
    )
  );
