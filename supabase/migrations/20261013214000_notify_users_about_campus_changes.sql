create index if not exists notifications_user_created_idx
on public.notifications (user_id, created_at desc);

create or replace function public.notify_campus_users_of_content_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  source_row jsonb;
  old_row jsonb;
  source_university_id uuid;
  notification_university_id uuid;
  source_department_id uuid;
  source_college_id uuid;
  actor_id uuid;
  item_title text;
  notification_title text;
  action_text text;
begin
  if tg_op = 'DELETE' then
    source_row := to_jsonb(old);
    action_text := 'Removed';
  else
    source_row := to_jsonb(new);
    if tg_op = 'UPDATE' then
      old_row := to_jsonb(old);
      if (source_row - array['created_at', 'updated_at'])
         is not distinct from (old_row - array['created_at', 'updated_at']) then
        return new;
      end if;
      action_text := 'Updated';
    else
      action_text := 'New';
    end if;
  end if;

  source_university_id := nullif(source_row->>'university_id', '')::uuid;
  source_department_id := nullif(source_row->>'department_id', '')::uuid;
  source_college_id := nullif(source_row->>'college_id', '')::uuid;
  actor_id := nullif(coalesce(
    source_row->>'created_by',
    source_row->>'uploader_id',
    source_row->>'owner_id',
    source_row->>'posted_by',
    source_row->>'added_by',
    source_row->>'seller_id',
    source_row->>'reporter_id'
  ), '')::uuid;
  item_title := coalesce(nullif(source_row->>'title', ''), 'a campus update');

  case tg_table_name
    when 'notices' then
      select d.university_id
      into notification_university_id
      from public.departments d
      where d.id = source_department_id;
      notification_title := case action_text
        when 'New' then 'New department notice'
        when 'Removed' then 'Department notice removed'
        else 'Department notice updated'
      end;
    when 'exam_routines' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New exam routine'
        when 'Removed' then 'Exam routine removed'
        else 'Exam routine updated'
      end;
    when 'events' then
      notification_university_id := source_university_id;
      if notification_university_id is null and source_college_id is not null then
        select c.university_id
        into notification_university_id
        from public.colleges c
        where c.id = source_college_id;
      end if;
      notification_title := case action_text
        when 'New' then 'New campus event'
        when 'Removed' then 'Campus event removed'
        else 'Campus event updated'
      end;
    when 'notes' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New study notes'
        when 'Removed' then 'Study notes removed'
        else 'Study notes updated'
      end;
    when 'pyqs' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New past paper'
        when 'Removed' then 'Past paper removed'
        else 'Past paper updated'
      end;
    when 'projects' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New student project'
        when 'Removed' then 'Student project removed'
        else 'Student project updated'
      end;
    when 'internships' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New internship'
        when 'Removed' then 'Internship removed'
        else 'Internship updated'
      end;
    when 'marketplace_items' then
      notification_university_id := source_university_id;
      if lower(coalesce(source_row->>'category', '')) in ('book', 'books') then
        notification_title := case action_text
          when 'New' then 'New book listing'
          when 'Removed' then 'Book listing removed'
          else 'Book listing updated'
        end;
      else
        notification_title := case action_text
          when 'New' then 'New marketplace listing'
          when 'Removed' then 'Marketplace listing removed'
          else 'Marketplace listing updated'
        end;
      end if;
    when 'lost_found' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New lost-and-found report'
        when 'Removed' then 'Lost-and-found report removed'
        else 'Lost-and-found report updated'
      end;
    when 'downloads' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New campus resource'
        when 'Removed' then 'Campus resource removed'
        else 'Campus resource updated'
      end;
    when 'university_links' then
      notification_university_id := source_university_id;
      notification_title := case action_text
        when 'New' then 'New university link'
        when 'Removed' then 'University link removed'
        else 'University link updated'
      end;
  end case;

  if notification_university_id is null then
    if tg_op = 'DELETE' then
      return old;
    end if;
    return new;
  end if;

  insert into public.notifications (user_id, university_id, title, body)
  select
    p.user_id,
    notification_university_id,
    notification_title,
    action_text || ': ' || item_title
  from public.profiles p
  where p.user_id is distinct from actor_id
    and (
      case tg_table_name
        when 'notices' then p.department_id = source_department_id
        when 'exam_routines' then p.department_id = source_department_id
        when 'events' then
          (source_university_id is not null and p.university_id = source_university_id)
          or (source_college_id is not null and p.college_id = source_college_id)
        else p.university_id = notification_university_id
      end
    );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

revoke all on function public.notify_campus_users_of_content_change() from public;

drop trigger if exists notifications_from_notices on public.notices;
create trigger notifications_from_notices
after insert or update or delete on public.notices
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_exam_routines on public.exam_routines;
create trigger notifications_from_exam_routines
after insert or update or delete on public.exam_routines
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_events on public.events;
create trigger notifications_from_events
after insert or update or delete on public.events
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_notes on public.notes;
create trigger notifications_from_notes
after insert or update or delete on public.notes
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_pyqs on public.pyqs;
create trigger notifications_from_pyqs
after insert or update or delete on public.pyqs
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_projects on public.projects;
create trigger notifications_from_projects
after insert or update or delete on public.projects
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_internships on public.internships;
create trigger notifications_from_internships
after insert or update or delete on public.internships
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_marketplace_items on public.marketplace_items;
create trigger notifications_from_marketplace_items
after insert or update or delete on public.marketplace_items
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_lost_found on public.lost_found;
create trigger notifications_from_lost_found
after insert or update or delete on public.lost_found
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_downloads on public.downloads;
create trigger notifications_from_downloads
after insert or update or delete on public.downloads
for each row execute function public.notify_campus_users_of_content_change();

drop trigger if exists notifications_from_university_links on public.university_links;
create trigger notifications_from_university_links
after insert or update or delete on public.university_links
for each row execute function public.notify_campus_users_of_content_change();
