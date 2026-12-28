create table public.clubs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  name text not null check (length(trim(name)) between 2 and 100),
  slug text not null unique,
  description text not null check (length(trim(description)) between 20 and 4000),
  university_id uuid references public.universities(id) on delete restrict,
  college_id uuid references public.colleges(id) on delete restrict,
  category text not null check (category in (
    'Technical & Coding', 'Robotics & Engineering', 'Cultural & Music',
    'Arts & Photography', 'Sports & Fitness', 'Entrepreneurship',
    'Social Service', 'Academic & Research', 'Literature & Debate', 'Other'
  )),
  established_year integer check (established_year between 1800 and 2100),
  organizer_name text not null,
  organizer_role text not null,
  public_contact_email text,
  eligibility_type text not null check (eligibility_type in (
    'everyone', 'any_college', 'institution', 'selected_institutions', 'application'
  )),
  eligibility_details text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'suspended')),
  verified_at timestamptz,
  verified_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (university_id is not null or college_id is not null)
);

create unique index clubs_name_institution_unique
  on public.clubs (
    lower(name),
    coalesce(university_id, '00000000-0000-0000-0000-000000000000'::uuid),
    coalesce(college_id, '00000000-0000-0000-0000-000000000000'::uuid)
  );
create index clubs_public_directory_idx on public.clubs (status, university_id, category, created_at desc);
create trigger clubs_updated_at before update on public.clubs
  for each row execute function public.tg_set_updated_at();

