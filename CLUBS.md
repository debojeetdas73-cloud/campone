# CampOne Clubs setup

## Database and storage

Apply `supabase/migrations/20261020125000_create_clubs_verification.sql` through the project's normal Supabase migration workflow. It creates the clubs, verification submission, link, follow, report, and audit tables; RLS policies; the `club-verification-private` private Storage bucket; and the submission/review RPCs.

The migration uses the existing `universities`, `colleges`, `profiles`, `user_roles`, `role_assignments`, and `notifications` tables. It does not require a service-role key in the browser. Review and submission changes are performed through security-definer functions that validate the authenticated caller.

The bucket accepts JPEG, PNG, and WebP objects up to 8 MiB. Evidence is private. Upload object names must be organized under the authenticated user's ID. Reviewer signed URLs expire after 60 seconds.

Apply the later club-link access and referral migrations in timestamp order as well. Authenticated students can opt in to share their name and external-link visits with the club owner. The dashboard reports these as referrals, not verified external memberships; referral rows are private and can only be read through an owner-scoped database function.

Apply `20261022123500_enforce_club_institution_visibility.sql` and then `20261022130000_add_selected_club_institutions.sql` after the other club migrations. RLS enforces “This institution only” against the exact club institution. “Selected institutions” is limited to students whose college or university is selected, including students at colleges within a selected university. Selected targets are validated on submission and applied to public listings only when an edit is approved.

## Reviewer assignment

Use the existing CampOne Admin role-management screen to assign a reviewer. Do not expose role assignment to regular users.

- `admin` can review all club applications.
- `university_admin` and `dept_moderator` can review within their assigned university scope.
- `college_admin` can review within their assigned college scope.

These roles already exist in CampOne. This feature does not introduce a new role or a client-side role-grant flow. The database checks reviewer scope independently of the frontend.

## Sensitive document retention

The database migration does not implement a scheduled purge because no retention duration or existing scheduled-job facility was identified in the project. The operator must publish the applicable retention duration and configure a trusted scheduled deletion of `college_id_path` objects after the review/appeal period. Keep the submission and audit metadata when deleting an ID object. Never make this bucket public.

## Routes

- `/clubs` — approved club discovery
- `/clubs/:clubId` — public approved club details
- `/clubs/apply` — authenticated verification application
- `/clubs/my-applications` — authenticated organizer status view
- `/admin/club-verification` — authenticated reviewer queue; database scope checks are authoritative

## Current workflow limitations

The workflow supports application submission, organizer resubmission after a `more_info` decision, review, approval, rejection, suspension, per-link approval/blocking, and report resolution. External platforms do not report membership to CampOne, so link referrals do not prove that a student joined. Public club media, automated sensitive-document retention, byte-level image content inspection, and upload progress reporting still require implementation. Report creation is limited to one report per user per club.

There is no configured email provider, automated test suite, or separate test database in this repository. Notifications use the existing in-app notification table. Apply and verify the migration in a non-production Supabase project before production rollout.
