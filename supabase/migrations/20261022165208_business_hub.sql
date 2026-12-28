-- CampOne Business Hub. This migration is additive and does not alter existing data.

create table public.business_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_categories_name_length check (char_length(trim(name)) between 2 and 60)
);

create table public.business_plans (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  price_monthly_minor bigint not null check (price_monthly_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  active_listing_limit integer not null check (active_listing_limit > 0),
  gallery_image_limit integer not null check (gallery_image_limit between 1 and 20),
  featured_placements_per_month integer not null default 0 check (featured_placements_per_month between 0 and 10),
  featured_duration_days integer not null default 0 check (featured_duration_days between 0 and 31),
  benefits jsonb not null default '[]'::jsonb check (jsonb_typeof(benefits) = 'array'),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_plans_code_check check (code ~ '^[a-z][a-z0-9_]{1,30}$')
);

create table public.business_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  business_type text not null check (business_type in ('product', 'service', 'startup')),
  category_id uuid not null references public.business_categories(id) on delete restrict,
  description text not null,
  city text not null,
  state text not null,
  logo_path text,
  cover_path text,
  website_url text,
  whatsapp_url text,
  instagram_url text,
  university_id uuid references public.universities(id) on delete set null,
  college_id uuid references public.colleges(id) on delete set null,
  status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'changes_requested', 'approved', 'rejected', 'suspended', 'archived')),
  contact_verification_status text not null default 'not_submitted'
    check (contact_verification_status in ('not_submitted', 'pending', 'verified', 'rejected')),
  student_affiliation_status text not null default 'not_submitted'
    check (student_affiliation_status in ('not_submitted', 'pending', 'verified', 'rejected')),
  registration_verification_status text not null default 'not_submitted'
    check (registration_verification_status in ('not_submitted', 'pending', 'verified', 'rejected')),
  featured_until timestamptz,
  feature_label text check (feature_label is null or feature_label in ('Sponsored', 'Featured')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint businesses_name_length check (char_length(trim(name)) between 2 and 100),
  constraint businesses_description_length check (char_length(trim(description)) between 20 and 5000),
  constraint businesses_city_length check (char_length(trim(city)) between 2 and 100),
  constraint businesses_state_length check (char_length(trim(state)) between 2 and 100),
  constraint businesses_slug_length check (char_length(slug) between 3 and 140),
  constraint businesses_id_owner_unique unique (id, owner_id),
  constraint businesses_one_per_owner unique (owner_id),
  constraint businesses_college_university_pair check (college_id is null or university_id is not null)
);

create table public.business_private_details (
  business_id uuid primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  street_address text,
  moderation_feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_private_details_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_private_details_address_length check (street_address is null or char_length(street_address) <= 500),
  constraint business_private_details_feedback_length check (moderation_feedback is null or char_length(moderation_feedback) <= 2000)
);

create table public.business_products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  listing_type text not null check (listing_type in ('product', 'service')),
  title text not null,
  description text not null,
  price_minor bigint not null default 0 check (price_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  image_paths text[] not null default '{}',
  availability text not null default 'available'
    check (availability in ('available', 'limited', 'out_of_stock', 'on_request')),
  status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'changes_requested', 'published', 'archived', 'removed')),
  seller_feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_products_business_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_products_title_length check (char_length(trim(title)) between 2 and 120),
  constraint business_products_description_length check (char_length(trim(description)) between 10 and 3000),
  constraint business_products_feedback_length check (seller_feedback is null or char_length(seller_feedback) <= 2000),
  constraint business_products_gallery_limit check (cardinality(image_paths) <= 20),
  constraint business_products_id_business_unique unique (id, business_id)
);

create table public.business_verification_documents (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  verification_type text not null check (verification_type in ('contact', 'student_affiliation', 'business_registration')),
  storage_path text not null unique,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  seller_feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_verification_documents_business_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_verification_documents_feedback_length check (seller_feedback is null or char_length(seller_feedback) <= 2000)
);

create table public.business_verification_reviews (
  document_id uuid primary key references public.business_verification_documents(id) on delete cascade,
  reviewer_id uuid not null references auth.users(id) on delete restrict,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_verification_reviews_notes_length check (internal_notes is null or char_length(internal_notes) <= 4000)
);

create table public.business_promotions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  plan_subscription_id uuid,
  is_plan_benefit boolean not null default false,
  price_minor bigint not null default 0 check (price_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'pending_review', 'active', 'expired', 'cancelled')),
  starts_at timestamptz,
  ends_at timestamptz,
  seller_feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_promotions_business_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_promotions_dates_check check (ends_at is null or starts_at is not null and ends_at > starts_at),
  constraint business_promotions_feedback_length check (seller_feedback is null or char_length(seller_feedback) <= 2000)
);

create unique index business_promotions_one_plan_benefit_idx
  on public.business_promotions(plan_subscription_id)
  where is_plan_benefit and plan_subscription_id is not null and status in ('pending_review', 'active');

create table public.business_payments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  submitted_by uuid not null references auth.users(id) on delete restrict,
  plan_id uuid references public.business_plans(id) on delete restrict,
  promotion_id uuid references public.business_promotions(id) on delete restrict,
  amount_minor bigint not null default 0 check (amount_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  method text not null default 'manual' check (method = 'manual'),
  claimed_reference text,
  confirmed_reference text,
  status text not null default 'submitted' check (status in ('submitted', 'verified', 'failed', 'refunded')),
  failure_reason text,
  verified_by uuid references auth.users(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_payments_business_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_payments_target_check check ((plan_id is null) <> (promotion_id is null)),
  constraint business_payments_confirmed_check check (status <> 'verified' or verified_by is not null and verified_at is not null and confirmed_reference is not null),
  constraint business_payments_reference_length check (
    (claimed_reference is null or char_length(claimed_reference) <= 200)
    and (confirmed_reference is null or char_length(confirmed_reference) <= 200)
  ),
  constraint business_payments_failure_length check (failure_reason is null or char_length(failure_reason) <= 2000)
);

create unique index business_payments_one_live_promotion_payment_idx
  on public.business_payments(promotion_id) where promotion_id is not null and status in ('submitted', 'verified');

create table public.business_subscriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  plan_id uuid not null references public.business_plans(id) on delete restrict,
  payment_id uuid not null unique references public.business_payments(id) on delete restrict,
  status text not null default 'active' check (status in ('active', 'expired', 'cancelled', 'refunded')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  featured_benefit_used_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_subscriptions_business_owner_fk foreign key (business_id, owner_id)
    references public.businesses(id, owner_id) on delete cascade,
  constraint business_subscriptions_dates_check check (ends_at > starts_at)
);

alter table public.business_promotions
  add constraint business_promotions_subscription_fk
  foreign key (plan_subscription_id) references public.business_subscriptions(id) on delete set null;

create table public.business_enquiries (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  sender_id uuid references auth.users(id) on delete set null,
  sender_name text not null,
  sender_email text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed', 'spam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_enquiries_name_length check (char_length(trim(sender_name)) between 2 and 100),
  constraint business_enquiries_email_length check (sender_email is null or char_length(sender_email) <= 254),
  constraint business_enquiries_message_length check (char_length(trim(message)) between 10 and 3000)
);

create table public.business_analytics_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  event_type text not null check (event_type in ('profile_view', 'contact_click')),
  created_at timestamptz not null default now()
);

