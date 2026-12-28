update public.clubs
set eligibility_type = case eligibility_type
  when 'any_college' then 'everyone'
  when 'selected_institutions' then 'institution'
  else eligibility_type
end
where eligibility_type in ('any_college', 'selected_institutions');

update public.club_verification_submissions
set proposed_changes = jsonb_set(
  proposed_changes,
  '{club,eligibility_type}',
  to_jsonb(
    case proposed_changes #>> '{club,eligibility_type}'
      when 'any_college' then 'everyone'
      when 'selected_institutions' then 'institution'
    end
  )
)
where submission_type = 'edit'
  and proposed_changes #>> '{club,eligibility_type}' in ('any_college', 'selected_institutions');

create or replace function public.can_view_public_club(_club_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.clubs c
    where c.id = _club_id
      and c.status = 'approved'
      and (
        c.eligibility_type not in ('institution', 'selected_institutions')
        or (
          auth.uid() is not null
          and exists (
            select 1
            from public.profiles p
            where p.user_id = auth.uid()
              and (
                (c.college_id is not null and p.college_id = c.college_id)
                or (
                  c.college_id is null
                  and c.university_id is not null
                  and (
                    p.university_id = c.university_id
                    or exists (
                      select 1
                      from public.colleges member_college
                      where member_college.id = p.college_id
                        and member_college.university_id = c.university_id
                    )
                  )
                )
              )
          )
        )
      )
  );
$$;

revoke all on function public.can_view_public_club(uuid) from public;
grant execute on function public.can_view_public_club(uuid) to anon, authenticated;

alter policy "public read approved clubs"
  on public.clubs
  using (public.can_view_public_club(id));

alter policy "public read approved club links"
  on public.club_links
  using (
    review_status = 'approved'
    and public.can_view_public_club(club_id)
  );
