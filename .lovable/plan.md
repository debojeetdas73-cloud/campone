
# Phase 3 Build Plan

## 1. Colleges under Universities (+ independent colleges)

**Database migration**
- New table `colleges` with `university_id UUID NULL` (nullable = independent college), `name`, `slug`, `code`, `logo_url`, `is_independent BOOL`.
- Add `college_id UUID NULL` to: `profiles`, `departments`, `notes`, `pyqs`, `exam_routines`, `marketplace_items`, `lost_found`, `projects`, `internships`, `downloads`, `university_links`, `role_assignments`.
- New helper `public.current_college_id()` (SECURITY INVOKER) returning profile's college.
- Update RLS: content visible when `university_id` matches OR (independent) `college_id` matches. Edit still restricted to owner / scoped moderator / university_admin.
- Grants + policies per public-schema rules.

## 2. Auth / Login page — linked dropdowns

- `src/routes/auth.tsx`: on sign-up, show University dropdown → filters College dropdown (colleges where `university_id = selected` + independent colleges shown only when "Independent" chosen). Both saved to `raw_user_meta_data`.
- Update `handle_new_user` trigger to persist `university_id` and `college_id` onto `profiles`.
- Onboarding page (`onboarding.tsx`): same cascading + department picker filtered by college.

## 3. Admin Panel

Rewrite `src/routes/_authenticated/admin.tsx` tabs:

**Metadata tab (with cascading + Edit)**
- Universities: list + create + **edit** + delete.
- Colleges: pick university (or "Independent") → list colleges under it → create/edit/delete.
- Departments: pick university → pick college → list/create/edit/delete.
- Semesters: pick university → college → department → list/create/edit/delete. (Fixes the empty "Choose department" screen in the reference image.)
- Subjects: pick university → college → department → semester → list/create/edit/delete.
- Every picker uses a **searchable Combobox** (shadcn `Command` inside `Popover`) so long lists are filterable.

**Roles tab — fix grant action**
- Diagnose current failure (likely missing `college_id` column now required, or missing insert grant / RLS). Wire form to `role_assignments` insert with proper `university_id` / `college_id` / `department_id` scope; show toast + refresh list on success; surface Supabase error text on failure.
- Add revoke (delete) button per assignment.
- Keep the permission preview cards.

**University Links tab** — add Edit alongside existing create/delete.

**Content Moderation tab (new)**
- For `university_admin` of the current university: paginated tables listing notes, pyqs, exam routines, marketplace items, lost & found, projects, internships, downloads across all departments in their scope. Each row: view / edit / delete. RLS policies updated so university_admin can update/delete any row in their university.

## 4. Cascading + searchable pickers everywhere

Create reusable `<SearchableSelect>` (Command + Popover) and use it in: admin panel, onboarding, notes/pyq/exam-routine department filters, attendance checker subject picker. Replaces every long native `<Select>` of departments/subjects/colleges.

## 5. Marketplace & Lost-and-Found image uploads

- Create private storage bucket `marketplace-images` and `lost-found-images` (via bucket tool).
- Add `image_url` column already exists on both — wire an `<ImageUploader>` component using existing avatar-style flow: file input → client-side resize/crop to max 1600px via canvas → upload to bucket → store path → display via signed URL.
- Card layouts updated so image fits with `object-cover aspect-[4/3]` and lightbox on click.

## 6. Attendance Checker (new module)

**DB**
- `attendance_subjects` (per user): `user_id`, `name`, `target_percent` default 75.
- `attendance_records`: `subject_id`, `date`, `status` ('present'|'absent'|'cancelled').
- Grants + RLS scoped to `auth.uid()`, updated_at triggers.

**UI** `src/routes/_authenticated/attendance.tsx`
- Add subject (name + target %); list of subjects with current %, classes attended/total, "classes you can skip / must attend to reach target" computation.
- Per subject: mark Present / Absent / Cancelled for today; history table with edit/delete on each record; edit/delete on the subject itself.
- No department field (per request).

Add to `src/components/app-sidebar.tsx` under Academic section.

## 7. Sidebar & housekeeping

- Add Attendance link.
- Ensure all existing links still map to their pages.

## Technical details

- `SearchableSelect`: props `{ options: {value,label}[], value, onChange, placeholder, searchPlaceholder }`. Uses `cmdk` via shadcn Command; already in deps.
- Image resize helper `src/lib/image.ts`: `resizeImage(file, maxDim=1600, quality=0.85): Promise<Blob>` using OffscreenCanvas fallback to HTMLCanvasElement.
- RLS pattern for university_admin override:
  `USING (has_scoped_role(auth.uid(), 'university_admin', university_id, NULL) OR <existing predicate>)` on UPDATE/DELETE for each moderated table.
- Onboarding trigger: `handle_new_user` reads `raw_user_meta_data->>'university_id'` and `->>'college_id'` if present, else leaves null for onboarding flow to fill.
- Independent colleges: `is_independent = true AND university_id IS NULL`. RLS visibility uses `COALESCE(university_id, college_id_of_viewer_university)` logic — content is scoped by whichever the profile has set.

## Migration order

1. `colleges` table + `college_id` columns + backfill nulls + `current_college_id()` + updated RLS + role_assignments college scope.
2. `attendance_subjects` + `attendance_records`.
3. Buckets `marketplace-images`, `lost-found-images` (via storage tool).

## Out of scope for this phase

- Payments, events module, real notifications beyond current bell, mobile-native tweaks beyond responsive Tailwind.

Reply "go" to implement, or tell me what to trim/change.
