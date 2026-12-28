create table public.club_link_referrals (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  club_link_id uuid not null references public.club_links(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  first_clicked_at timestamptz not null default now(),
  last_clicked_at timestamptz not null default now(),
  click_count integer not null default 1 check (click_count > 0),
  unique (club_link_id, user_id)
);

create index club_link_referrals_owner_idx
  on public.club_link_referrals (club_id, first_clicked_at desc);

alter table public.club_link_referrals enable row level security;
revoke all on public.club_link_referrals from public, anon, authenticated;

create or replace function public.record_club_link_referral(_link_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  authenticated_user uuid := auth.uid();
  approved_club_id uuid;
begin
  if authenticated_user is null then
    raise exception 'Authentication required';
  end if;

  select c.id
    into approved_club_id
  from public.club_links cl
  join public.clubs c on c.id = cl.club_id
  where cl.id = _link_id
    and cl.review_status = 'approved'
    and c.status = 'approved';

  if approved_club_id is null then
    raise exception 'Approved club link not found';
  end if;

  insert into public.club_link_referrals as existing (
    club_id, club_link_id, user_id
  )
  values (approved_club_id, _link_id, authenticated_user)
  on conflict (club_link_id, user_id) do update
    set last_clicked_at = now(),
        click_count = existing.click_count + 1;
end;
$$;

revoke all on function public.record_club_link_referral(uuid) from public, anon;
grant execute on function public.record_club_link_referral(uuid) to authenticated;

create or replace function public.get_my_club_link_referrals(_club_id uuid)
returns table (
  club_link_id uuid,
  user_id uuid,
  platform text,
  full_name text,
  first_clicked_at timestamptz,
  click_count integer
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
           r.first_clicked_at, r.click_count
    from public.club_link_referrals r
    join public.club_links cl on cl.id = r.club_link_id
    left join public.profiles p on p.user_id = r.user_id
    where r.club_id = _club_id
    order by r.first_clicked_at desc;
end;
$$;

revoke all on function public.get_my_club_link_referrals(uuid) from public, anon;
grant execute on function public.get_my_club_link_referrals(uuid) to authenticated;
