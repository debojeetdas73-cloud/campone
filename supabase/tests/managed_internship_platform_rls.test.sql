BEGIN;

SELECT plan(19);

CREATE TEMP TABLE internship_cleanup_test_baseline ON COMMIT DROP AS
SELECT count(*)::integer AS row_count FROM public.internship_cleanup_runs;

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'authenticated', 'authenticated', 'managed-student-a@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('22222222-2222-4222-8222-222222222222', 'authenticated', 'authenticated', 'managed-student-b@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('33333333-3333-4333-8333-333333333333', 'authenticated', 'authenticated', 'managed-admin@example.test', '', now(), '{}'::jsonb, '{}'::jsonb);

INSERT INTO public.user_roles (user_id, role)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'student'::public.app_role),
  ('22222222-2222-4222-8222-222222222222', 'student'::public.app_role),
  ('33333333-3333-4333-8333-333333333333', 'admin'::public.app_role)
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.universities (id, name, slug)
VALUES
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'University A', 'managed-university-a'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'University B', 'managed-university-b');

INSERT INTO public.colleges (id, university_id, name, slug)
VALUES
  ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'College A', 'managed-college-a'),
  ('dddddddd-dddd-4ddd-8ddd-dddddddddddd', 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'College B', 'managed-college-b');

INSERT INTO public.profiles (user_id, full_name, university_id, college_id)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'Student A', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'cccccccc-cccc-4ccc-8ccc-cccccccccccc'),
  ('22222222-2222-4222-8222-222222222222', 'Student B', 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'dddddddd-dddd-4ddd-8ddd-dddddddddddd');

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
SELECT set_config('request.jwt.claim.role', 'authenticated', true);

INSERT INTO public.internship_sources (
  id, name, website_url, category, verification_status, is_active, created_by
)
VALUES (
  'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
  'Verified Research Portal',
  'https://portal.example.test',
  'research',
  'verified',
  true,
  '33333333-3333-4333-8333-333333333333'
);

INSERT INTO public.internship_listings (
  id, source_id, title, organisation_name, description, category,
  application_url, source_url, application_deadline, status,
  verification_status, created_by
)
VALUES
  (
    'f1111111-1111-4111-8111-111111111111',
    'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    'Research Systems Internship',
    'Research Institute',
    'Research systems and engineering opportunity.',
    'research',
    'https://portal.example.test/apply-current',
    'https://portal.example.test/notice-current',
    (now() AT TIME ZONE 'Asia/Kolkata')::date,
    'active',
    'verified',
    '33333333-3333-4333-8333-333333333333'
  ),
  (
    'f2222222-2222-4222-8222-222222222222',
    'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    'Expired Published Internship',
    'Research Institute',
    'Previously published record with an expired deadline.',
    'research',
    'https://portal.example.test/apply-expired',
    'https://portal.example.test/notice-expired',
    (now() AT TIME ZONE 'Asia/Kolkata')::date - 1,
    'active',
    'verified',
    '33333333-3333-4333-8333-333333333333'
  ),
  (
    'f3333333-3333-4333-8333-333333333333',
    'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    'Expired Draft Internship',
    'Research Institute',
    'Expired draft retained for administrator review.',
    'research',
    'https://portal.example.test/apply-draft',
    'https://portal.example.test/notice-draft',
    (now() AT TIME ZONE 'Asia/Kolkata')::date - 1,
    'draft',
    'pending',
    '33333333-3333-4333-8333-333333333333'
  ),
  (
    'f4444444-4444-4444-8444-444444444444',
    'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',
    'Pending Verification Internship',
    'Research Institute',
    'Unverified draft used to test publish restrictions.',
    'research',
    'https://portal.example.test/apply-pending',
    'https://portal.example.test/notice-pending',
    (now() AT TIME ZONE 'Asia/Kolkata')::date + 30,
    'draft',
    'pending',
    '33333333-3333-4333-8333-333333333333'
  );

SELECT is(
  (SELECT verification_status FROM public.internship_listings WHERE id = 'f1111111-1111-4111-8111-111111111111'),
  'verified',
  'administrator can create a verified opportunity'
);
SELECT is(
  (SELECT verified_by FROM public.internship_listings WHERE id = 'f1111111-1111-4111-8111-111111111111'),
  '33333333-3333-4333-8333-333333333333'::uuid,
  'verification actor is recorded by the database'
);
SELECT throws_ok(
  $$UPDATE public.internship_listings SET status = 'active' WHERE id = 'f4444444-4444-4444-8444-444444444444'$$,
  'P0001',
  'Only verified opportunities can be published',
  'unverified opportunity cannot be published'
);
UPDATE public.internship_listings
SET description = 'Updated after admin review.',
    verification_status = 'verified'