create table public.club_verification_submissions (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete restrict,
  poster_path text not null,
  event_photo_paths text[] not null check (cardinality(event_photo_paths) between 0 and 5),
  college_id_path text not null,
  applicant_notes text,
  status text not null default 'pending' check (status in (
    'draft', 'pending', 'under_review', 'more_info', 'approved', 'rejected', 'suspended'
  )),
  reviewer_id uuid references auth.users(id) on delete set null,
  applicant_feedback text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index club_submissions_owner_idx on public.club_verification_submissions (applicant_id, updated_at desc);
create index club_submissions_review_idx on public.club_verification_submissions (status, created_at desc);
create unique index club_one_active_submission_idx on public.club_verification_submissions (club_id)
  where status in ('draft', 'pending', 'under_review', 'more_info');
create trigger club_submissions_updated_at before update on public.club_verification_submissions
  for each row execute function public.tg_set_updated_at();

create table public.club_links (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  platform text not null check (platform in ('website', 'instagram', 'whatsapp', 'discord', 'registration', 'other')),
  url text not null check (length(url) <= 2048),
  review_status text not null default 'pending' check (review_status in ('pending', 'approved', 'blocked')),
  reviewer_id uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index club_links_club_idx on public.club_links (club_id, review_status);

create table public.club_follows (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (club_id, user_id)
);
create index club_follows_user_idx on public.club_follows (user_id, created_at desc);

create table public.club_reports (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in (
    'fake', 'suspicious_link', 'misleading_affiliation', 'inappropriate', 'scam', 'duplicate', 'other'
  )),
  description text not null check (length(trim(description)) between 10 and 2000),
  status text not null default 'open' check (status in ('open', 'investigating', 'resolved', 'dismissed')),
  resolution_notes text,
  resolved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  unique (club_id, reporter_id)
);
create index club_reports_queue_idx on public.club_reports (status, created_at desc);

create table public.club_audit_log (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  submission_id uuid references public.club_verification_submissions(id) on delete set null,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  previous_status text,
  new_status text,
  reason text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index club_audit_club_idx on public.club_audit_log (club_id, created_at desc);

alter table public.notifications alter column university_id drop not null;

create or replace function public.can_review_club(_university uuid, _college uuid default null)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select auth.uid() is not null and (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    or exists (
      select 1 from public.role_assignments ra
      where ra.user_id = auth.uid()
        and (
          (ra.role = 'university_admin'::public.app_role and (ra.university_id is null or ra.university_id = _university))
          or (ra.role = 'college_admin'::public.app_role and (ra.college_id is null or ra.college_id = _college))
          or (ra.role = 'dept_moderator'::public.app_role and (ra.university_id is null or ra.university_id = _university))
        )
    )
  );
$$;
revoke all on function public.can_review_club(uuid, uuid) from public, anon;
grant execute on function public.can_review_club(uuid, uuid) to authenticated;

create or replace function public.is_safe_club_link(_platform text, _url text)
returns boolean
language plpgsql immutable
set search_path = public
as $$
declare
  host text;
begin
  if _url is null or length(_url) > 2048 or _url !~* '^https://' then
    return false;
  end if;
  host := lower(substring(_url from '^https://([^/:?#]+)'));
  if host is null or host = '' or host ~ '(^|\.)(localhost|local|internal)$'
    or host ~ '^(127\.|10\.|192\.168\.|169\.254\.|0\.)' then
    return false;
  end if;
  return case _platform
    when 'instagram' then host = 'instagram.com' or host = 'www.instagram.com'
    when 'whatsapp' then host in ('chat.whatsapp.com', 'wa.me', 'whatsapp.com', 'www.whatsapp.com')
    when 'discord' then host in ('discord.gg', 'discord.com', 'www.discord.com')
    when 'website' then true
    when 'registration' then true
    when 'other' then true
    else false
  end;
end;
$$;
revoke all on function public.is_safe_club_link(text, text) from public, anon, authenticated;
grant execute on function public.is_safe_club_link(text, text) to authenticated;

create or replace function public.submit_club_application(_application_id uuid, _payload jsonb)
returns uuid
language plpgsql security definer
set search_path = public
as $$
declare
  applicant uuid := auth.uid();
  club_id uuid;
  uni_id uuid := nullif(_payload #>> '{club,university_id}', '')::uuid;
  college uuid := nullif(_payload #>> '{club,college_id}', '')::uuid;
  poster text := _payload #>> '{evidence,poster_path}';
  id_image text := _payload #>> '{evidence,college_id_path}';
  events text[] := array(select jsonb_array_elements_text(_payload #> '{evidence,event_photo_paths}'));
  link jsonb;
  selected_platform text;
  selected_url text;
begin
  if applicant is null then raise exception 'Authentication required'; end if;
  if _payload #>> '{club,authorized}' is distinct from 'true' then
    raise exception 'You must confirm that you are authorized to represent this club';
  end if;
  if _payload #>> '{evidence,id_consent}' is distinct from 'true' then
    raise exception 'Consent to organizer ID verification is required';
  end if;
  if college is null and (uni_id is null or not exists (select 1 from public.universities where id = uni_id)) then
    raise exception 'Choose a valid college or university';
  end if;
  if college is not null and not exists (
    select 1 from public.colleges where id = college and university_id is not distinct from uni_id
  ) then raise exception 'The selected college does not belong to this university'; end if;
  if poster not like applicant::text || '/' || _application_id::text || '/%'
     or id_image not like applicant::text || '/' || _application_id::text || '/%'
     or cardinality(events) not between 0 and 5
     or exists (
       select 1 from unnest(events) as paths(path)
       where path not like applicant::text || '/' || _application_id::text || '/%'
     ) then
    raise exception 'Evidence files are missing or do not belong to this application';
  end if;
  if cardinality(events) = 0 and length(trim(coalesce(_payload #>> '{evidence,applicant_notes}', ''))) < 10 then
    raise exception 'Faculty coordinator confirmation is required when no event photo is available';
  end if;
  if not exists (
      select 1 from storage.objects where bucket_id = 'club-verification-private' and name = poster
    ) or not exists (
      select 1 from storage.objects where bucket_id = 'club-verification-private' and name = id_image
    ) or exists (
      select 1 from unnest(events) as paths(path)
      where not exists (
        select 1 from storage.objects where bucket_id = 'club-verification-private' and name = path
      )
    ) then
    raise exception 'One or more uploaded evidence files could not be found';
  end if;
  if length(trim(coalesce(_payload #>> '{club,name}', ''))) not between 2 and 100
     or length(trim(coalesce(_payload #>> '{club,description}', ''))) not between 20 and 4000 then
    raise exception 'Club name or description is invalid';
  end if;
  if exists (
    select 1 from public.clubs c
    where lower(c.name) = lower(trim(_payload #>> '{club,name}'))
      and c.university_id = uni_id
      and c.college_id is not distinct from college
  ) then raise exception 'A club with this name is already listed for this institution'; end if;

  insert into public.clubs (
    owner_id, name, slug, description, university_id, college_id, category,
    established_year, organizer_name, organizer_role, public_contact_email,
    eligibility_type, eligibility_details
  ) values (
    applicant, trim(_payload #>> '{club,name}'),
    trim(both '-' from regexp_replace(lower(trim(_payload #>> '{club,name}')), '[^a-z0-9]+', '-', 'g')) || '-' || substr(_application_id::text, 1, 8),
    trim(_payload #>> '{club,description}'), uni_id, college,
    _payload #>> '{club,category}',
    nullif(_payload #>> '{club,established_year}', '')::integer,
    trim(_payload #>> '{club,organizer_name}'), trim(_payload #>> '{club,organizer_role}'),
    nullif(trim(_payload #>> '{club,public_contact_email}'), ''),
    _payload #>> '{club,eligibility_type}', nullif(trim(_payload #>> '{club,eligibility_details}'), '')
  ) returning id into club_id;

  insert into public.club_verification_submissions (
    id, club_id, applicant_id, poster_path, event_photo_paths, college_id_path,
    applicant_notes, status
  ) values (
    _application_id, club_id, applicant, poster, events, id_image,
    nullif(_payload #>> '{evidence,applicant_notes}', ''), 'pending'
  );

  for link in select value from jsonb_array_elements(coalesce(_payload -> 'links', '[]'::jsonb))
  loop
    selected_platform := link ->> 'platform';
    selected_url := trim(link ->> 'url');
    if selected_url is not null and selected_url <> '' then
      if not public.is_safe_club_link(selected_platform, selected_url) then
        raise exception 'Invalid or unsafe URL for platform %', selected_platform;
      end if;
      insert into public.club_links (club_id, platform, url) values (club_id, selected_platform, selected_url);
    end if;
  end loop;

  insert into public.club_audit_log (club_id, submission_id, actor_id, action, new_status)
  values (club_id, _application_id, applicant, 'submitted', 'pending');
  return club_id;
end;
$$;
revoke all on function public.submit_club_application(uuid, jsonb) from public, anon;
grant execute on function public.submit_club_application(uuid, jsonb) to authenticated;

create or replace function public.resubmit_club_application(_submission_id uuid, _payload jsonb)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  applicant uuid := auth.uid();
  sub public.club_verification_submissions%rowtype;
  club public.clubs%rowtype;
  poster text := _payload #>> '{evidence,poster_path}';
  id_image text := _payload #>> '{evidence,college_id_path}';
  events text[] := array(select jsonb_array_elements_text(_payload #> '{evidence,event_photo_paths}'));
  link jsonb;
  selected_platform text;
  selected_url text;
begin
  if applicant is null then raise exception 'Authentication required'; end if;
  select * into sub from public.club_verification_submissions where id = _submission_id for update;
  if not found or sub.applicant_id <> applicant or sub.status <> 'more_info' then
    raise exception 'This application is not available for resubmission';
  end if;
  if _payload #>> '{club,authorized}' is distinct from 'true'
     or _payload #>> '{evidence,id_consent}' is distinct from 'true' then
    raise exception 'Authorization and document consent are required for resubmission';
  end if;
  select * into club from public.clubs where id = sub.club_id for update;
  if nullif(_payload #>> '{club,university_id}', '')::uuid is distinct from club.university_id
     or nullif(_payload #>> '{club,college_id}', '')::uuid is distinct from club.college_id then
    raise exception 'An application cannot be resubmitted for a different institution';
  end if;
  if length(trim(coalesce(_payload #>> '{club,name}', ''))) not between 2 and 100
     or length(trim(coalesce(_payload #>> '{club,description}', ''))) not between 20 and 4000 then
    raise exception 'Club name or description is invalid';
  end if;
  if poster not like applicant::text || '/' || _submission_id::text || '/%'
     or id_image not like applicant::text || '/' || _submission_id::text || '/%'
     or cardinality(events) not between 0 and 5
     or exists (
       select 1 from unnest(events) as paths(path)
       where path not like applicant::text || '/' || _submission_id::text || '/%'
     ) then
    raise exception 'Evidence files are missing or do not belong to this application';
  end if;
  if cardinality(events) = 0 and length(trim(coalesce(_payload #>> '{evidence,applicant_notes}', ''))) < 10 then
    raise exception 'Faculty coordinator confirmation is required when no event photo is available';
  end if;
  if not exists (select 1 from storage.objects where bucket_id = 'club-verification-private' and name = poster)
     or not exists (select 1 from storage.objects where bucket_id = 'club-verification-private' and name = id_image)
     or exists (
       select 1 from unnest(events) p
       where not exists (select 1 from storage.objects where bucket_id = 'club-verification-private' and name = p)
     ) then
    raise exception 'One or more uploaded evidence files could not be found';
  end if;

  update public.clubs set
    name = trim(_payload #>> '{club,name}'),
    description = trim(_payload #>> '{club,description}'),
    category = _payload #>> '{club,category}',
    established_year = nullif(_payload #>> '{club,established_year}', '')::integer,
    organizer_name = trim(_payload #>> '{club,organizer_name}'),
    organizer_role = trim(_payload #>> '{club,organizer_role}'),
    public_contact_email = nullif(trim(_payload #>> '{club,public_contact_email}'), ''),
    eligibility_type = _payload #>> '{club,eligibility_type}',
    eligibility_details = nullif(trim(_payload #>> '{club,eligibility_details}'), '')
  where id = club.id;
  update public.club_verification_submissions set
    poster_path = poster,
    event_photo_paths = events,
    college_id_path = id_image,
    applicant_notes = nullif(trim(_payload #>> '{evidence,applicant_notes}'), ''),
    status = 'pending',
    applicant_feedback = null,
    reviewer_id = null,
    reviewed_at = null
  where id = sub.id;
  delete from public.club_links where club_id = club.id;
  for link in select value from jsonb_array_elements(coalesce(_payload -> 'links', '[]'::jsonb))
  loop
    selected_platform := link ->> 'platform';
    selected_url := trim(link ->> 'url');
    if selected_url is not null and selected_url <> '' then
      if not public.is_safe_club_link(selected_platform, selected_url) then
        raise exception 'Invalid or unsafe URL for platform %', selected_platform;
      end if;
      insert into public.club_links (club_id, platform, url) values (club.id, selected_platform, selected_url);
    end if;
  end loop;
  insert into public.club_audit_log (club_id, submission_id, actor_id, action, previous_status, new_status)
  values (club.id, sub.id, applicant, 'resubmitted', 'more_info', 'pending');
  insert into public.notifications (user_id, university_id, title, body)
  values (applicant, club.university_id, 'Club application resubmitted', 'Your updated application is back in the verification queue.');
end;
$$;
revoke all on function public.resubmit_club_application(uuid, jsonb) from public, anon;
grant execute on function public.resubmit_club_application(uuid, jsonb) to authenticated;

create or replace function public.review_club_link(_link_id uuid, _decision text, _reason text default null)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  link public.club_links%rowtype;
  club public.clubs%rowtype;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into link from public.club_links where id = _link_id for update;
  if not found then raise exception 'Club link not found'; end if;
  select * into club from public.clubs where id = link.club_id for update;
  if not public.can_review_club(club.university_id, club.college_id) then
    raise exception 'You are not authorized to review this link';
  end if;
  if _decision not in ('approved', 'blocked') then raise exception 'Invalid link decision'; end if;
  if _decision = 'approved' and not public.is_safe_club_link(link.platform, link.url) then
    raise exception 'This URL did not pass HTTPS and platform host validation';
  end if;
  if _decision = 'blocked' and length(trim(coalesce(_reason, ''))) < 5 then
    raise exception 'A reason is required to block a link';
  end if;
  update public.club_links
  set review_status = _decision, reviewer_id = auth.uid(), reviewed_at = now()
  where id = link.id;
  insert into public.club_audit_log (
    club_id, submission_id, actor_id, action, reason, metadata
  ) values (
    club.id,
    (select s.id from public.club_verification_submissions s where s.club_id = club.id order by s.created_at desc limit 1),
    auth.uid(),
    case when _decision = 'blocked' then 'link_blocked' else 'link_approved' end,
    nullif(trim(_reason), ''),
    jsonb_build_object('platform', link.platform, 'url', link.url)
  );
end;
$$;
revoke all on function public.review_club_link(uuid, text, text) from public, anon;
grant execute on function public.review_club_link(uuid, text, text) to authenticated;

create or replace function public.review_club_report(_report_id uuid, _decision text, _notes text default null)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  report public.club_reports%rowtype;
  club public.clubs%rowtype;
  previous text;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into report from public.club_reports where id = _report_id for update;
  if not found then raise exception 'Club report not found'; end if;
  select * into club from public.clubs where id = report.club_id for update;
  if not public.can_review_club(club.university_id, club.college_id) then
    raise exception 'You are not authorized to review this report';
  end if;
  if _decision not in ('investigating', 'resolved', 'dismissed', 'suspended') then
    raise exception 'Invalid report decision';
  end if;
  if _decision in ('resolved', 'dismissed', 'suspended') and length(trim(coalesce(_notes, ''))) < 5 then
    raise exception 'A resolution reason of at least five characters is required';
  end if;
  if _decision = 'suspended' and club.status <> 'approved' then
    raise exception 'Only an approved club can be suspended';
  end if;
  if report.status in ('resolved', 'dismissed') then raise exception 'This report is already closed'; end if;
  previous := club.status;
  if _decision = 'suspended' then
    update public.clubs set status = 'suspended' where id = club.id;
    club.status := 'suspended';
    update public.club_verification_submissions
    set status = 'suspended', reviewer_id = auth.uid(), reviewed_at = now(), applicant_feedback = trim(_notes)
    where club_id = club.id and status = 'approved';
    update public.club_links
    set review_status = 'blocked', reviewer_id = auth.uid(), reviewed_at = now()
    where club_id = club.id and review_status = 'approved';
    insert into public.notifications (user_id, university_id, title, body)
    values (club.owner_id, club.university_id, 'Your club has been suspended', trim(_notes));
  end if;
  update public.club_reports
  set status = case
        when _decision = 'investigating' then 'investigating'
        when _decision = 'dismissed' then 'dismissed'
        else 'resolved'
      end,
      resolution_notes = nullif(trim(_notes), ''),
      resolved_by = case when _decision in ('resolved', 'dismissed', 'suspended') then auth.uid() else resolved_by end,
      resolved_at = case when _decision in ('resolved', 'dismissed', 'suspended') then now() else resolved_at end
  where id = report.id;
  insert into public.club_audit_log (
    club_id, submission_id, actor_id, action, previous_status, new_status, reason, metadata
  ) values (
    club.id, null, auth.uid(), 'report_' || _decision, previous, club.status,
    nullif(trim(_notes), ''), jsonb_build_object('report_id', report.id, 'report_reason', report.reason)
  );
end;
$$;
revoke all on function public.review_club_report(uuid, text, text) from public, anon;
grant execute on function public.review_club_report(uuid, text, text) to authenticated;

create or replace function public.review_club_application(
  _submission_id uuid, _decision text, _reason text default null, _internal_note text default null
)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  sub public.club_verification_submissions%rowtype;
  club public.clubs%rowtype;
  previous text;
  notification_title text;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into sub from public.club_verification_submissions where id = _submission_id for update;
  if not found then raise exception 'Application not found'; end if;
  select * into club from public.clubs where id = sub.club_id for update;
  if not public.can_review_club(club.university_id, club.college_id) then
    raise exception 'You are not authorized to review this application';
  end if;
  if _decision not in ('under_review', 'more_info', 'approved', 'rejected', 'suspended') then
    raise exception 'Invalid review decision';
  end if;
  if _decision in ('more_info', 'rejected', 'suspended') and length(trim(coalesce(_reason, ''))) < 5 then
    raise exception 'A reason is required for this decision';
  end if;
  if _decision = 'suspended' and club.status <> 'approved' then
    raise exception 'Only an approved club can be suspended';
  end if;
  if _decision in ('approved', 'rejected', 'more_info') and sub.status not in ('pending', 'under_review', 'more_info') then
    raise exception 'This application is no longer reviewable';
  end if;
  if _decision = 'approved' then
    if not exists (
        select 1 from storage.objects where bucket_id = 'club-verification-private' and name = sub.poster_path
      ) or not exists (
        select 1 from storage.objects where bucket_id = 'club-verification-private' and name = sub.college_id_path
      ) or exists (
        select 1 from unnest(sub.event_photo_paths) as paths(path)
        where not exists (
          select 1 from storage.objects where bucket_id = 'club-verification-private' and name = path
        )
      ) then
      raise exception 'Required verification evidence is no longer available';
    end if;
  end if;

  previous := sub.status;
  update public.club_verification_submissions
  set status = _decision, reviewer_id = auth.uid(), reviewed_at = now(),
      applicant_feedback = case when _decision in ('more_info', 'rejected', 'suspended') then trim(_reason) else applicant_feedback end
  where id = _submission_id;

  if _decision = 'approved' then
    update public.clubs set status = 'approved', verified_at = now(), verified_by = auth.uid() where id = club.id;
  elsif _decision = 'suspended' then
    update public.clubs set status = 'suspended' where id = club.id;
    update public.club_links
    set review_status = 'blocked', reviewer_id = auth.uid(), reviewed_at = now()
    where club_id = club.id and review_status = 'approved';
  elsif _decision in ('rejected', 'more_info') then
    update public.clubs set status = 'pending', verified_at = null, verified_by = null where id = club.id;
  end if;

  insert into public.club_audit_log (club_id, submission_id, actor_id, action, previous_status, new_status, reason, metadata)
  values (club.id, sub.id, auth.uid(), _decision, previous, _decision, nullif(trim(_reason), ''),
    jsonb_build_object('internal_note', nullif(trim(_internal_note), '')));

  notification_title := case _decision
    when 'approved' then 'Club application approved'
    when 'rejected' then 'Club application rejected'
    when 'more_info' then 'More information requested for your club'
    when 'suspended' then 'Your club has been suspended'
    else 'Your club application is under review'
  end;
  insert into public.notifications (user_id, university_id, title, body)
  values (sub.applicant_id, club.university_id, notification_title, coalesce(nullif(trim(_reason), ''), 'There is an update to your CampOne club application.'));
end;
$$;
revoke all on function public.review_club_application(uuid, text, text, text) from public, anon;
grant execute on function public.review_club_application(uuid, text, text, text) to authenticated;

alter table public.clubs enable row level security;
alter table public.club_verification_submissions enable row level security;
alter table public.club_links enable row level security;
alter table public.club_follows enable row level security;
alter table public.club_reports enable row level security;
alter table public.club_audit_log enable row level security;

revoke select on public.clubs from anon, authenticated;
grant select (
  id, name, slug, description, university_id, college_id, category, established_year,
  organizer_name, organizer_role, public_contact_email, eligibility_type,
  eligibility_details, status, verified_at, created_at, updated_at
) on public.clubs to anon, authenticated;
grant select on public.club_links to anon, authenticated;
grant select, delete on public.club_follows to authenticated;
grant select, insert on public.club_reports to authenticated;
revoke insert on public.club_follows, public.club_reports from authenticated;
grant insert (club_id, user_id) on public.club_follows to authenticated;
grant insert (club_id, reporter_id, reason, description) on public.club_reports to authenticated;
grant select on public.club_verification_submissions, public.club_audit_log to authenticated;
grant all on public.clubs, public.club_verification_submissions, public.club_links,
  public.club_follows, public.club_reports, public.club_audit_log to service_role;

create policy "public read approved clubs" on public.clubs for select to anon, authenticated
using (status = 'approved');
create policy "applicants read own clubs" on public.clubs for select to authenticated
using (owner_id = auth.uid());
create policy "reviewers read all clubs" on public.clubs for select to authenticated
using (public.can_review_club(university_id, college_id));
create policy "applicants read own submissions" on public.club_verification_submissions for select to authenticated
using (applicant_id = auth.uid());
create policy "reviewers read submissions" on public.club_verification_submissions for select to authenticated
using (exists (
  select 1 from public.clubs c where c.id = club_id and public.can_review_club(c.university_id, c.college_id)
));
create policy "public read approved club links" on public.club_links for select to anon, authenticated
using (review_status = 'approved' and exists (
  select 1 from public.clubs c where c.id = club_id and c.status = 'approved'
));
create policy "applicants read own club links" on public.club_links for select to authenticated
using (exists (
  select 1 from public.clubs c where c.id = club_id and c.owner_id = auth.uid()
));
create policy "reviewers read club links" on public.club_links for select to authenticated
using (exists (
  select 1 from public.clubs c where c.id = club_id and public.can_review_club(c.university_id, c.college_id)
));
create policy "users read own club follows" on public.club_follows for select to authenticated using (user_id = auth.uid());
create policy "users follow approved clubs" on public.club_follows for insert to authenticated
with check (user_id = auth.uid() and exists (select 1 from public.clubs c where c.id = club_id and c.status = 'approved'));
create policy "users unfollow own clubs" on public.club_follows for delete to authenticated using (user_id = auth.uid());
create policy "users read own club reports" on public.club_reports for select to authenticated using (reporter_id = auth.uid());
create policy "users report approved clubs" on public.club_reports for insert to authenticated
with check (reporter_id = auth.uid() and exists (select 1 from public.clubs c where c.id = club_id and c.status = 'approved'));
create policy "reviewers read club reports" on public.club_reports for select to authenticated
using (exists (
  select 1 from public.clubs c where c.id = club_id and public.can_review_club(c.university_id, c.college_id)
));
create policy "reviewers read club audit" on public.club_audit_log for select to authenticated
using (exists (
  select 1 from public.clubs c where c.id = club_id and public.can_review_club(c.university_id, c.college_id)
));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('club-verification-private', 'club-verification-private', false, 8388608,
  array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

create policy "applicants upload own club evidence" on storage.objects for insert to authenticated
with check (
  bucket_id = 'club-verification-private'
  and (storage.foldername(name))[1] = auth.uid()::text
);
create policy "applicants read own club evidence" on storage.objects for select to authenticated
using (
  bucket_id = 'club-verification-private'
  and (storage.foldername(name))[1] = auth.uid()::text
);
create policy "applicants delete own club evidence" on storage.objects for delete to authenticated
using (
  bucket_id = 'club-verification-private'
  and (storage.foldername(name))[1] = auth.uid()::text
  and not exists (
    select 1 from public.club_verification_submissions s
    where s.applicant_id = auth.uid()
      and (s.poster_path = name or s.college_id_path = name or name = any(s.event_photo_paths))
  )
);
create policy "reviewers read submitted club evidence" on storage.objects for select to authenticated
using (
  bucket_id = 'club-verification-private'
  and exists (
    select 1 from public.club_verification_submissions s
    join public.clubs c on c.id = s.club_id
    where public.can_review_club(c.university_id, c.college_id)
      and (
        s.poster_path = name or s.college_id_path = name or name = any(s.event_photo_paths)
      )
  )
);
