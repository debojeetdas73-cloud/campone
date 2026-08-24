# Backlog Tracker

A new section where a student records exams they still have to clear, sees which semester/year each belongs to, and gets reminded before the re-exam date.

## What the student sees

- New sidebar item **Backlogs** (Academic group), plus a small "Upcoming backlog exams" card on the Dashboard.
- Page layout:
  - Header stats: total backlogs, pending, cleared.
  - "Add backlog" dialog with only 4 fields: Subject, Semester / Year, Status (Pending / Cleared), Re-exam date (optional).
  - Grouped list by semester, newest first. Each row shows subject, semester badge, status pill, re-exam date and a countdown ("in 6 days", "overdue").
  - Edit and delete on each row; one-tap "Mark cleared".
- Subject can be picked from the student's department subjects (searchable dropdown) or typed free-text, so backlogs from earlier semesters are always enterable.

## Reminders

- **In-app:** the Notification bell gets an entry per backlog when the re-exam date is 7 days away, 1 day away, and on the day. Dashboard card lists anything due in the next 30 days.
- **Email:** the same reminders sent by email once per milestone. This needs a sender domain configured for the project first (Project Settings → Domains / email setup). If no domain is set up yet, the in-app reminders ship now and the email step turns on right after the domain is verified.

## Privacy

Backlogs are private to the student who created them — nobody else, including admins, can see them.

## Technical notes

- Migration: `public.backlogs` (`user_id`, `subject_id` nullable, `subject_name`, `semester_label`, `status` text default `pending`, `exam_date` date nullable, timestamps + `tg_set_updated_at` trigger). GRANTs for `authenticated`/`service_role`, RLS enabled, single `FOR ALL` policy on `auth.uid() = user_id`.
- Migration: `public.backlog_reminders` (`backlog_id`, `user_id`, `milestone` text, `sent_at`) with a unique constraint on (`backlog_id`, `milestone`) so a reminder fires only once per milestone; same owner-scoped RLS.
- New route `src/routes/_authenticated/backlogs.tsx` using TanStack Query + the browser Supabase client, matching the existing attendance page structure and `SearchableSelect` for the subject picker.
- Reminder dispatch: a server route `src/routes/api/public/backlog-reminders.ts` that scans due backlogs, inserts `notifications` rows, sends email via the project's email sender, and records rows in `backlog_reminders`. It verifies a shared secret header; scheduled by pg_cron against the stable dev/prod URL. Notification insert works today; the email call is added behind the domain check.
- Sidebar entry in `src/components/app-sidebar.tsx`; dashboard card in `src/routes/_authenticated/dashboard.tsx`.
- Route `head()` with title/description for the new page.
