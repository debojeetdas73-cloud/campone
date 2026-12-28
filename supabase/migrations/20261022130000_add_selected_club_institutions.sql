alter table public.clubs
  add column eligibility_institution_ids uuid[] not null default '{}';

grant select (eligibility_institution_ids) on public.clubs to anon, authenticated;

create or replace function public.valid_club_eligibility_institutions(_ids uuid[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    cardinality(_ids) between 1 and 50
    and not exists (
      select 1
      from unnest(_ids) as selected(id)
      where not exists (select 1 from public.colleges c where c.id = selected.id)
        and not exists (select 1 from public.universities u where u.id = selected.id)
    ),
    false
  );
$$;

revoke all on function public.valid_club_eligibility_institutions(uuid[]) from public, anon, authenticated;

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
      and case c.eligibility_type
        when 'institution' then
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
        when 'selected_institutions' then
          auth.uid() is not null
          and cardinality(c.eligibility_institution_ids) > 0
          and exists (
            select 1
            from public.profiles p
            where p.user_id = auth.uid()
              and (
                p.college_id = any(c.eligibility_institution_ids)
                or p.university_id = any(c.eligibility_institution_ids)
                or exists (
                  select 1
                  from public.colleges member_college
                  where member_college.id = p.college_id
                    and member_college.university_id = any(c.eligibility_institution_ids)
                )
              )
          )
        else true
      end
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

create or replace function public.submit_club_application(_application_id uuid, _payload jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  applicant uuid := auth.uid();
  club_id uuid;
  uni_id uuid := nullif(_payload #>> '{club,university_id}', '')::uuid;
  college uuid := nullif(_payload #>> '{club,college_id}', '')::uuid;
  selected_ids uuid[] := array(
    select jsonb_array_elements_text(
      coalesce(_payload #> '{club,eligibility_institution_ids}', '[]'::jsonb)
    )::uuid
  );
  poster text := _payload #>> '{evidence,poster_path}';
  id_image text := _payload #>> '{evidence,college_id_path}';
  events text[] := array(
    select jsonb_array_elements_text(_payload #> '{evidence,event_photo_paths}')
  );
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
  if college is null and (
    uni_id is null or not exists (select 1 from public.universities where id = uni_id)
  ) then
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
  if _payload #>> '{club,eligibility_type}' not in (
    'everyone', 'any_college', 'institution', 'selected_institutions', 'application'
  ) then raise exception 'Choose a valid eligibility option'; end if;
  if _payload #>> '{club,eligibility_type}' = 'selected_institutions' then
    if not public.valid_club_eligibility_institutions(selected_ids) then
      raise exception 'Select between 1 and 50 valid colleges or universities';
    end if;
  elsif cardinality(selected_ids) > 0 then
    raise exception 'Institution targets can only be set for selected-institutions eligibility';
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
    eligibility_type, eligibility_institution_ids, eligibility_details
  ) values (
    applicant, trim(_payload #>> '{club,name}'),
    trim(both '-' from regexp_replace(lower(trim(_payload #>> '{club,name}')), '[^a-z0-9]+', '-', 'g')) || '-' || substr(_application_id::text, 1, 8),
    trim(_payload #>> '{club,description}'), uni_id, college,
    _payload #>> '{club,category}',
    nullif(_payload #>> '{club,established_year}', '')::integer,
    trim(_payload #>> '{club,organizer_name}'), trim(_payload #>> '{club,organizer_role}'),
    nullif(trim(_payload #>> '{club,public_contact_email}'), ''),
    _payload #>> '{club,eligibility_type}',
    case when _payload #>> '{club,eligibility_type}' = 'selected_institutions'
      then selected_ids else '{}'::uuid[] end,
    nullif(trim(_payload #>> '{club,eligibility_details}'), '')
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
language plpgsql
security definer
set search_path = public
as $$
declare
  applicant uuid := auth.uid();
  sub public.club_verification_submissions%rowtype;
  club public.clubs%rowtype;
  selected_ids uuid[] := array(
    select jsonb_array_elements_text(
      coalesce(_payload #> '{club,eligibility_institution_ids}', '[]'::jsonb)
    )::uuid
  );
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
  if _payload #>> '{club,eligibility_type}' not in (
    'everyone', 'any_college', 'institution', 'selected_institutions', 'application'
  ) then raise exception 'Choose a valid eligibility option'; end if;
  if _payload #>> '{club,eligibility_type}' = 'selected_institutions' then
    if not public.valid_club_eligibility_institutions(selected_ids) then
      raise exception 'Select between 1 and 50 valid colleges or universities';
    end if;
  elsif cardinality(selected_ids) > 0 then
    raise exception 'Institution targets can only be set for selected-institutions eligibility';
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
    eligibility_institution_ids = case
      when _payload #>> '{club,eligibility_type}' = 'selected_institutions'
        then selected_ids else '{}'::uuid[] end,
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

create or replace function public.validate_club_edit_eligibility_targets()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  proposed_club jsonb;
  selected_ids uuid[];
begin
  if new.submission_type <> 'edit' then return new; end if;
  proposed_club := new.proposed_changes -> 'club';
  if proposed_club is null or jsonb_typeof(proposed_club) <> 'object' then
    raise exception 'The proposed club edit is incomplete';
  end if;
  selected_ids := array(
    select jsonb_array_elements_text(
      coalesce(proposed_club -> 'eligibility_institution_ids', '[]'::jsonb)
    )::uuid
  );
  if proposed_club ->> 'eligibility_type' = 'selected_institutions' then
    if not public.valid_club_eligibility_institutions(selected_ids) then
      raise exception 'Select between 1 and 50 valid colleges or universities';
    end if;
  elsif cardinality(selected_ids) > 0 then
    raise exception 'Institution targets can only be set for selected-institutions eligibility';
  end if;
  return new;
end;
$$;

create trigger club_edit_eligibility_targets_valid
before insert or update of proposed_changes, submission_type
on public.club_verification_submissions
for each row execute function public.validate_club_edit_eligibility_targets();

create or replace function public.apply_approved_club_edit_eligibility_targets()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  proposed_club jsonb;
  selected_ids uuid[];
  club_record public.clubs%rowtype;
begin
  if new.submission_type <> 'edit'
     or new.status <> 'approved'
     or old.status = 'approved'
     or new.reviewer_id is null then
    return new;
  end if;
  select * into club_record from public.clubs where id = new.club_id;
  if not found or not public.can_review_club(club_record.university_id, club_record.college_id) then
    raise exception 'Only an authorized reviewer can approve listing eligibility changes';
  end if;
  proposed_club := new.proposed_changes -> 'club';
  selected_ids := array(
    select jsonb_array_elements_text(
      coalesce(proposed_club -> 'eligibility_institution_ids', '[]'::jsonb)
    )::uuid
  );
  if proposed_club ->> 'eligibility_type' = 'selected_institutions'
     and not public.valid_club_eligibility_institutions(selected_ids) then
    raise exception 'Approved listing contains invalid institution targets';
  end if;
  update public.clubs
  set eligibility_institution_ids = case
    when proposed_club ->> 'eligibility_type' = 'selected_institutions'
      then selected_ids else '{}'::uuid[] end
  where id = new.club_id;
  return new;
end;
$$;

create trigger apply_approved_club_edit_eligibility_targets
after update of status
on public.club_verification_submissions
for each row execute function public.apply_approved_club_edit_eligibility_targets();