WHERE id = 'f4444444-4444-4444-8444-444444444444';
UPDATE public.internship_listings
SET status = 'active'
WHERE id = 'f4444444-4444-4444-8444-444444444444';
SELECT is(
  (SELECT status FROM public.internship_listings WHERE id = 'f4444444-4444-4444-8444-444444444444'),
  'active',
  'verified opportunity can be edited and published'
);
SELECT ok(
  (SELECT published_at IS NOT NULL FROM public.internship_listings WHERE id = 'f4444444-4444-4444-8444-444444444444'),
  'publication timestamp is recorded'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
SELECT set_config('request.jwt.claim.role', 'authenticated', true);

SELECT is(
  (SELECT count(*)::integer FROM public.internship_listings WHERE id = 'f1111111-1111-4111-8111-111111111111'),
  1,
  'student from the first university can read a global active listing'
);
SELECT is(
  (SELECT count(*)::integer FROM public.internship_sources WHERE id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'),
  1,
  'student can read the active verified source'
);
SELECT is(
  (SELECT count(*)::integer FROM public.search_managed_internships(p_search => 'research systems')),
  1,
  'student search returns matching active opportunities'
);
SELECT is(
  (SELECT count(*)::integer FROM public.internship_listings WHERE id = 'f2222222-2222-4222-8222-222222222222'),
  0,
  'expired published opportunity is hidden before cleanup'
);
SELECT throws_ok(
  $$INSERT INTO public.internship_listings (
    title, organisation_name, description, category, application_url, source_url,
    application_deadline, status, verification_status
  ) VALUES (
    'Student submission', 'Organisation', 'Not allowed', 'research',
    'https://portal.example.test/student-apply',
    'https://portal.example.test/student-source',
    (now() AT TIME ZONE 'Asia/Kolkata')::date + 30, 'draft', 'pending'
  )$$,
  '42501',
  'new row violates row-level security policy for table "internship_listings"',
  'student cannot create a national listing'
);
SELECT is(
  (WITH changed AS (
    UPDATE public.internship_listings
    SET description = 'Student edit'
    WHERE id = 'f1111111-1111-4111-8111-111111111111'
    RETURNING id
  ) SELECT count(*)::integer FROM changed),
  0,
  'student cannot edit a national listing'
);
SELECT is(
  (WITH removed AS (
    DELETE FROM public.internship_listings
    WHERE id = 'f1111111-1111-4111-8111-111111111111'
    RETURNING id
  ) SELECT count(*)::integer FROM removed),
  0,
  'student cannot delete a national listing'
);
SELECT throws_ok(
  $$INSERT INTO public.internships (posted_by, university_id, title, company) VALUES (
    '11111111-1111-4111-8111-111111111111',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Legacy student post',
    'Organisation'
  )$$,
  '42501',
  'new row violates row-level security policy for table "internships"',
  'student cannot create a listing in the legacy table either'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
SELECT set_config('request.jwt.claim.role', 'authenticated', true);
SELECT is(
  (SELECT count(*)::integer FROM public.internship_listings WHERE id = 'f1111111-1111-4111-8111-111111111111'),
  1,
  'student from a different university and college sees the same national listing'
);

RESET ROLE;
SET LOCAL ROLE service_role;
SELECT set_config('request.jwt.claim.sub', '', true);
SELECT set_config('request.jwt.claim.role', 'service_role', true);
SELECT is(
  public.cleanup_expired_internship_listings(),
  1,
  'cleanup permanently deletes the expired published listing'
);
SELECT is(
  (SELECT count(*)::integer FROM public.internship_sources WHERE id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'),
  1,
  'cleanup preserves its source portal'
);
SELECT is(
  (SELECT count(*)::integer FROM public.internship_listings WHERE id = 'f3333333-3333-4333-8333-333333333333'),
  1,
  'cleanup retains expired drafts that were never published'
);
SELECT is(
  public.cleanup_expired_internship_listings(),
  0,
  'repeated cleanup is safe and idempotent'
);
SELECT is(
  (
    (SELECT count(*)::integer FROM public.internship_cleanup_runs)
    - (SELECT row_count FROM internship_cleanup_test_baseline)
  ),
  2,
  'each cleanup execution records its deleted-row count'
);

SELECT * FROM finish();
ROLLBACK;
