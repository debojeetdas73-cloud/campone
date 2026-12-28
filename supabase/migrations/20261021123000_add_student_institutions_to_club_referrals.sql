drop function public.get_my_club_link_referrals(uuid);

create function public.get_my_club_link_referrals(_club_id uuid)
returns table (
  club_link_id uuid,
  user_id uuid,
  platform text,
  full_name text,
  college_name text,
  university_name text,
  first_clicked_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null or not public.is_club_owner(_club_id) then
    raise exception 'Not authorized to view referrals for this club';
  end if;

  return query
    select r.club_link_id, r.user_id, cl.platform, p.full_name,
           c.name, u.name, r.first_clicked_at
    from public.club_link_referrals r
    join public.club_links cl on cl.id = r.club_link_id
    left join public.profiles p on p.user_id = r.user_id
    left join public.colleges c on c.id = p.college_id
    left join public.universities u
      on u.id = coalesce(p.university_id, c.university_id)
    where r.club_id = _club_id
    order by r.first_clicked_at desc;
end;
$$;

revoke all on function public.get_my_club_link_referrals(uuid) from public, anon;
grant execute on function public.get_my_club_link_referrals(uuid) to authenticated;
