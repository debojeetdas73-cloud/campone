alter table public.club_verification_submissions
  add column submission_type text not null default 'application'
    check (submission_type in ('application', 'edit')),
  add column proposed_changes jsonb,
  add constraint club_submission_proposal_check
    check (
      (submission_type = 'application' and proposed_changes is null)
      or (submission_type = 'edit' and proposed_changes is not null)
    );

create or replace function public.resubmit_club_application(_submission_id uuid, _payload jsonb)
returns void
language plpgsql
security definer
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
  if not found or sub.applicant_id <> applicant or sub.status <> 'more_info'
     or sub.submission_type <> 'application' then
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

create or replace function public.submit_club_edit(
  _club_id uuid,
  _base_submission_id uuid,
  _submission_id uuid,
  _payload jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  applicant uuid := auth.uid();
  club public.clubs%rowtype;
  base_submission public.club_verification_submissions%rowtype;
  edit_submission public.club_verification_submissions%rowtype;
  new_submission_id uuid;
  poster text := _payload #>> '{evidence,poster_path}';
  id_image text := _payload #>> '{evidence,college_id_path}';
  events text[] := array(select jsonb_array_elements_text(_payload #> '{evidence,event_photo_paths}'));
  link jsonb;
  selected_platform text;
  selected_url text;
begin
  if applicant is null then raise exception 'Authentication required'; end if;

  select * into club from public.clubs
  where id = _club_id and owner_id = applicant
  for update;
  if not found or club.status <> 'approved' then
    raise exception 'Only the owner of an approved club can submit listing edits';
  end if;

  select * into edit_submission
  from public.club_verification_submissions
  where id = _submission_id and club_id = _club_id and applicant_id = applicant
    and submission_type = 'edit' and status = 'more_info'
  for update;
  new_submission_id := coalesce(edit_submission.id, gen_random_uuid());

  if exists (
    select 1 from public.club_verification_submissions
    where club_id = club.id and id <> _submission_id
      and status in ('draft', 'pending', 'under_review', 'more_info')
  ) then
    raise exception 'An application for this club is already awaiting review';
  end if;

  select * into base_submission
  from public.club_verification_submissions
  where club_id = club.id and applicant_id = applicant and status = 'approved'
  order by reviewed_at desc nulls last, created_at desc
  limit 1;
  if not found or base_submission.id <> _base_submission_id then
    raise exception 'The approved club application changed. Reload the page and try again';
  end if;

  if _payload #>> '{club,authorized}' is distinct from 'true'
     or _payload #>> '{evidence,id_consent}' is distinct from 'true' then
    raise exception 'Authorization and document consent are required';
  end if;
  if nullif(_payload #>> '{club,university_id}', '')::uuid is distinct from club.university_id
     or nullif(_payload #>> '{club,college_id}', '')::uuid is distinct from club.college_id then
    raise exception 'A listing edit cannot change the club institution';
  end if;
  if length(trim(coalesce(_payload #>> '{club,name}', ''))) not between 2 and 100
     or length(trim(coalesce(_payload #>> '{club,description}', ''))) not between 20 and 4000
     or length(trim(coalesce(_payload #>> '{club,organizer_name}', ''))) not between 2 and 100
     or length(trim(coalesce(_payload #>> '{club,organizer_role}', ''))) not between 2 and 100
     or (
       nullif(trim(_payload #>> '{club,public_contact_email}'), '') is not null
       and trim(_payload #>> '{club,public_contact_email}') !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
     )
     or (
       nullif(_payload #>> '{club,established_year}', '') is not null
       and (
         _payload #>> '{club,established_year}' !~ '^[0-9]{4}$'
         or (_payload #>> '{club,established_year}')::integer not between 1800 and 2100
       )
     )
     or _payload #>> '{club,category}' not in (
       'Technical & Coding', 'Robotics & Engineering', 'Cultural & Music',
       'Arts & Photography', 'Sports & Fitness', 'Entrepreneurship',
       'Social Service', 'Academic & Research', 'Literature & Debate', 'Other'
     )
     or _payload #>> '{club,eligibility_type}' not in (
       'everyone', 'any_college', 'institution', 'selected_institutions', 'application'
     ) then
    raise exception 'Club details are invalid';
  end if;
  if exists (
    select 1 from public.clubs c
    where c.id <> club.id
      and lower(c.name) = lower(trim(_payload #>> '{club,name}'))
      and c.university_id = club.university_id
      and c.college_id is not distinct from club.college_id
  ) then
    raise exception 'A club with this name is already listed for this institution';
  end if;
  if poster is null or id_image is null
     or cardinality(events) not between 0 and 5
     or (poster not like applicant::text || '/' || _submission_id::text || '/%'
       and poster <> base_submission.poster_path
       and poster is distinct from edit_submission.poster_path)
     or (id_image not like applicant::text || '/' || _submission_id::text || '/%'
       and id_image <> base_submission.college_id_path
       and id_image is distinct from edit_submission.college_id_path)
     or exists (
       select 1 from unnest(events) as paths(path)
       where path not like applicant::text || '/' || _submission_id::text || '/%'
         and not coalesce(path = any(base_submission.event_photo_paths), false)
         and not coalesce(path = any(edit_submission.event_photo_paths), false)
     ) then
    raise exception 'Evidence files are missing or do not belong to this edit';
  end if;
  if cardinality(events) = 0 and length(trim(coalesce(_payload #>> '{evidence,applicant_notes}', ''))) < 10 then
    raise exception 'Faculty coordinator confirmation is required when no event photo is available';
  end if;
  if not exists (select 1 from storage.objects where bucket_id = 'club-verification-private' and name = poster)
     or not exists (select 1 from storage.objects where bucket_id = 'club-verification-private' and name = id_image)
     or exists (
       select 1 from unnest(events) as paths(path)
       where not exists (
         select 1 from storage.objects where bucket_id = 'club-verification-private' and name = path
       )
     ) then
    raise exception 'One or more evidence files could not be found';
  end if;
  if jsonb_typeof(coalesce(_payload -> 'links', '[]'::jsonb)) <> 'array' then
    raise exception 'Links must be provided as a list';
  end if;
  for link in select value from jsonb_array_elements(coalesce(_payload -> 'links', '[]'::jsonb))
  loop
    selected_platform := link ->> 'platform';
    selected_url := trim(link ->> 'url');
    if selected_url is null or selected_url = ''
       or not public.is_safe_club_link(selected_platform, selected_url) then
      raise exception 'Invalid or unsafe URL for platform %', selected_platform;
    end if;
  end loop;

  if edit_submission.id is not null then
    update public.club_verification_submissions set
      poster_path = poster,
      event_photo_paths = events,
      college_id_path = id_image,
      applicant_notes = nullif(trim(_payload #>> '{evidence,applicant_notes}'), ''),
      status = 'pending',
      reviewer_id = null,
      reviewed_at = null,
      applicant_feedback = null,
      proposed_changes = jsonb_build_object(
        'club', _payload -> 'club',
        'links', coalesce(_payload -> 'links', '[]'::jsonb)
      )
    where id = edit_submission.id;
  else
    insert into public.club_verification_submissions (
      id, club_id, applicant_id, poster_path, event_photo_paths, college_id_path,
      applicant_notes, status, submission_type, proposed_changes
    ) values (
      new_submission_id, club.id, applicant, poster, events, id_image,
      nullif(trim(_payload #>> '{evidence,applicant_notes}'), ''), 'pending', 'edit',
      jsonb_build_object(
        'club', _payload -> 'club',
        'links', coalesce(_payload -> 'links', '[]'::jsonb)
      )
    );
  end if;

  insert into public.club_audit_log (
    club_id, submission_id, actor_id, action, previous_status, new_status, metadata
  ) values (
    club.id, new_submission_id, applicant, 'edit_submitted',
    coalesce(edit_submission.status, 'approved'), 'pending',
    jsonb_build_object('submission_type', 'edit')
  );
  insert into public.notifications (user_id, university_id, title, body)
  values (
    applicant, club.university_id, 'Club listing edit submitted',
    'Your proposed club listing changes are awaiting verification. The current listing remains unchanged until approval.'
  );
  return new_submission_id;
end;
$$;

revoke all on function public.submit_club_edit(uuid, uuid, uuid, jsonb) from public, anon;
grant execute on function public.submit_club_edit(uuid, uuid, uuid, jsonb) to authenticated;

create or replace function public.review_club_application(
  _submission_id uuid, _decision text, _reason text default null, _internal_note text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  sub public.club_verification_submissions%rowtype;
  club public.clubs%rowtype;
  proposed_club jsonb;
  proposed_link jsonb;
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
    if sub.submission_type = 'edit' then
      if club.status <> 'approved' then
        raise exception 'The club must remain approved before listing edits can be applied';
      end if;
      proposed_club := sub.proposed_changes -> 'club';
      if proposed_club is null or jsonb_typeof(proposed_club) <> 'object'
         or jsonb_typeof(sub.proposed_changes -> 'links') <> 'array' then
        raise exception 'The proposed club edits are incomplete';
      end if;
      for proposed_link in select value from jsonb_array_elements(sub.proposed_changes -> 'links')
      loop
        if not public.is_safe_club_link(proposed_link ->> 'platform', proposed_link ->> 'url') then
          raise exception 'A proposed club link is invalid or unsafe';
        end if;
      end loop;
    end if;
  end if;

  previous := sub.status;
  update public.club_verification_submissions
  set status = _decision, reviewer_id = auth.uid(), reviewed_at = now(),
      applicant_feedback = case when _decision in ('more_info', 'rejected', 'suspended') then trim(_reason) else applicant_feedback end
  where id = _submission_id;

  if _decision = 'approved' and sub.submission_type = 'edit' then
    update public.clubs set
      name = trim(proposed_club ->> 'name'),
      description = trim(proposed_club ->> 'description'),
      category = proposed_club ->> 'category',
      established_year = nullif(proposed_club ->> 'established_year', '')::integer,
      organizer_name = trim(proposed_club ->> 'organizer_name'),
      organizer_role = trim(proposed_club ->> 'organizer_role'),
      public_contact_email = nullif(trim(proposed_club ->> 'public_contact_email'), ''),
      eligibility_type = proposed_club ->> 'eligibility_type',
      eligibility_details = nullif(trim(proposed_club ->> 'eligibility_details'), ''),
      verified_at = now(),
      verified_by = auth.uid()
    where id = club.id;

    update public.club_links
    set review_status = 'blocked', reviewer_id = auth.uid(), reviewed_at = now()
    where club_id = club.id and review_status <> 'blocked';
    for proposed_link in select value from jsonb_array_elements(sub.proposed_changes -> 'links')
    loop
      insert into public.club_links (club_id, platform, url)
      values (club.id, proposed_link ->> 'platform', trim(proposed_link ->> 'url'));
    end loop;
  elsif _decision = 'approved' then
    update public.clubs set status = 'approved', verified_at = now(), verified_by = auth.uid() where id = club.id;
  elsif _decision = 'suspended' then
    update public.clubs set status = 'suspended' where id = club.id;
    update public.club_links
    set review_status = 'blocked', reviewer_id = auth.uid(), reviewed_at = now()
    where club_id = club.id and review_status = 'approved';
  elsif _decision in ('rejected', 'more_info') and sub.submission_type <> 'edit' then
    update public.clubs set status = 'pending', verified_at = null, verified_by = null where id = club.id;
  end if;

  insert into public.club_audit_log (club_id, submission_id, actor_id, action, previous_status, new_status, reason, metadata)
  values (club.id, sub.id, auth.uid(), _decision, previous, _decision, nullif(trim(_reason), ''),
    jsonb_build_object('internal_note', nullif(trim(_internal_note), ''), 'submission_type', sub.submission_type));

  notification_title := case _decision
    when 'approved' then case when sub.submission_type = 'edit' then 'Club listing edits approved' else 'Club application approved' end
    when 'rejected' then case when sub.submission_type = 'edit' then 'Club listing edits declined' else 'Club application rejected' end
    when 'more_info' then 'More information requested for your club'
    when 'suspended' then 'Your club has been suspended'
    else 'Your club application is under review'
  end;
  insert into public.notifications (user_id, university_id, title, body)
  values (
    sub.applicant_id,
    club.university_id,
    notification_title,
    coalesce(nullif(trim(_reason), ''),
      case when sub.submission_type = 'edit'
        then 'There is an update to your proposed club listing changes.'
        else 'There is an update to your CampOne club application.'
      end)
  );
end;
$$;

revoke all on function public.review_club_application(uuid, text, text, text) from public, anon;
grant execute on function public.review_club_application(uuid, text, text, text) to authenticated;