create table public.business_reports (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  product_id uuid references public.business_products(id) on delete cascade,
  reporter_id uuid references auth.users(id) on delete set null,
  reason text not null check (reason in ('misleading', 'spam', 'unsafe', 'prohibited', 'other')),
  description text not null,
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  resolution_notes text,
  resolved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  constraint business_reports_one_target check ((business_id is null) <> (product_id is null)),
  constraint business_reports_description_length check (char_length(trim(description)) between 10 and 2000),
  constraint business_reports_resolution_length check (resolution_notes is null or char_length(resolution_notes) <= 2000)
);

create table public.business_audit_logs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete set null,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id uuid,
  previous_status text,
  new_status text,
  reason text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index businesses_status_created_idx on public.businesses(status, created_at desc);
create index businesses_category_status_idx on public.businesses(category_id, status);
create index businesses_city_status_idx on public.businesses(lower(city), status);
create index businesses_college_status_idx on public.businesses(college_id, status);
create index businesses_university_status_idx on public.businesses(university_id, status);
create index businesses_owner_status_idx on public.businesses(owner_id, status);
create index businesses_featured_status_idx on public.businesses(featured_until desc, status);
create index businesses_search_idx on public.businesses using gin (
  to_tsvector('simple', coalesce(name, '') || ' ' || coalesce(description, '') || ' ' || coalesce(city, '') || ' ' || coalesce(state, ''))
);
create index business_products_public_idx on public.business_products(business_id, status, created_at desc);
create index business_products_search_idx on public.business_products using gin (
  to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(description, ''))
);
create index business_payments_owner_idx on public.business_payments(owner_id, created_at desc);
create index business_subscriptions_owner_idx on public.business_subscriptions(owner_id, status, ends_at desc);
create index business_promotions_live_idx on public.business_promotions(status, starts_at, ends_at);
create index business_enquiries_owner_idx on public.business_enquiries(owner_id, status, created_at desc);
create index business_analytics_business_event_idx on public.business_analytics_events(business_id, event_type, created_at desc);
create index business_reports_status_idx on public.business_reports(status, created_at desc);
create index business_audit_logs_target_idx on public.business_audit_logs(business_id, created_at desc);

insert into public.business_categories (name, slug, description, sort_order) values
  ('Products', 'products', 'Physical and digital products from student-led businesses.', 10),
  ('Services', 'services', 'Helpful services offered by campus founders.', 20),
  ('Startups', 'startups', 'Early-stage and growing student startups.', 30),
  ('Fashion', 'fashion', 'Clothing, accessories, and personal style.', 40),
  ('Food', 'food', 'Food, drinks, and campus catering.', 50),
  ('Education', 'education', 'Learning, tutoring, and study support.', 60),
  ('Technology', 'technology', 'Software, hardware, and technology services.', 70),
  ('Creative Services', 'creative-services', 'Design, photography, writing, and creative work.', 80),
  ('Other', 'other', 'Other student-led businesses and services.', 90);

insert into public.business_plans (
  code, name, price_monthly_minor, active_listing_limit, gallery_image_limit,
  featured_placements_per_month, featured_duration_days, benefits
) values
  ('starter', 'Free Starter', 0, 3, 1, 0, 0,
    '["One business profile", "Up to 3 active listings", "Standard discovery"]'::jsonb),
  ('growth', 'Growth', 19900, 20, 5, 0, 0,
    '["One business profile", "Up to 20 active listings", "Five gallery images per listing", "Basic analytics"]'::jsonb),
  ('premium', 'Premium', 49900, 100, 10, 1, 7,
    '["One business profile", "Up to 100 active listings", "Ten gallery images per listing", "Enhanced analytics", "One eligible featured-placement benefit per billing month"]'::jsonb);

insert into public.business_settings (key, value) values
  ('promotion_price_minor', '19900'::jsonb),
  ('promotion_duration_days', '7'::jsonb)
on conflict (key) do nothing;

create or replace function public.business_touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_slug_and_owner_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_college_university uuid;
begin
  if tg_op = 'INSERT' then
    new.slug := trim(both '-' from regexp_replace(lower(new.name), '[^a-z0-9]+', '-', 'g'))
      || '-' || left(new.id::text, 8);
    if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
      if new.owner_id <> auth.uid() then
        raise exception 'A business can only be created for the signed-in seller';
      end if;
      new.status := 'draft';
      new.contact_verification_status := 'not_submitted';
      new.student_affiliation_status := 'not_submitted';
      new.registration_verification_status := 'not_submitted';
      new.featured_until := null;
      new.feature_label := null;
    end if;
  elsif auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    if old.owner_id <> auth.uid() or new.owner_id <> old.owner_id then
      raise exception 'You can only edit your own business';
    end if;
    if new.slug <> old.slug then
      raise exception 'A business URL cannot be changed after creation';
    end if;
    if new.contact_verification_status <> old.contact_verification_status
      or new.student_affiliation_status <> old.student_affiliation_status
      or new.registration_verification_status <> old.registration_verification_status
      or new.featured_until is distinct from old.featured_until
      or new.feature_label is distinct from old.feature_label then
      raise exception 'Verification and placement status can only be changed by a reviewer';
    end if;
    if new.status is distinct from old.status then
      if not (
        (new.status = 'pending_review' and old.status in ('draft', 'changes_requested', 'rejected', 'archived', 'approved'))
        or (new.status = 'archived' and old.status <> 'pending_review')
        or (new.status = 'draft' and old.status = 'archived')
      ) then
        raise exception 'This business status transition is not allowed';
      end if;
      if char_length(trim(new.name)) < 2 or char_length(trim(new.description)) < 20
        or char_length(trim(new.city)) < 2 or char_length(trim(new.state)) < 2 then
        raise exception 'Complete the required business details before submitting';
      end if;
    end if;
    if old.status = 'approved' and new.status = old.status and (
      new.name is distinct from old.name or new.description is distinct from old.description
      or new.business_type is distinct from old.business_type or new.category_id is distinct from old.category_id
      or new.city is distinct from old.city or new.state is distinct from old.state
      or new.logo_path is distinct from old.logo_path or new.cover_path is distinct from old.cover_path
      or new.website_url is distinct from old.website_url or new.whatsapp_url is distinct from old.whatsapp_url
      or new.instagram_url is distinct from old.instagram_url or new.university_id is distinct from old.university_id
      or new.college_id is distinct from old.college_id
    ) then
      new.status := 'pending_review';
    end if;
  elsif tg_op = 'UPDATE' and auth.uid() is not null then
    if new.status in ('rejected', 'changes_requested', 'suspended') and old.status is distinct from new.status then
      if not exists (
        select 1 from public.business_private_details d
        where d.business_id = new.id and nullif(trim(d.moderation_feedback), '') is not null
      ) then
        raise exception 'A seller-facing explanation is required for this action';
      end if;
    end if;
  end if;

  if new.website_url is not null and new.website_url !~* '^https?://' then
    raise exception 'Website URL must use http or https';
  end if;
  if new.whatsapp_url is not null and new.whatsapp_url !~* '^https://(wa\.me/|api\.whatsapp\.com/)' then
    raise exception 'Use a valid https WhatsApp link';
  end if;
  if new.instagram_url is not null and new.instagram_url !~* '^https://(www\.)?instagram\.com/' then
    raise exception 'Use a valid https Instagram link';
  end if;

  if new.college_id is not null then
    select c.university_id into v_college_university from public.colleges c where c.id = new.college_id;
    if not found then
      raise exception 'The selected college no longer exists';
    end if;
    if new.university_id is null then
      new.university_id := v_college_university;
    elsif v_college_university is distinct from new.university_id then
      raise exception 'The selected college does not belong to the selected university';
    end if;
  end if;
  if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role)
    and not exists (select 1 from public.business_categories c where c.id = new.category_id and c.is_active) then
    raise exception 'Choose an active business category';
  end if;
  return new;
