
# CampOne — v1 (Core MVP)

You picked "Core MVP first" on TanStack Start (existing stack), Cloud White palette, Sora + Manrope, sidebar layout. I'll show 3 rendered design directions before building.

## Scope in v1

- Auth (email/password + Google) with a `profiles` table
- University → Department → Semester selection flow after sign-in
- Dashboard: welcome card, university cover, counts for every module (0 shown, never hidden)
- **Notes** (upload, list, view, edit-own, delete-own) — free only in v1
- **PYQ** (upload, list, view by subject/year, edit-own)
- **Exam Routine** (view any dept, edit only own dept)
- **CGPA Calculator** (SGPA + CGPA + credits, PDF export)
- Notification bell (schema + basic list; realtime wiring deferred)
- Admin panel: manage Universities, Departments, Semesters, Subjects (bare-bones)
- Cloud White light theme + dark mode toggle, sidebar nav, responsive
- Strict data isolation: every read is scoped to the user's `university_id` via RLS

## Explicitly out of scope for v1 (later iterations)

Internships, Marketplace, Sell/Buy Books, Lost & Found, Events, Downloads, University Links, Project Ideas, Chat, UPI payments/paid notes, cropper, camera capture, PWA/offline, full realtime, advanced admin analytics, department moderators. The dashboard shows "0" cards for these so the layout matches the final product.

## Fix the broken build first

Async build failed because `@supabase/supabase-js` isn't installed. First step of build mode: `bun add @supabase/supabase-js`.

## Design step (before I write app code)

1. Generate 3 rendered design directions locked to Cloud White + Sora/Manrope + sidebar, varying composition/density/hierarchy. Reference: the OFSPACE screenshot (calendar/schedule feel, right-rail mini-calendar, soft cards).
2. You pick one. I implement composition + tokens verbatim from the pick.

## Data model (Supabase)

Tables (all in `public`, all RLS-enabled, all with GRANTs, plus `created_at`/`updated_at` + update trigger):

- `universities` (name, slug, cover_url, logo_url, website, address, description)
- `departments` (university_id, name, code)
- `semesters` (department_id, number)  — 1..N per dept
- `subjects` (department_id, semester_id, name, code)
- `profiles` (user_id PK→auth.users, full_name, avatar_url, university_id, department_id, semester_id, email)
- `user_roles` (user_id, role: 'admin' | 'student') — separate table + `has_role()` SECURITY DEFINER function
- `notes` (uploader_id, university_id, department_id, semester_id, subject_id, title, description, pdf_url, is_free)
- `pyqs` (uploader_id, university_id, department_id, semester_id, subject_id, year, pdf_url)
- `exam_routines` (uploader_id, university_id, department_id, semester_id, title, start_date, end_date, payload jsonb)
- `notifications` (user_id, university_id, title, body, read_at)

Storage buckets: `notes-pdfs`, `pyq-pdfs`, `university-assets` (private for PDFs, public for university cover/logo).

## RLS isolation rules

For every content table (`notes`, `pyqs`, `exam_routines`, `notifications`):
- SELECT: `university_id = (select university_id from profiles where user_id = auth.uid())`
- INSERT: same, plus `uploader_id = auth.uid()`
- UPDATE/DELETE: `uploader_id = auth.uid()` OR `has_role(auth.uid(), 'admin')`
- `exam_routines` UPDATE additionally requires matching `department_id` of the caller (or admin)

Reference tables (`universities`, `departments`, `semesters`, `subjects`) are readable by any authenticated user (needed for the selection flow), writable only by admin. Anonymous access disabled everywhere.

## Server surface

- Auth-required list/get queries via `createServerFn` + `requireSupabaseAuth`, using `context.supabase` so RLS scopes naturally.
- No edge functions. No paid-notes flow in v1.
- Uploads use signed URLs from a server fn (validates size/mimetype).

## Routes

```text
/                              Landing (hero, features, CTA)
/auth                          Sign in / Sign up (email + Google)
/auth/callback                 OAuth return
/onboarding                    University → Department → Semester (post-signup)
/_authenticated/dashboard      Dashboard
/_authenticated/notes          List + upload + detail modal
/_authenticated/pyq            List + upload + detail
/_authenticated/exam-routine   View any dept; edit own dept
/_authenticated/cgpa           Calculator + PDF export
/_authenticated/profile        Profile + settings (theme toggle here)
/_authenticated/admin          Admin panel (universities/departments/semesters/subjects)
```

Protected routes live under `_authenticated/` (integration-managed gate). Google OAuth via `lovable.auth.signInWithOAuth('google', …)` — I'll also call `supabase--configure_social_auth` in the same turn.

## SEO / head

Distinct `head()` on `/`, `/auth`, and each public route. `og:image` only on leaves that have real hero art.

## Order of work in build mode

1. Install `@supabase/supabase-js`, verify build passes.
2. Run migration: create all tables + roles + GRANTs + RLS + policies + storage buckets.
3. Configure Google auth.
4. Generate 3 design directions → you pick.
5. Design tokens into `src/styles.css` (Cloud White, Sora/Manrope via `<link>` in `__root.tsx`, `@theme` tokens, dark-mode `@custom-variant`).
6. Landing + auth pages.
7. Onboarding flow.
8. Sidebar shell + dashboard.
9. Notes → PYQ → Exam Routine → CGPA.
10. Admin panel.
11. Verify: build, typecheck, a Playwright smoke pass on sign-in → onboarding → dashboard.

## What I need from you to start

- Approve this plan.
- Seed data: give me 1–2 university names + a couple of departments + a few subjects per semester so onboarding isn't empty. If you skip this, I'll seed "Dibrugarh University" and "Tezpur University" with CSE/ME/EE, semesters 1–8, and placeholder subjects.
- For Google login to actually work end-to-end, you'll need to add credentials in the Supabase dashboard after I enable the provider — I'll link you.
