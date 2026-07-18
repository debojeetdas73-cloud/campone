# CampOne Phase 2 — Build Plan

Based on your answers: full CRUD for all 5 new modules, cross-department viewing (owner-only edit), 3 new roles, header-only notification bell, plus admin-managed university/college links.

## 1. Database migration (single migration)

New enum values on `app_role`: `dept_moderator`, `university_admin`, `content_contributor` (keeps existing `student`, `admin`).

New tables (all with per-university RLS, `created_at`/`updated_at`, GRANTs):
- `role_assignments` — user_id, role, university_id (nullable), department_id (nullable), granted_by.
- `projects` — title, description, tech_stack[], github_url, demo_url, owner_id, university_id, department_id, cover_url.
- `internships` — title, company, location, stipend, apply_url, deadline, description, posted_by, university_id.
- `marketplace_items` — title, description, price, category, condition, images[], seller_id, status, university_id.
- `lost_found` — type (lost/found), title, description, location, contact, image_url, status, reporter_id, university_id.
- `downloads` — title, description, category, file_url, file_size, uploader_id, university_id, department_id.
- `university_links` — university_id, title, url, category (portal / library / results / academic / other), icon, description, added_by. Admin-managed; visible to all users of that university.

Extend `notes`/`pyqs` RLS: SELECT for any row in caller's university; UPDATE/DELETE only for owner OR dept_moderator OR university_admin OR super admin.

## 2. Role management UI (`/admin/roles`)

- Search user by email → shows current roles as chips.
- Assign dialog: pick role; if `dept_moderator` pick department; if `university_admin` pick university.
- Live permissions-preview panel.
- Revoke button per assignment.

Backed by `role_assignments` and a new `has_scoped_role(user, role, uni, dept)` SECURITY DEFINER function used in RLS.

## 3. University links management (`/admin/links`)

- Admin & university_admin only.
- Table of links per university with add/edit/delete.
- Fields: title, URL (validated), category, optional description, icon (lucide name).
- Public read within university on the dashboard as a "University Portal" card grid with clickable link tiles.

## 4. Sidebar & new routes

Sidebar: Dashboard, Notes, PYQ, Exam Routine, Projects, Internships, Marketplace, Lost & Found, Downloads, University Links, CGPA, Profile, Admin. Notifications sidebar item removed.

Each new module: list with cards + filters + search, create dialog, owner edit, delete for owner + moderator. New storage buckets: `project-assets`, `marketplace-images`, `lost-found-images`, `downloads-files`.

## 5. Redesigned pages

- **Exam Routine** (sample 1): week grid Mon–Sun × 09:00–18:00, color-coded exam blocks, week nav, mini month calendar right rail, exam-syllabus cards below.
- **Profile** (sample 2): two-column dark layout — left avatar card with Camera / Gallery upload tiles, right form (Full name, Roll, Semester, Bio, Save).
- **CGPA Counter** (sample 3): large "Current CGPA 0.00" hero card left, semesters list right with empty-state numeral, Semester/SGPA/Credits inputs stacked below hero.

## 6. Cross-department viewing (Notes / PYQ / Exam Routine)

- Department dropdown (default = own dept, options = all depts in user's university).
- Shows all rows for selected dept. Edit/Delete render only when owner or moderator/admin.
- Row cards show uploader name + department badge.

## 7. Header search + notification bell

- Command-palette search (`⌘K` / click): parallel queries across notes, pyqs, subjects, projects, internships, downloads, university_links in the user's university, grouped results, navigation on select.
- Bell popover: recent unread notifications, mark-as-read on click, realtime subscription, unread badge. No separate page.

## Technical notes

- All new tables: `GRANT SELECT,INSERT,UPDATE,DELETE ... TO authenticated`, `GRANT ALL ... TO service_role`, RLS enabled, policies via `current_university_id()` + owner check + `has_role` / `has_scoped_role`.
- `university_links` write policies: only `admin` or `university_admin` for that university.
- Storage buckets private; signed URLs on read.
- Bell uses realtime channel on `notifications` filtered by `user_id`.
- Framer Motion kept minimal (list stagger + card hover).

## Out of scope for this pass

- Payments / paid notes.
- Email/push notifications (only in-app bell).
- Moderator approval queues (direct delete; approval workflow deferred).

Shall I proceed?