end;
$$;

create or replace function public.business_private_details_guard()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    if auth.uid() <> new.owner_id or (tg_op = 'UPDATE' and new.owner_id <> old.owner_id) then
      raise exception 'You can only manage your own private business details';
    end if;
    if tg_op = 'UPDATE' and new.moderation_feedback is distinct from old.moderation_feedback then
      raise exception 'Moderation feedback can only be changed by a reviewer';
    end if;
    new.moderation_feedback := null;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_product_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_business_owner uuid;
  v_business_status text;
  v_is_admin boolean := auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role);
  v_listing_limit integer;
  v_gallery_limit integer;
  v_listing_count integer;
begin
  select b.owner_id, b.status into v_business_owner, v_business_status
    from public.businesses b where b.id = new.business_id;
  if not found then
    raise exception 'Business not found';
  end if;
  if new.owner_id <> v_business_owner then
    raise exception 'The listing owner must own the selected business';
  end if;

  if auth.uid() is not null and not v_is_admin then
    if auth.uid() <> v_business_owner or (tg_op = 'UPDATE' and (new.business_id <> old.business_id or new.owner_id <> old.owner_id)) then
      raise exception 'You can only manage listings for your own business';
    end if;
    if new.status in ('published', 'removed') then
      raise exception 'Only a reviewer can publish or remove a listing';
    end if;
    if tg_op = 'UPDATE' then
      if (old.status = 'removed' and new.status <> old.status)
        or new.status not in (old.status, 'pending_review', 'archived', 'draft') then
        raise exception 'This listing status transition is not allowed';
      end if;
      if new.seller_feedback is distinct from old.seller_feedback then
        raise exception 'Review feedback can only be changed by a reviewer';
      end if;
    end if;
  elsif tg_op = 'UPDATE' and v_is_admin and new.status in ('changes_requested', 'removed')
    and old.status is distinct from new.status and nullif(trim(new.seller_feedback), '') is null then
    raise exception 'A seller-facing explanation is required for this action';
  elsif tg_op = 'UPDATE' and v_is_admin and new.status = 'published' then
    new.seller_feedback := null;
  end if;

  select p.active_listing_limit, p.gallery_image_limit into v_listing_limit, v_gallery_limit
    from public.business_subscriptions s
    join public.business_plans p on p.id = s.plan_id
    where s.business_id = new.business_id and s.status = 'active'
      and s.starts_at <= now() and s.ends_at > now()
    order by s.starts_at desc limit 1;
  if v_listing_limit is null then
    select p.active_listing_limit, p.gallery_image_limit into v_listing_limit, v_gallery_limit
      from public.business_plans p where p.code = 'starter';
  end if;
  if cardinality(new.image_paths) > coalesce(v_gallery_limit, 1) then
    raise exception 'This plan allows up to % image(s) per listing', coalesce(v_gallery_limit, 1);
  end if;

  if new.status = 'published' then
    if not v_is_admin then
      raise exception 'Only a reviewer can publish a listing';
    end if;
    if v_business_status <> 'approved' then
      raise exception 'A listing can only be published for an approved business';
    end if;
    select count(*)::integer into v_listing_count from public.business_products p
      where p.business_id = new.business_id and p.status = 'published'
        and (tg_op = 'INSERT' or p.id <> new.id);
    if v_listing_count >= coalesce(v_listing_limit, 3) then
      raise exception 'The active listing limit for this business plan has been reached';
    end if;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_verification_document_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid;
begin
  select b.owner_id into v_owner from public.businesses b where b.id = new.business_id;
  if not found then
    raise exception 'Business not found';
  end if;
  if tg_op = 'INSERT' then
    if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
      if auth.uid() <> v_owner then
        raise exception 'You can only submit verification documents for your own business';
      end if;
      new.owner_id := v_owner;
      new.status := 'pending';
      new.seller_feedback := null;
      if split_part(new.storage_path, '/', 1) <> auth.uid()::text
        or split_part(new.storage_path, '/', 2) <> new.business_id::text then
        raise exception 'Verification files must use your private business folder';
      end if;
    end if;
  elsif auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    raise exception 'Only a reviewer can update verification documents';
  elsif new.status = 'rejected' and nullif(trim(new.seller_feedback), '') is null then
    raise exception 'A seller-facing explanation is required when rejecting a document';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_promotion_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid;
  v_business_status text;
  v_plan_duration integer;
  v_duration integer;
