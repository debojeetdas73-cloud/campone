begin;

select plan(19);

-- Fixed UUIDs keep this fixture readable. The whole test rolls back.
insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
values
  ('11111111-1111-4111-8111-111111111111', 'authenticated', 'authenticated', 'business-a@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('22222222-2222-4222-8222-222222222222', 'authenticated', 'authenticated', 'business-b@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('33333333-3333-4333-8333-333333333333', 'authenticated', 'authenticated', 'business-admin@example.test', '', now(), '{}'::jsonb, '{}'::jsonb),
  ('44444444-4444-4444-8444-444444444444', 'authenticated', 'authenticated', 'business-public@example.test', '', now(), '{}'::jsonb, '{}'::jsonb);

insert into public.user_roles (user_id, role)
values ('33333333-3333-4333-8333-333333333333', 'admin'::public.app_role)
on conflict (user_id, role) do nothing;

insert into public.businesses (
  id, owner_id, name, slug, business_type, category_id, description, city, state, status
)
values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'Seller A Draft', 'seller-a-draft', 'product', (select id from public.business_categories where slug = 'other'), 'A draft business profile used for seller isolation checks.', 'Pune', 'Maharashtra', 'draft'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', '22222222-2222-4222-8222-222222222222', 'Seller B Draft', 'seller-b-draft', 'service', (select id from public.business_categories where slug = 'other'), 'A separate draft business profile for the second seller.', 'Pune', 'Maharashtra', 'draft'),
  ('dddddddd-dddd-4ddd-8ddd-dddddddddddd', '44444444-4444-4444-8444-444444444444', 'Public Approved', 'public-approved', 'product', (select id from public.business_categories where slug = 'other'), 'An approved public business profile for anonymous browse checks.', 'Pune', 'Maharashtra', 'approved');

insert into public.business_private_details (business_id, owner_id, street_address, moderation_feedback)
values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'Private seller address', null),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', '22222222-2222-4222-8222-222222222222', 'Another private seller address', null);

insert into public.business_verification_documents (id, business_id, owner_id, verification_type, storage_path)
values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'student_affiliation', '11111111-1111-4111-8111-111111111111/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/evidence.pdf');

insert into public.business_verification_reviews (document_id, reviewer_id, internal_notes)
values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', '33333333-3333-4333-8333-333333333333', 'Internal reviewer-only note');

insert into public.business_products (id, business_id, owner_id, listing_type, title, description, status)
values ('ffffffff-ffff-4fff-8fff-ffffffffffff', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'product', 'Seller A Listing', 'A draft catalogue listing for permission checks.', 'pending_review');

insert into public.business_payments (id, business_id, owner_id, submitted_by, plan_id, claimed_reference)
values (
  '12121212-1212-4212-8212-121212121212',
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  '11111111-1111-4111-8111-111111111111',
  '11111111-1111-4111-8111-111111111111',
  (select id from public.business_plans where code = 'growth'),
  'claimed-reference'
);

set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select is(
  (select count(*)::integer from public.businesses where id in ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'dddddddd-dddd-4ddd-8ddd-dddddddddddd')),
  1,
  'anonymous users can browse approved profiles and cannot see drafts'
);
select ok(
  not has_table_privilege(current_user, 'public.business_private_details', 'select'),
  'anonymous users have no SELECT grant on private business details'
);

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select is((select count(*)::integer from public.businesses where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'), 1, 'a seller can read their own business');
select is((select count(*)::integer from public.businesses where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'), 0, 'a seller cannot read another seller draft');
select is((select count(*)::integer from public.business_private_details where business_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'), 1, 'a seller can read their own private details');
select is((select count(*)::integer from public.business_private_details where business_id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'), 0, 'a seller cannot read another seller address or feedback');
select is((select count(*)::integer from public.business_verification_documents where id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'), 1, 'a seller can read their own verification submission');
select is((select count(*)::integer from public.business_verification_reviews where document_id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'), 0, 'a seller cannot read internal reviewer notes');
select is((with changed as (update public.business_products set title = 'Unauthorized edit' where id = 'ffffffff-ffff-4fff-8fff-ffffffffffff' returning id) select count(*)::integer from changed), 0, 'a different seller cannot update another seller listing');
select is((with changed as (update public.business_payments set status = 'verified' where id = '12121212-1212-4212-8212-121212121212' returning id) select count(*)::integer from changed), 0, 'a seller cannot activate a payment request');
select is((with changed as (update public.business_verification_documents set status = 'verified' where id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee' returning id) select count(*)::integer from changed), 0, 'a seller cannot self-verify their submitted evidence');
select ok(not has_table_privilege(current_user, 'public.user_roles', 'insert'), 'sellers cannot grant themselves administrative roles');
select throws_ok(
  $$update public.businesses set status = 'approved' where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'$$,
  'P0001',
  'This business status transition is not allowed',
  'a seller cannot approve their own business'
);
select throws_ok(
  $$update public.business_products set status = 'published' where id = 'ffffffff-ffff-4fff-8fff-ffffffffffff'$$,
  'P0001',
  'Only a reviewer can publish or remove a listing',
  'a seller cannot publish their own listing'
);
select is((with changed as (update public.businesses set status = 'pending_review' where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' returning id) select count(*)::integer from changed), 1, 'a seller can submit their own draft for review');

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select is((select count(*)::integer from public.business_verification_reviews where document_id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'), 1, 'an authorized site admin can read internal reviewer notes');
update public.businesses set status = 'approved' where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
update public.business_products set status = 'published' where id = 'ffffffff-ffff-4fff-8fff-ffffffffffff';
update public.business_verification_documents set status = 'verified' where id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee';
select is((select status from public.businesses where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'), 'approved', 'an authorized site admin can approve a business');
select is((select status from public.business_verification_documents where id = 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee'), 'verified', 'an authorized site admin can verify submitted evidence');

reset role;
set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select is((select count(*)::integer from public.business_products where id = 'ffffffff-ffff-4fff-8fff-ffffffffffff'), 1, 'anonymous users can read published listings for approved businesses');

select * from finish();
rollback;