begin
  select b.owner_id, b.status into v_owner, v_business_status from public.businesses b where b.id = new.business_id;
  if not found then
    raise exception 'Business not found';
  end if;
  if tg_op = 'INSERT' then
    if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
      if auth.uid() <> v_owner or v_business_status <> 'approved' then
        raise exception 'Promotions are available only to the owner of an approved business';
      end if;
      new.owner_id := v_owner;
      new.currency := 'INR';
      new.starts_at := null;
      new.ends_at := null;
      new.seller_feedback := null;
      if new.is_plan_benefit then
        select p.featured_duration_days into v_plan_duration
          from public.business_subscriptions s join public.business_plans p on p.id = s.plan_id
          where s.id = new.plan_subscription_id and s.business_id = new.business_id
            and s.owner_id = auth.uid() and s.status = 'active' and s.starts_at <= now() and s.ends_at > now()
            and s.featured_benefit_used_at is null and p.featured_placements_per_month > 0;
        if not found then
          raise exception 'No unused featured placement benefit is available on this subscription';
        end if;
        new.price_minor := 0;
        new.status := 'pending_review';
      else
        new.plan_subscription_id := null;
        new.price_minor := coalesce((select (s.value #>> '{}')::bigint from public.business_settings s where s.key = 'promotion_price_minor'), 19900);
        new.status := 'pending_payment';
      end if;
    end if;
  elsif auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    raise exception 'Only a reviewer can update a promotion';
  end if;
  if tg_op = 'UPDATE' and auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and new.status = 'cancelled' and old.status is distinct from 'cancelled'
    and nullif(trim(new.seller_feedback), '') is null then
    raise exception 'A seller-facing explanation is required when cancelling a promotion';
  end if;
  if new.status = 'active' then
    if tg_op = 'INSERT' or not (auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)) then
      raise exception 'Only a reviewer can activate a promotion';
    end if;
    if new.starts_at is null then
      new.starts_at := now();
    end if;
    if new.is_plan_benefit then
      select p.featured_duration_days into v_duration
        from public.business_subscriptions s join public.business_plans p on p.id = s.plan_id
        where s.id = new.plan_subscription_id and s.business_id = new.business_id
          and s.status = 'active' and s.starts_at <= now() and s.ends_at > now()
          and s.featured_benefit_used_at is null and p.featured_placements_per_month > 0;
      if not found then
        raise exception 'This subscription no longer has an eligible featured placement';
      end if;
      update public.business_subscriptions set featured_benefit_used_at = now(), updated_at = now()
        where id = new.plan_subscription_id and featured_benefit_used_at is null;
      if not found then
        raise exception 'This featured placement benefit was already used';
      end if;
    else
      if not exists (select 1 from public.business_payments p where p.promotion_id = new.id and p.status = 'verified') then
        raise exception 'A paid promotion requires a verified payment';
      end if;
      select coalesce((s.value #>> '{}')::integer, 7) into v_duration
        from public.business_settings s where s.key = 'promotion_duration_days';
      v_duration := coalesce(v_duration, 7);
    end if;
    new.ends_at := coalesce(new.ends_at, new.starts_at + make_interval(days => v_duration));
    if new.ends_at <= new.starts_at then
      raise exception 'An active promotion requires a valid campaign window';
    end if;
    if v_business_status <> 'approved' then
      raise exception 'A paid promotion cannot bypass business approval';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_payment_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency text;
begin
  if tg_op = 'INSERT' then
    select b.owner_id into v_owner from public.businesses b where b.id = new.business_id;
    if not found then
      raise exception 'Business not found';
    end if;
    if auth.uid() is not null and (auth.uid() <> v_owner or new.submitted_by <> auth.uid()) then
      raise exception 'You can only submit a payment request for your own business';
    end if;
    if new.plan_id is not null then
      select p.price_monthly_minor, p.currency into v_amount, v_currency from public.business_plans p
        where p.id = new.plan_id and p.is_active;
      if not found or v_amount <= 0 then
        raise exception 'Select an active paid plan';
      end if;
    else
      select p.price_minor, p.currency into v_amount, v_currency from public.business_promotions p
        where p.id = new.promotion_id and p.business_id = new.business_id and p.owner_id = v_owner
          and p.status = 'pending_payment';
      if not found then
        raise exception 'Promotion payment request not found';
      end if;
    end if;
    new.owner_id := v_owner;
    new.amount_minor := v_amount;
    new.currency := v_currency;
    new.method := 'manual';
    new.status := 'submitted';
    new.confirmed_reference := null;
    new.failure_reason := null;
    new.verified_by := null;
    new.verified_at := null;
  else
    if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
      raise exception 'Only a reviewer can verify or update a payment';
    end if;
    if new.business_id is distinct from old.business_id or new.owner_id is distinct from old.owner_id
      or new.submitted_by is distinct from old.submitted_by or new.plan_id is distinct from old.plan_id
      or new.promotion_id is distinct from old.promotion_id or new.amount_minor is distinct from old.amount_minor
      or new.currency is distinct from old.currency or new.method is distinct from old.method
      or new.claimed_reference is distinct from old.claimed_reference then
      raise exception 'Payment request details are immutable';
    end if;
    if new.status is distinct from old.status then
      if old.status = 'submitted' and new.status not in ('verified', 'failed') then
        raise exception 'This payment status transition is not allowed';
      elsif old.status = 'verified' and new.status <> 'refunded' then
        raise exception 'Only a verified payment can be refunded';
      elsif old.status not in ('submitted', 'verified') then
        raise exception 'This payment status transition is not allowed';
      end if;
    end if;
    if new.status = 'verified' then
      new.verified_by := coalesce(auth.uid(), new.verified_by);
      new.verified_at := coalesce(new.verified_at, now());
      new.confirmed_reference := coalesce(nullif(trim(new.confirmed_reference), ''), nullif(trim(new.claimed_reference), ''));
      if new.confirmed_reference is null then
        raise exception 'Enter the verified payment reference before confirming payment';
      end if;
      new.failure_reason := null;
    elsif new.status = 'failed' and nullif(trim(new.failure_reason), '') is null then
      raise exception 'Explain why this payment request could not be verified';
    elsif new.status = 'refunded' and nullif(trim(new.failure_reason), '') is null then
      raise exception 'Add a refund reason';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_payment_apply_entitlement()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_duration integer;
begin
  if new.status = 'verified' and old.status is distinct from 'verified' then
    if new.plan_id is not null then
      update public.business_subscriptions set status = 'expired', updated_at = now()
        where business_id = new.business_id and status = 'active';
      insert into public.business_subscriptions (business_id, owner_id, plan_id, payment_id, status, starts_at, ends_at)
      values (new.business_id, new.owner_id, new.plan_id, new.id, 'active', now(), now() + interval '1 month')
      on conflict (payment_id) do nothing;
    else
      select coalesce((s.value #>> '{}')::integer, 7) into v_duration from public.business_settings s
        where s.key = 'promotion_duration_days';
      v_duration := coalesce(v_duration, 7);
      update public.business_promotions set status = 'pending_review', updated_at = now()
        where id = new.promotion_id and status = 'pending_payment';
    end if;
  elsif new.status = 'refunded' and old.status = 'verified' then
    if new.plan_id is not null then
      update public.business_subscriptions set status = 'refunded', updated_at = now()
        where payment_id = new.id and status = 'active';
    elsif new.promotion_id is not null then
      update public.business_promotions
        set status = 'cancelled',
            seller_feedback = coalesce(nullif(trim(new.failure_reason), ''), 'The associated payment was refunded.'),
            updated_at = now()
        where id = new.promotion_id and status in ('pending_review', 'active');
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.business_enquiry_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid;
begin
  if tg_op = 'INSERT' then
    select b.owner_id into v_owner from public.businesses b where b.id = new.business_id and b.status = 'approved';
    if not found then
      raise exception 'This business is not accepting enquiries';
    end if;
    new.owner_id := v_owner;
    new.sender_id := auth.uid();
  elsif auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    if auth.uid() <> old.owner_id or new.owner_id <> old.owner_id
      or new.business_id <> old.business_id or new.sender_id is distinct from old.sender_id
      or new.sender_name is distinct from old.sender_name or new.sender_email is distinct from old.sender_email
      or new.message is distinct from old.message or new.created_at is distinct from old.created_at then
      raise exception 'Only enquiry status can be changed';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_report_guard()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    new.reporter_id := auth.uid();
    if new.business_id is not null and not exists (
      select 1 from public.businesses b where b.id = new.business_id and b.status = 'approved' and b.owner_id is distinct from auth.uid()
    ) then
      raise exception 'That business cannot be reported';
    end if;
    if new.product_id is not null and not exists (
      select 1 from public.business_products p join public.businesses b on b.id = p.business_id
      where p.id = new.product_id and p.status = 'published' and b.status = 'approved' and b.owner_id is distinct from auth.uid()
    ) then
      raise exception 'That listing cannot be reported';
    end if;
  elsif auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    raise exception 'Only a reviewer can update a report';
  end if;
  return new;
end;
$$;

create or replace function public.business_analytics_guard()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not exists (select 1 from public.businesses b where b.id = new.business_id and b.status = 'approved') then
    raise exception 'Analytics can only be recorded for an approved business';
  end if;
  new.created_at := now();
  return new;
end;
$$;

create or replace function public.business_settings_guard()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.has_role(auth.uid(), 'admin'::public.app_role) then
    raise exception 'Only a site administrator can change Business Hub settings';
  end if;
  new.updated_by := auth.uid();
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.business_audit_status_change()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_reason text;
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role) then
    if new.status is distinct from old.status then
      select d.moderation_feedback into v_reason from public.business_private_details d where d.business_id = new.id;
      insert into public.business_audit_logs (
        business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason
      ) values (
        new.id, auth.uid(), 'business_status_changed', 'business', new.id, old.status, new.status, v_reason
      );
    end if;
    if new.contact_verification_status is distinct from old.contact_verification_status
      or new.student_affiliation_status is distinct from old.student_affiliation_status
      or new.registration_verification_status is distinct from old.registration_verification_status then
      insert into public.business_audit_logs (business_id, actor_id, action, target_type, target_id, metadata)
      values (new.id, auth.uid(), 'business_verification_status_changed', 'business', new.id,
        jsonb_build_object(
          'contact', jsonb_build_array(old.contact_verification_status, new.contact_verification_status),
          'student_affiliation', jsonb_build_array(old.student_affiliation_status, new.student_affiliation_status),
          'business_registration', jsonb_build_array(old.registration_verification_status, new.registration_verification_status)
        ));
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.business_payment_audit()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and new.status is distinct from old.status then
    insert into public.business_audit_logs (
      business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason,
      metadata
    ) values (
      new.business_id, auth.uid(), 'payment_' || new.status, 'payment', new.id, old.status, new.status,
      coalesce(new.failure_reason, new.confirmed_reference),
      jsonb_build_object('amount_minor', new.amount_minor, 'currency', new.currency, 'method', new.method)
    );
  end if;
  return new;
end;
$$;

create or replace function public.business_product_audit()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and new.status is distinct from old.status then
    insert into public.business_audit_logs (
      business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason
    ) values (
      new.business_id, auth.uid(), 'listing_status_changed', 'business_product', new.id,
      old.status, new.status, new.seller_feedback
    );
  end if;
  return new;
end;
$$;

create or replace function public.business_promotion_audit()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and new.status is distinct from old.status then
    insert into public.business_audit_logs (
      business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason,
      metadata
    ) values (
      new.business_id, auth.uid(), 'promotion_' || new.status, 'business_promotion', new.id,
      old.status, new.status, new.seller_feedback,
      jsonb_build_object('price_minor', new.price_minor, 'currency', new.currency, 'starts_at', new.starts_at, 'ends_at', new.ends_at)
    );
  end if;
  return new;
end;
$$;

create or replace function public.business_promotion_feature_sync()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_featured_until timestamptz;
  v_feature_label text;
begin
  if new.status is distinct from old.status or new.starts_at is distinct from old.starts_at or new.ends_at is distinct from old.ends_at then
    select pr.ends_at, case when pr.is_plan_benefit then 'Featured' else 'Sponsored' end
      into v_featured_until, v_feature_label
      from public.business_promotions pr
      where pr.business_id = new.business_id and pr.status = 'active'
        and pr.starts_at <= now() and pr.ends_at > now()
      order by pr.ends_at desc, pr.created_at desc limit 1;
    update public.businesses set featured_until = v_featured_until, feature_label = v_feature_label
      where id = new.business_id;
  end if;
  return new;
end;
$$;

create or replace function public.business_plan_audit()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and (
      new.price_monthly_minor is distinct from old.price_monthly_minor
      or new.active_listing_limit is distinct from old.active_listing_limit
      or new.gallery_image_limit is distinct from old.gallery_image_limit
      or new.featured_placements_per_month is distinct from old.featured_placements_per_month
      or new.featured_duration_days is distinct from old.featured_duration_days
      or new.is_active is distinct from old.is_active
    ) then
    insert into public.business_audit_logs (actor_id, action, target_type, target_id, metadata)
    values (
      auth.uid(), 'business_plan_entitlements_changed', 'business_plan', new.id,
      jsonb_build_object(
        'code', new.code,
        'previous_price_minor', old.price_monthly_minor,
        'price_minor', new.price_monthly_minor,
        'previous_listing_limit', old.active_listing_limit,
        'listing_limit', new.active_listing_limit,
        'previous_gallery_limit', old.gallery_image_limit,
        'gallery_limit', new.gallery_image_limit,
        'active', new.is_active
      )
    );
  end if;
  return new;
end;
$$;

create or replace function public.business_verification_status_sync()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_status text;
  v_column text;
begin
  if new.status is distinct from old.status then
    select case
      when exists (
        select 1 from public.business_verification_documents d
        where d.business_id = new.business_id and d.verification_type = new.verification_type and d.status = 'verified'
      ) then 'verified'
      when exists (
        select 1 from public.business_verification_documents d
        where d.business_id = new.business_id and d.verification_type = new.verification_type and d.status = 'pending'
      ) then 'pending'
      when exists (
        select 1 from public.business_verification_documents d
        where d.business_id = new.business_id and d.verification_type = new.verification_type and d.status = 'rejected'
      ) then 'rejected'
      else 'not_submitted'
    end into v_status;
    v_column := case new.verification_type
      when 'contact' then 'contact_verification_status'
      when 'student_affiliation' then 'student_affiliation_status'
      else 'registration_verification_status'
    end;
    update public.businesses set
      contact_verification_status = case when v_column = 'contact_verification_status' then v_status else contact_verification_status end,
      student_affiliation_status = case when v_column = 'student_affiliation_status' then v_status else student_affiliation_status end,
      registration_verification_status = case when v_column = 'registration_verification_status' then v_status else registration_verification_status end
      where id = new.business_id;
    if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role) then
      insert into public.business_audit_logs (business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason)
      values (new.business_id, auth.uid(), 'verification_document_' || new.status, 'verification_document', new.id, old.status, new.status, new.seller_feedback);
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.business_report_audit_change()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_business_id uuid;
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and new.status is distinct from old.status then
    v_business_id := new.business_id;
    if v_business_id is null and new.product_id is not null then
      select p.business_id into v_business_id from public.business_products p where p.id = new.product_id;
    end if;
    insert into public.business_audit_logs (
      business_id, actor_id, action, target_type, target_id, previous_status, new_status, reason
    ) values (
      v_business_id, auth.uid(), 'business_report_' || new.status, 'business_report', new.id,
      old.status, new.status, new.resolution_notes
    );
  end if;
  return new;
end;
$$;

create or replace function public.business_category_audit_change()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_category_id uuid;
  v_action text;
  v_previous_status text;
  v_new_status text;
  v_metadata jsonb;
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role) then
    if tg_op = 'DELETE' then
      v_category_id := old.id;
      v_action := 'business_category_deleted';
      v_previous_status := old.is_active::text;
      v_metadata := jsonb_build_object('name', old.name, 'slug', old.slug);
    else
      v_category_id := new.id;
      v_action := case when tg_op = 'INSERT' then 'business_category_created' else 'business_category_updated' end;
      v_new_status := new.is_active::text;
      v_metadata := jsonb_build_object('name', new.name, 'slug', new.slug, 'sort_order', new.sort_order);
      if tg_op = 'UPDATE' then
        v_previous_status := old.is_active::text;
      end if;
    end if;
    insert into public.business_audit_logs (
      actor_id, action, target_type, target_id, previous_status, new_status, metadata
    ) values (
      auth.uid(), v_action, 'business_category', v_category_id, v_previous_status, v_new_status, v_metadata
    );
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

create or replace function public.business_setting_audit_change()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and public.has_role(auth.uid(), 'admin'::public.app_role)
    and (tg_op = 'INSERT' or tg_op = 'DELETE' or new.value is distinct from old.value) then
    insert into public.business_audit_logs (actor_id, action, target_type, metadata)
    values (
      auth.uid(), 'business_setting_' || lower(tg_op), 'business_setting',
      jsonb_build_object(
        'key', case when tg_op = 'DELETE' then old.key else new.key end,
        'previous_value', case when tg_op = 'INSERT' then null else old.value end,
        'value', case when tg_op = 'DELETE' then null else new.value end
      )
    );
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

create trigger business_categories_touch before update on public.business_categories
for each row execute function public.business_touch_updated_at();
create trigger business_plans_touch before update on public.business_plans
for each row execute function public.business_touch_updated_at();
create trigger business_plans_audit after update on public.business_plans
for each row execute function public.business_plan_audit();
create trigger business_categories_audit after insert or update or delete on public.business_categories
for each row execute function public.business_category_audit_change();
create trigger business_settings_audit after insert or update or delete on public.business_settings
for each row execute function public.business_setting_audit_change();
create trigger businesses_slug_guard before insert or update on public.businesses
for each row execute function public.business_slug_and_owner_guard();
create trigger businesses_audit_status after update on public.businesses
for each row execute function public.business_audit_status_change();
create trigger businesses_touch before update on public.businesses
for each row execute function public.business_touch_updated_at();
create trigger business_private_details_guard before insert or update on public.business_private_details
for each row execute function public.business_private_details_guard();
create trigger business_products_guard before insert or update on public.business_products
for each row execute function public.business_product_guard();
create trigger business_verification_documents_guard before insert or update on public.business_verification_documents
for each row execute function public.business_verification_document_guard();
create trigger business_verification_documents_sync after update on public.business_verification_documents
for each row execute function public.business_verification_status_sync();
create trigger business_promotions_guard before insert or update on public.business_promotions
for each row execute function public.business_promotion_guard();
create trigger business_promotions_audit after update on public.business_promotions
for each row execute function public.business_promotion_audit();
create trigger business_promotions_feature_sync after update on public.business_promotions
for each row execute function public.business_promotion_feature_sync();
create trigger business_payments_guard before insert or update on public.business_payments
for each row execute function public.business_payment_guard();
create trigger business_payments_apply after update on public.business_payments
for each row execute function public.business_payment_apply_entitlement();
create trigger business_payments_audit after update on public.business_payments
for each row execute function public.business_payment_audit();
create trigger business_enquiries_guard before insert or update on public.business_enquiries
for each row execute function public.business_enquiry_guard();
create trigger business_reports_guard before insert or update on public.business_reports
for each row execute function public.business_report_guard();
create trigger business_reports_audit after update on public.business_reports
for each row execute function public.business_report_audit_change();
create trigger business_analytics_guard before insert on public.business_analytics_events
for each row execute function public.business_analytics_guard();
create trigger business_settings_guard before insert or update on public.business_settings
for each row execute function public.business_settings_guard();
create trigger business_products_audit after update on public.business_products
for each row execute function public.business_product_audit();

create trigger business_private_details_touch before update on public.business_private_details
for each row execute function public.business_touch_updated_at();
create trigger business_verification_reviews_touch before update on public.business_verification_reviews
for each row execute function public.business_touch_updated_at();
create trigger business_promotions_touch before update on public.business_promotions
for each row execute function public.business_touch_updated_at();
create trigger business_payments_touch before update on public.business_payments
for each row execute function public.business_touch_updated_at();
create trigger business_subscriptions_touch before update on public.business_subscriptions
for each row execute function public.business_touch_updated_at();
create trigger business_enquiries_touch before update on public.business_enquiries
for each row execute function public.business_touch_updated_at();

revoke execute on function public.business_touch_updated_at() from public, anon, authenticated;
revoke execute on function public.business_slug_and_owner_guard() from public, anon, authenticated;
revoke execute on function public.business_private_details_guard() from public, anon, authenticated;
revoke execute on function public.business_product_guard() from public, anon, authenticated;
revoke execute on function public.business_verification_document_guard() from public, anon, authenticated;
revoke execute on function public.business_verification_status_sync() from public, anon, authenticated;
revoke execute on function public.business_promotion_guard() from public, anon, authenticated;
revoke execute on function public.business_promotion_feature_sync() from public, anon, authenticated;
revoke execute on function public.business_payment_guard() from public, anon, authenticated;
revoke execute on function public.business_payment_apply_entitlement() from public, anon, authenticated;
revoke execute on function public.business_enquiry_guard() from public, anon, authenticated;
revoke execute on function public.business_report_guard() from public, anon, authenticated;
revoke execute on function public.business_report_audit_change() from public, anon, authenticated;
revoke execute on function public.business_analytics_guard() from public, anon, authenticated;
revoke execute on function public.business_settings_guard() from public, anon, authenticated;
revoke execute on function public.business_setting_audit_change() from public, anon, authenticated;
revoke execute on function public.business_category_audit_change() from public, anon, authenticated;
revoke execute on function public.business_audit_status_change() from public, anon, authenticated;
revoke execute on function public.business_payment_audit() from public, anon, authenticated;
revoke execute on function public.business_product_audit() from public, anon, authenticated;
revoke execute on function public.business_promotion_audit() from public, anon, authenticated;
revoke execute on function public.business_plan_audit() from public, anon, authenticated;

alter table public.business_categories enable row level security;
alter table public.business_plans enable row level security;
alter table public.business_settings enable row level security;
alter table public.businesses enable row level security;
alter table public.business_private_details enable row level security;
alter table public.business_products enable row level security;
alter table public.business_verification_documents enable row level security;
alter table public.business_verification_reviews enable row level security;
alter table public.business_promotions enable row level security;
alter table public.business_payments enable row level security;
alter table public.business_subscriptions enable row level security;
alter table public.business_enquiries enable row level security;
alter table public.business_analytics_events enable row level security;
alter table public.business_reports enable row level security;
alter table public.business_audit_logs enable row level security;

revoke all on table
  public.business_categories, public.business_plans, public.business_settings, public.businesses,
  public.business_private_details, public.business_products, public.business_verification_documents,
  public.business_verification_reviews, public.business_promotions, public.business_payments,
  public.business_subscriptions, public.business_enquiries, public.business_analytics_events,
  public.business_reports, public.business_audit_logs
from anon, authenticated;

grant select on public.business_categories, public.business_plans, public.businesses, public.business_products to anon, authenticated;
grant insert, update, delete on public.business_categories, public.business_plans to authenticated;
grant select, insert, update, delete on public.business_settings to authenticated;
grant insert, update, delete on public.businesses, public.business_products to authenticated;
grant select, insert, update, delete on public.business_private_details to authenticated;
grant select, insert, update, delete on public.business_verification_documents to authenticated;
grant select, insert, update, delete on public.business_verification_reviews to authenticated;
grant select, insert, update, delete on public.business_promotions to authenticated;
grant select, insert, update on public.business_payments to authenticated;
grant select, insert, update on public.business_subscriptions to authenticated;
grant select, insert, update on public.business_enquiries to authenticated;
grant insert on public.business_enquiries to anon;
grant select, insert on public.business_analytics_events to authenticated;
grant insert on public.business_analytics_events to anon;
grant select, insert, update on public.business_reports to authenticated;
grant insert on public.business_reports to anon;
grant select, insert on public.business_audit_logs to authenticated;

create policy "public reads active business categories" on public.business_categories
  for select to anon, authenticated using (is_active or public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "admins manage business categories" on public.business_categories
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "public reads active business plans" on public.business_plans
  for select to anon, authenticated using (is_active or public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "admins manage business plans" on public.business_plans
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "admins manage business settings" on public.business_settings
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

revoke all on public.universities from anon;
grant select (id, name) on public.universities to anon;
create policy "public reads universities linked to approved businesses" on public.universities
  for select to anon using (exists (
    select 1 from public.businesses b where b.university_id = universities.id and b.status = 'approved'
  ));

grant select on public.business_settings to anon;
create policy "public reads promotion terms" on public.business_settings
  for select to anon, authenticated using (key in ('promotion_price_minor', 'promotion_duration_days'));

create policy "public reads approved businesses" on public.businesses
  for select to anon, authenticated using (status = 'approved');
create policy "owners read their businesses" on public.businesses
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners create draft businesses" on public.businesses
  for insert to authenticated with check (
    owner_id = (select auth.uid()) and status = 'draft'
    and contact_verification_status = 'not_submitted'
    and student_affiliation_status = 'not_submitted'
    and registration_verification_status = 'not_submitted'
  );
create policy "owners update their businesses" on public.businesses
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "owners delete their drafts" on public.businesses
  for delete to authenticated using (owner_id = (select auth.uid()) and status = 'draft');
create policy "admins manage businesses" on public.businesses
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "owners read private business details" on public.business_private_details
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners insert private business details" on public.business_private_details
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "owners update private business details" on public.business_private_details
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "owners delete private business details" on public.business_private_details
  for delete to authenticated using (owner_id = (select auth.uid()));
create policy "admins manage private business details" on public.business_private_details
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "public reads published business products" on public.business_products
  for select to anon, authenticated using (
    status = 'published' and exists (
      select 1 from public.businesses b where b.id = business_id and b.status = 'approved'
    )
  );
create policy "owners read their business products" on public.business_products
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners add draft business products" on public.business_products
  for insert to authenticated with check (
    owner_id = (select auth.uid()) and exists (
      select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())
    )
  );
create policy "owners update their business products" on public.business_products
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "owners delete inactive business products" on public.business_products
  for delete to authenticated using (owner_id = (select auth.uid()) and status in ('draft', 'archived'));
create policy "admins manage business products" on public.business_products
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "owners read their verification documents" on public.business_verification_documents
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners submit verification documents" on public.business_verification_documents
  for insert to authenticated with check (
    owner_id = (select auth.uid()) and exists (
      select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())
    )
  );
create policy "owners delete pending verification documents" on public.business_verification_documents
  for delete to authenticated using (owner_id = (select auth.uid()) and status = 'pending');
create policy "admins manage verification documents" on public.business_verification_documents
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "admins manage private verification review notes" on public.business_verification_reviews
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "owners read their promotions" on public.business_promotions
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners request approved business promotions" on public.business_promotions
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and ((status = 'pending_payment' and not is_plan_benefit) or (status = 'pending_review' and is_plan_benefit))
    and exists (
      select 1 from public.businesses b where b.id = business_id
        and b.owner_id = (select auth.uid()) and b.status = 'approved'
    )
  );
create policy "owners delete unpaid promotion requests" on public.business_promotions
  for delete to authenticated using (
    owner_id = (select auth.uid()) and status = 'pending_payment'
    and not exists (select 1 from public.business_payments p where p.promotion_id = id)
  );
create policy "admins manage business promotions" on public.business_promotions
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "owners read their business payments" on public.business_payments
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners submit payment requests" on public.business_payments
  for insert to authenticated with check (
    submitted_by = (select auth.uid()) and exists (
      select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())
    )
  );
create policy "admins manage business payments" on public.business_payments
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "owners read their business subscriptions" on public.business_subscriptions
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "admins manage business subscriptions" on public.business_subscriptions
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "public submits approved business enquiries" on public.business_enquiries
  for insert to anon, authenticated with check (exists (
    select 1 from public.businesses b where b.id = business_id and b.status = 'approved'
  ));
create policy "owners read their business enquiries" on public.business_enquiries
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owners update enquiry status" on public.business_enquiries
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "admins manage business enquiries" on public.business_enquiries
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "public records approved business analytics" on public.business_analytics_events
  for insert to anon, authenticated with check (exists (
    select 1 from public.businesses b where b.id = business_id and b.status = 'approved'
  ));
create policy "owners read their business analytics" on public.business_analytics_events
  for select to authenticated using (exists (
    select 1 from public.businesses b where b.id = business_id and b.owner_id = (select auth.uid())
  ));

create policy "public reports approved businesses or listings" on public.business_reports
  for insert to anon, authenticated with check (
    (business_id is not null and exists (
      select 1 from public.businesses b where b.id = business_id and b.status = 'approved' and b.owner_id is distinct from (select auth.uid())
    )) or
    (product_id is not null and exists (
      select 1 from public.business_products p join public.businesses b on b.id = p.business_id
      where p.id = product_id and p.status = 'published' and b.status = 'approved'
        and b.owner_id is distinct from (select auth.uid())
    ))
  );
create policy "reporters read their business reports" on public.business_reports
  for select to authenticated using (reporter_id = (select auth.uid()));
create policy "admins manage business reports" on public.business_reports
  for all to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role))
  with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "admins read business audit history" on public.business_audit_logs
  for select to authenticated using (public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "admins append business audit history" on public.business_audit_logs
  for insert to authenticated with check (
    actor_id = (select auth.uid()) and public.has_role((select auth.uid()), 'admin'::public.app_role)
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('business-catalogue', 'business-catalogue', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('business-verification-private', 'business-verification-private', false, 10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "public reads business catalogue images" on storage.objects
  for select to public using (bucket_id = 'business-catalogue');
create policy "sellers upload business catalogue images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'business-catalogue'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.businesses b where b.id::text = (storage.foldername(name))[2]
        and b.owner_id = (select auth.uid())
    )
  );
create policy "sellers update business catalogue images" on storage.objects
  for update to authenticated using (
    bucket_id = 'business-catalogue'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.businesses b where b.id::text = (storage.foldername(name))[2]
        and b.owner_id = (select auth.uid())
    )
  ) with check (
    bucket_id = 'business-catalogue'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.businesses b where b.id::text = (storage.foldername(name))[2]
        and b.owner_id = (select auth.uid())
    )
  );
create policy "sellers delete business catalogue images" on storage.objects
  for delete to authenticated using (
    bucket_id = 'business-catalogue'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.businesses b where b.id::text = (storage.foldername(name))[2]
        and b.owner_id = (select auth.uid())
    )
  );

create policy "sellers upload private business evidence" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'business-verification-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.businesses b where b.id::text = (storage.foldername(name))[2]
        and b.owner_id = (select auth.uid())
    )
  );
create policy "sellers read their private business evidence" on storage.objects
  for select to authenticated using (
    bucket_id = 'business-verification-private'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or public.has_role((select auth.uid()), 'admin'::public.app_role)
    )
  );
create policy "sellers delete their private business evidence" on storage.objects
  for delete to authenticated using (
    bucket_id = 'business-verification-private'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and not exists (
      select 1 from public.business_verification_documents d
      where d.storage_path = name and d.status <> 'pending'
    )
  );

create or replace function public.search_business_hub(
  p_query text default null,
  p_category_id uuid default null,
  p_university_id uuid default null,
  p_college_id uuid default null,
  p_city text default null,
  p_business_type text default null,
  p_sort text default 'newest',
  p_featured_only boolean default false,
  p_limit integer default 12,
  p_offset integer default 0
)
returns table (
  business_id uuid,
  business_name text,
  slug text,
  business_type text,
  description text,
  city text,
  state text,
  logo_path text,
  cover_path text,
  category_id uuid,
  category_name text,
  university_id uuid,
  university_name text,
  college_id uuid,
  college_name text,
  created_at timestamptz,
  is_sponsored boolean,
  placement_label text
)
language sql
stable
security invoker
set search_path = pg_catalog, public
as $$
  with search_input as (
    select nullif(trim(p_query), '') as query_text
  ),
  matched as (
    select
      b.id,
      b.name,
      b.slug,
      b.business_type,
      b.description,
      b.city,
      b.state,
      b.logo_path,
      b.cover_path,
      b.category_id,
      c.name as category_name,
      b.university_id,
      u.name as university_name,
      b.college_id,
      cl.name as college_name,
      b.created_at,
      (b.featured_until > now()) as is_sponsored,
      case when b.featured_until > now() then b.feature_label else null end as placement_label,
      case when si.query_text is null then 0::real else ts_rank(
        to_tsvector('simple', coalesce(b.name, '') || ' ' || coalesce(b.description, '') || ' ' || coalesce(b.city, '') || ' ' || coalesce(b.state, '')),
        websearch_to_tsquery('simple', si.query_text)
      ) end as relevance
    from public.businesses b
    cross join search_input si
    left join public.business_categories c on c.id = b.category_id
    left join public.universities u on u.id = b.university_id
    left join public.colleges cl on cl.id = b.college_id
    where b.status = 'approved'
      and (p_category_id is null or b.category_id = p_category_id)
      and (p_university_id is null or b.university_id = p_university_id)
      and (p_college_id is null or b.college_id = p_college_id)
      and (nullif(trim(p_city), '') is null or b.city ilike '%' || trim(p_city) || '%')
      and (p_business_type is null or b.business_type = p_business_type)
      and (not p_featured_only or b.featured_until > now())
      and (
        si.query_text is null
        or to_tsvector('simple', coalesce(b.name, '') || ' ' || coalesce(b.description, '') || ' ' || coalesce(b.city, '') || ' ' || coalesce(b.state, ''))
          @@ websearch_to_tsquery('simple', si.query_text)
        or exists (
          select 1 from public.business_products bp
          where bp.business_id = b.id and bp.status = 'published'
            and to_tsvector('simple', coalesce(bp.title, '') || ' ' || coalesce(bp.description, ''))
              @@ websearch_to_tsquery('simple', si.query_text)
        )
      )
  )
  select
    m.id, m.name, m.slug, m.business_type, m.description, m.city, m.state,
    m.logo_path, m.cover_path, m.category_id, m.category_name, m.university_id,
    m.university_name, m.college_id, m.college_name, m.created_at, m.is_sponsored, m.placement_label
  from matched m
  order by
    case when p_sort = 'featured' and m.is_sponsored then 0 else 1 end,
    case when p_sort = 'relevance' and nullif(trim(p_query), '') is not null then m.relevance else null end desc nulls last,
    m.created_at desc,
    m.id
  limit greatest(1, least(coalesce(p_limit, 12), 48))
  offset greatest(coalesce(p_offset, 0), 0);
$$;

revoke all on function public.search_business_hub(text, uuid, uuid, uuid, text, text, text, boolean, integer, integer) from public;
grant execute on function public.search_business_hub(text, uuid, uuid, uuid, text, text, text, boolean, integer, integer) to anon, authenticated;


