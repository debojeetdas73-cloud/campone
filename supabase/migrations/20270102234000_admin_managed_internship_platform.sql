CREATE TABLE IF NOT EXISTS public.internship_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  website_url TEXT NOT NULL,
  internship_url TEXT,
  logo_url TEXT,
  category TEXT NOT NULL DEFAULT 'other',
  country TEXT NOT NULL DEFAULT 'India',
  state TEXT,
  location TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending',
  last_checked_at TIMESTAMPTZ,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  integration_type TEXT NOT NULL DEFAULT 'manual',
  source_category TEXT NOT NULL DEFAULT 'other',
  sync_status TEXT NOT NULL DEFAULT 'not_applicable',
  last_synced_at TIMESTAMPTZ,
  last_successful_sync_at TIMESTAMPTZ,
  last_error TEXT
);

ALTER TABLE public.internship_sources
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS internship_url TEXT,
  ADD COLUMN IF NOT EXISTS logo_url TEXT,
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'other',
  ADD COLUMN IF NOT EXISTS country TEXT NOT NULL DEFAULT 'India',
  ADD COLUMN IF NOT EXISTS state TEXT,
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS verification_status TEXT NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS last_checked_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS integration_type TEXT NOT NULL DEFAULT 'manual',
  ADD COLUMN IF NOT EXISTS source_category TEXT NOT NULL DEFAULT 'other',
  ADD COLUMN IF NOT EXISTS sync_status TEXT NOT NULL DEFAULT 'not_applicable',
  ADD COLUMN IF NOT EXISTS last_synced_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_successful_sync_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_error TEXT;

ALTER TABLE public.internship_sources
  ALTER COLUMN integration_type SET DEFAULT 'manual',
  ALTER COLUMN source_category SET DEFAULT 'other',
  ALTER COLUMN sync_status SET DEFAULT 'not_applicable';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.internship_sources'::regclass
      AND conname = 'internship_sources_url_check'
  ) THEN
    ALTER TABLE public.internship_sources
      ADD CONSTRAINT internship_sources_url_check
      CHECK (
        website_url ~* '^https?://[^[:space:]]+$'
        AND (internship_url IS NULL OR internship_url ~* '^https?://[^[:space:]]+$')
        AND (logo_url IS NULL OR logo_url ~* '^https?://[^[:space:]]+$')
      ) NOT VALID;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.internship_sources'::regclass
      AND conname = 'internship_sources_verification_check'
  ) THEN
    ALTER TABLE public.internship_sources
      ADD CONSTRAINT internship_sources_verification_check
      CHECK (verification_status IN ('pending', 'verified', 'rejected')) NOT VALID;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.internship_sources'::regclass
      AND conname = 'internship_sources_category_check'
  ) THEN
    ALTER TABLE public.internship_sources
      ADD CONSTRAINT internship_sources_category_check
      CHECK (category IN (
        'government', 'private_company', 'iit_nit_iiit', 'research',
        'university_educational', 'industrial', 'startup', 'ngo', 'other'
      )) NOT VALID;
  END IF;
END;
$$;

CREATE TABLE IF NOT EXISTS public.internship_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID REFERENCES public.internship_sources(id) ON DELETE SET NULL,
  external_id TEXT,
  dedup_fingerprint TEXT,
  company TEXT,
  apply_url TEXT,
  deadline DATE,
  academic_streams TEXT[],
  skills TEXT[],
  title TEXT NOT NULL,
  organisation_name TEXT NOT NULL,
  organisation_logo TEXT,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  internship_type TEXT,
  eligible_streams TEXT[] NOT NULL DEFAULT '{}',
  eligible_courses TEXT[] NOT NULL DEFAULT '{}',
  eligible_years TEXT[] NOT NULL DEFAULT '{}',
  required_skills TEXT[] NOT NULL DEFAULT '{}',
  location TEXT,
  city TEXT,
  state TEXT,
  country TEXT NOT NULL DEFAULT 'India',
  work_mode TEXT,
  duration TEXT,
  stipend_amount NUMERIC(12, 2),
  stipend_type TEXT NOT NULL DEFAULT 'not_disclosed',
  positions INTEGER,
  eligibility TEXT,
  application_url TEXT NOT NULL,
  source_url TEXT NOT NULL,
  published_at TIMESTAMPTZ,
  application_deadline DATE NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending',
  verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  contact_information TEXT,
  admin_notes TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  search_document TEXT NOT NULL DEFAULT '',
  search_document_vector TSVECTOR NOT NULL DEFAULT ''::tsvector,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.internship_listings
  ADD COLUMN IF NOT EXISTS organisation_name TEXT,
  ADD COLUMN IF NOT EXISTS organisation_logo TEXT,
  ADD COLUMN IF NOT EXISTS dedup_fingerprint TEXT,
  ADD COLUMN IF NOT EXISTS company TEXT,
  ADD COLUMN IF NOT EXISTS apply_url TEXT,
  ADD COLUMN IF NOT EXISTS deadline DATE,
  ADD COLUMN IF NOT EXISTS academic_streams TEXT[],
  ADD COLUMN IF NOT EXISTS skills TEXT[],
  ADD COLUMN IF NOT EXISTS eligible_streams TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS eligible_courses TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS eligible_years TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS required_skills TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS stipend_amount NUMERIC(12, 2),
  ADD COLUMN IF NOT EXISTS stipend_type TEXT NOT NULL DEFAULT 'not_disclosed',
  ADD COLUMN IF NOT EXISTS positions INTEGER,
  ADD COLUMN IF NOT EXISTS application_url TEXT,
  ADD COLUMN IF NOT EXISTS application_deadline DATE,
  ADD COLUMN IF NOT EXISTS verification_status TEXT NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS contact_information TEXT,
  ADD COLUMN IF NOT EXISTS admin_notes TEXT,
  ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS search_document TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS search_document_vector TSVECTOR NOT NULL DEFAULT ''::tsvector;

UPDATE public.internship_listings
SET organisation_name = COALESCE(organisation_name, company),
    application_url = COALESCE(application_url, apply_url),
    application_deadline = COALESCE(application_deadline, deadline),
    eligible_streams = CASE
      WHEN cardinality(eligible_streams) = 0 THEN COALESCE(academic_streams, '{}')
      ELSE eligible_streams
    END,
    required_skills = CASE
      WHEN cardinality(required_skills) = 0 THEN COALESCE(skills, '{}')
      ELSE required_skills
    END,
    published_at = CASE
      WHEN status = 'active' THEN COALESCE(published_at, created_at)
      ELSE published_at
    END
WHERE organisation_name IS NULL
   OR application_url IS NULL
   OR application_deadline IS NULL
   OR cardinality(eligible_streams) = 0
   OR cardinality(required_skills) = 0
   OR (status = 'active' AND published_at IS NULL);

DO $$
DECLARE
  source_fk RECORD;
  source_id_attnum SMALLINT;
BEGIN
  ALTER TABLE public.internship_listings ALTER COLUMN source_id DROP NOT NULL;
  SELECT attnum INTO source_id_attnum
  FROM pg_attribute
  WHERE attrelid = 'public.internship_listings'::regclass
    AND attname = 'source_id';

  FOR source_fk IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.internship_listings'::regclass
      AND contype = 'f'
      AND conkey = ARRAY[source_id_attnum]
  LOOP
    EXECUTE format(
      'ALTER TABLE public.internship_listings DROP CONSTRAINT %I',
      source_fk.conname
    );
  END LOOP;

  ALTER TABLE public.internship_listings
    ADD CONSTRAINT internship_listings_source_id_fkey
    FOREIGN KEY (source_id)
    REFERENCES public.internship_sources(id)
    ON DELETE SET NULL;
END;
$$;

DO $$
DECLARE
  constraint_record RECORD;
BEGIN
  FOR constraint_record IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.internship_listings'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) ILIKE '%status%'
  LOOP
    EXECUTE format(
      'ALTER TABLE public.internship_listings DROP CONSTRAINT %I',
      constraint_record.conname
    );
  END LOOP;
END;
$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_managed_status_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_managed_status_check
      CHECK (status IN ('draft', 'active', 'inactive', 'expired')) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_verification_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_verification_check
      CHECK (verification_status IN ('pending', 'verified', 'rejected')) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_category_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_category_check
      CHECK (category IN (
        'government', 'private_company', 'iit_nit_iiit', 'research',
        'university_educational', 'industrial', 'startup', 'ngo', 'other'
      )) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_publish_verified_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_publish_verified_check
      CHECK (status <> 'active' OR verification_status = 'verified') NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_required_fields_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_required_fields_check
      CHECK (
        title IS NOT NULL
        AND organisation_name IS NOT NULL
        AND description IS NOT NULL
        AND category IS NOT NULL
        AND application_url IS NOT NULL
        AND source_url IS NOT NULL
        AND application_url ~* '^https?://[^[:space:]]+$'
        AND source_url ~* '^https?://[^[:space:]]+$'
        AND application_deadline IS NOT NULL
      ) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_nonnegative_stipend_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_nonnegative_stipend_check
      CHECK (stipend_amount IS NULL OR stipend_amount >= 0) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_positions_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_positions_check
      CHECK (positions IS NULL OR positions > 0) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_stipend_type_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_stipend_type_check
      CHECK (stipend_type IN ('paid', 'unpaid', 'not_disclosed')) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'public.internship_listings'::regclass AND conname = 'internship_listings_work_mode_check') THEN
    ALTER TABLE public.internship_listings ADD CONSTRAINT internship_listings_work_mode_check
      CHECK (work_mode IS NULL OR work_mode IN ('remote', 'hybrid', 'on_site')) NOT VALID;
  END IF;
END;
$$;

CREATE TABLE IF NOT EXISTS public.apprenticeship_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID REFERENCES public.internship_sources(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  organisation_name TEXT NOT NULL,
  organisation_logo TEXT,
  description TEXT NOT NULL,
  location TEXT,
  city TEXT,
  state TEXT,
  country TEXT NOT NULL DEFAULT 'India',
  eligible_streams TEXT[] NOT NULL DEFAULT '{}',
  required_skills TEXT[] NOT NULL DEFAULT '{}',
  eligibility TEXT,
  duration TEXT,
  stipend_amount NUMERIC(12, 2),
  application_url TEXT NOT NULL,
  source_url TEXT NOT NULL,
  application_deadline DATE NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending',
  verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (status IN ('draft', 'active', 'inactive')),
  CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  CHECK (status <> 'active' OR verification_status = 'verified'),
  CHECK (stipend_amount IS NULL OR stipend_amount >= 0),
  CHECK (application_url ~* '^https?://[^[:space:]]+$'),
  CHECK (source_url ~* '^https?://[^[:space:]]+$')
);

CREATE TABLE IF NOT EXISTS public.internship_admin_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  listing_id UUID,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.internship_cleanup_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deleted_count INTEGER NOT NULL DEFAULT 0 CHECK (deleted_count >= 0),
  executed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.set_internship_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_internship_search_document()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.search_document := concat_ws(
    ' ',
    NEW.title,
    NEW.organisation_name,
    NEW.description,
    NEW.category,
    NEW.location,
    NEW.city,
    NEW.state,
    NEW.eligibility,
    array_to_string(NEW.eligible_streams, ' '),
    array_to_string(NEW.required_skills, ' ')
  );
  NEW.search_document_vector := to_tsvector('simple'::regconfig, NEW.search_document);
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_managed_internship_compatibility_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
DECLARE
  row_json JSONB;
BEGIN
  row_json := to_jsonb(NEW);
  NEW := jsonb_populate_record(
    NEW,
    jsonb_build_object(
      'company', COALESCE(row_json->>'company', NEW.organisation_name),
      'apply_url', COALESCE(row_json->>'apply_url', NEW.application_url),
      'deadline', COALESCE(row_json->>'deadline', NEW.application_deadline),
      'academic_streams', COALESCE(row_json->'academic_streams', to_jsonb(NEW.eligible_streams)),
      'skills', COALESCE(row_json->'skills', to_jsonb(NEW.required_skills)),
      'dedup_fingerprint', COALESCE(
        row_json->>'dedup_fingerprint',
        md5(concat_ws('|', NEW.source_id, lower(btrim(NEW.title)),
          lower(btrim(NEW.organisation_name)), lower(btrim(NEW.application_url))))
      )
    )
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_internship_publication_metadata()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.verification_status = 'verified'
     AND (
       TG_OP = 'INSERT'
       OR OLD.verification_status IS DISTINCT FROM 'verified'
     ) THEN
    NEW.verified_by := auth.uid();
    NEW.verified_at := now();
  END IF;

  IF NEW.status = 'active'
     AND (
       TG_OP = 'INSERT'
       OR OLD.status IS DISTINCT FROM 'active'
       OR NEW.published_at IS NULL
     ) THEN
    IF NEW.verification_status <> 'verified' THEN
      RAISE EXCEPTION 'Only verified opportunities can be published';
    END IF;
    NEW.published_at := now();
  END IF;

  IF NEW.status = 'active' AND NEW.verification_status <> 'verified' THEN
    RAISE EXCEPTION 'Only verified opportunities can remain published';
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.log_internship_admin_activity()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  entity_id_value UUID;
  entity_title TEXT;
  entity_status TEXT;
  entity_type_value TEXT := TG_TABLE_NAME;
BEGIN
  IF TG_OP = 'DELETE' THEN
    entity_id_value := OLD.id;
    entity_title := COALESCE(
      to_jsonb(OLD)->>'title',
      to_jsonb(OLD)->>'name',
      to_jsonb(OLD)->>'organisation_name'
    );
    entity_status := to_jsonb(OLD)->>'status';
  ELSE
    entity_id_value := NEW.id;
    entity_title := COALESCE(
      to_jsonb(NEW)->>'title',
      to_jsonb(NEW)->>'name',
      to_jsonb(NEW)->>'organisation_name'
    );
    entity_status := to_jsonb(NEW)->>'status';
  END IF;

  INSERT INTO public.internship_admin_activity (
    admin_user_id, action, entity_type, entity_id, listing_id, details
  ) VALUES (
    auth.uid(),
    lower(TG_OP),
    entity_type_value,
    entity_id_value,
    CASE WHEN entity_type_value = 'internship_listings' THEN entity_id_value END,
    jsonb_strip_nulls(jsonb_build_object('title', entity_title, 'status', entity_status))
  );

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.prevent_duplicate_internship_application_url()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.application_url IS NULL THEN
    RETURN NEW;
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext(lower(btrim(NEW.application_url))));

  IF EXISTS (
    SELECT 1
    FROM public.internship_listings AS existing
    WHERE lower(btrim(existing.application_url)) = lower(btrim(NEW.application_url))
      AND existing.id IS DISTINCT FROM NEW.id
  ) THEN
    RAISE EXCEPTION 'An internship with this application URL already exists'
      USING ERRCODE = 'unique_violation';
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_apprenticeship_publication_metadata()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.verification_status = 'verified'
     AND (
       TG_OP = 'INSERT'
       OR OLD.verification_status IS DISTINCT FROM 'verified'
     ) THEN
    NEW.verified_by := auth.uid();
    NEW.verified_at := now();
  END IF;

  IF NEW.status = 'active' THEN
    IF NEW.verification_status <> 'verified' THEN
      RAISE EXCEPTION 'Only verified apprenticeships can be published';
    END IF;
    IF TG_OP = 'INSERT'
       OR OLD.status IS DISTINCT FROM 'active'
       OR NEW.published_at IS NULL THEN
      NEW.published_at := now();
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.search_managed_internships(
  p_search TEXT DEFAULT NULL,
  p_category TEXT DEFAULT NULL,
  p_stream TEXT DEFAULT NULL,
  p_location TEXT DEFAULT NULL,
  p_state TEXT DEFAULT NULL,
  p_city TEXT DEFAULT NULL,
  p_work_mode TEXT DEFAULT NULL,
  p_stipend_type TEXT DEFAULT NULL,
  p_min_stipend NUMERIC DEFAULT NULL,
  p_max_stipend NUMERIC DEFAULT NULL,
  p_duration TEXT DEFAULT NULL,
  p_deadline_within_days INTEGER DEFAULT NULL
)
RETURNS SETOF public.internship_listings
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
  SELECT listing.*
  FROM public.internship_listings AS listing
  WHERE listing.status = 'active'
    AND listing.verification_status = 'verified'
    AND listing.application_deadline >= (now() AT TIME ZONE 'Asia/Kolkata')::date
    AND (
      NULLIF(btrim(p_search), '') IS NULL
      OR listing.search_document_vector
        @@ websearch_to_tsquery('simple'::regconfig, p_search)
    )
    AND (p_category IS NULL OR listing.category = p_category)
    AND (p_stream IS NULL OR p_stream = ANY(listing.eligible_streams))
    AND (
      p_location IS NULL
      OR concat_ws(' ', listing.location, listing.city, listing.state) ILIKE '%' || p_location || '%'
    )
    AND (p_state IS NULL OR listing.state ILIKE '%' || p_state || '%')
    AND (p_city IS NULL OR listing.city ILIKE '%' || p_city || '%')
    AND (p_work_mode IS NULL OR listing.work_mode = p_work_mode)
    AND (p_stipend_type IS NULL OR listing.stipend_type = p_stipend_type)
    AND (p_min_stipend IS NULL OR listing.stipend_amount >= p_min_stipend)
    AND (p_max_stipend IS NULL OR listing.stipend_amount <= p_max_stipend)
    AND (p_duration IS NULL OR listing.duration ILIKE '%' || p_duration || '%')
    AND (
      p_deadline_within_days IS NULL
      OR listing.application_deadline <=
        (now() AT TIME ZONE 'Asia/Kolkata')::date + p_deadline_within_days
    )
  ORDER BY listing.application_deadline ASC, listing.published_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.cleanup_expired_internship_listings()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  deleted_rows INTEGER;
BEGIN
  DELETE FROM public.internship_listings
  WHERE published_at IS NOT NULL
    AND application_deadline < (now() AT TIME ZONE 'Asia/Kolkata')::date;

  GET DIAGNOSTICS deleted_rows = ROW_COUNT;

  INSERT INTO public.internship_cleanup_runs (deleted_count)
  VALUES (deleted_rows);

  RETURN deleted_rows;
END;
$$;

DO $$
DECLARE
  existing_job_count INTEGER;
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron')
     AND to_regnamespace('cron') IS NOT NULL THEN
    EXECUTE 'SELECT count(*) FROM cron.job WHERE jobname = $1'
      INTO existing_job_count
      USING 'campone-expired-internship-cleanup';

    IF existing_job_count = 0 THEN
      EXECUTE 'SELECT cron.schedule($1, $2, $3)'
        USING
          'campone-expired-internship-cleanup',
          '0 * * * *',
          'SELECT public.cleanup_expired_internship_listings();';
    END IF;
  ELSE
    RAISE NOTICE 'pg_cron is not installed in this database; internship cleanup was not scheduled.';
  END IF;
END;
$$;

DROP TRIGGER IF EXISTS internship_sources_updated_at ON public.internship_sources;
CREATE TRIGGER internship_sources_updated_at
  BEFORE UPDATE ON public.internship_sources
  FOR EACH ROW EXECUTE FUNCTION public.set_internship_updated_at();

DROP TRIGGER IF EXISTS internship_listings_updated_at ON public.internship_listings;
CREATE TRIGGER internship_listings_updated_at
  BEFORE UPDATE ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_internship_updated_at();

DROP TRIGGER IF EXISTS internship_listings_compatibility ON public.internship_listings;
CREATE TRIGGER internship_listings_compatibility
  BEFORE INSERT OR UPDATE ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_managed_internship_compatibility_fields();

DROP TRIGGER IF EXISTS internship_listings_search_document ON public.internship_listings;
CREATE TRIGGER internship_listings_search_document
  BEFORE INSERT OR UPDATE ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_internship_search_document();

UPDATE public.internship_listings
SET search_document = search_document
WHERE search_document_vector = ''::tsvector;

DROP TRIGGER IF EXISTS internship_listings_prevent_duplicate_url ON public.internship_listings;
CREATE TRIGGER internship_listings_prevent_duplicate_url
  BEFORE INSERT OR UPDATE OF application_url ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.prevent_duplicate_internship_application_url();

DROP TRIGGER IF EXISTS internship_listings_publication_metadata ON public.internship_listings;
CREATE TRIGGER internship_listings_publication_metadata
  BEFORE INSERT OR UPDATE ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_internship_publication_metadata();

DROP TRIGGER IF EXISTS internship_sources_activity ON public.internship_sources;
CREATE TRIGGER internship_sources_activity
  AFTER INSERT OR UPDATE OR DELETE ON public.internship_sources
  FOR EACH ROW EXECUTE FUNCTION public.log_internship_admin_activity();

DROP TRIGGER IF EXISTS internship_listings_activity ON public.internship_listings;
CREATE TRIGGER internship_listings_activity
  AFTER INSERT OR UPDATE OR DELETE ON public.internship_listings
  FOR EACH ROW EXECUTE FUNCTION public.log_internship_admin_activity();

DROP TRIGGER IF EXISTS apprenticeship_listings_updated_at ON public.apprenticeship_listings;
CREATE TRIGGER apprenticeship_listings_updated_at
  BEFORE UPDATE ON public.apprenticeship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_internship_updated_at();

DROP TRIGGER IF EXISTS apprenticeship_listings_publication_metadata ON public.apprenticeship_listings;
CREATE TRIGGER apprenticeship_listings_publication_metadata
  BEFORE INSERT OR UPDATE ON public.apprenticeship_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_apprenticeship_publication_metadata();

DROP TRIGGER IF EXISTS apprenticeship_listings_activity ON public.apprenticeship_listings;
CREATE TRIGGER apprenticeship_listings_activity
  AFTER INSERT OR UPDATE OR DELETE ON public.apprenticeship_listings
  FOR EACH ROW EXECUTE FUNCTION public.log_internship_admin_activity();

CREATE INDEX IF NOT EXISTS internship_sources_active_category_idx
  ON public.internship_sources (is_active, category, name);
CREATE INDEX IF NOT EXISTS internship_listings_student_deadline_idx
  ON public.internship_listings (application_deadline, published_at DESC)
  WHERE status = 'active' AND verification_status = 'verified';
CREATE INDEX IF NOT EXISTS internship_listings_source_id_idx
  ON public.internship_listings (source_id);
CREATE INDEX IF NOT EXISTS internship_listings_category_idx
  ON public.internship_listings (category, status);
CREATE INDEX IF NOT EXISTS internship_listings_location_idx
  ON public.internship_listings (state, city);
CREATE INDEX IF NOT EXISTS internship_listings_streams_idx
  ON public.internship_listings USING GIN (eligible_streams);
CREATE INDEX IF NOT EXISTS internship_listings_skills_idx
  ON public.internship_listings USING GIN (required_skills);
DROP INDEX IF EXISTS public.internship_listings_search_document_idx;
CREATE INDEX internship_listings_search_document_idx
  ON public.internship_listings USING GIN (search_document_vector);
DROP INDEX IF EXISTS public.internship_listings_application_url_idx;
CREATE INDEX internship_listings_application_url_idx
  ON public.internship_listings (application_url)
  WHERE application_url IS NOT NULL;
CREATE INDEX IF NOT EXISTS internship_listings_cleanup_idx
  ON public.internship_listings (application_deadline)
  WHERE published_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS apprenticeship_student_deadline_idx
  ON public.apprenticeship_listings (application_deadline, published_at DESC)
  WHERE status = 'active' AND verification_status = 'verified';
CREATE INDEX IF NOT EXISTS internship_activity_created_at_idx
  ON public.internship_admin_activity (created_at DESC);
CREATE INDEX IF NOT EXISTS internship_cleanup_runs_executed_at_idx
  ON public.internship_cleanup_runs (executed_at DESC);

ALTER TABLE public.internship_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internship_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apprenticeship_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internship_admin_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internship_cleanup_runs ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.internship_sources FROM PUBLIC, anon;
REVOKE ALL ON public.internship_listings FROM PUBLIC, anon;
REVOKE ALL ON public.apprenticeship_listings FROM PUBLIC, anon;
REVOKE ALL ON public.internship_admin_activity FROM PUBLIC, anon;
REVOKE ALL ON public.internship_cleanup_runs FROM PUBLIC, anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.internship_sources TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.internship_listings TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.apprenticeship_listings TO authenticated;
GRANT SELECT ON public.internship_admin_activity TO authenticated;
GRANT SELECT ON public.internship_cleanup_runs TO authenticated;
GRANT ALL ON public.internship_sources TO service_role;
GRANT ALL ON public.internship_listings TO service_role;
GRANT ALL ON public.apprenticeship_listings TO service_role;
GRANT ALL ON public.internship_admin_activity TO service_role;
GRANT ALL ON public.internship_cleanup_runs TO service_role;

DROP POLICY IF EXISTS "managed sources public read" ON public.internship_sources;
DROP POLICY IF EXISTS "managed sources admin manage" ON public.internship_sources;
DROP POLICY IF EXISTS "managed sources restrict visibility" ON public.internship_sources;
DROP POLICY IF EXISTS "managed sources restrict insert" ON public.internship_sources;
DROP POLICY IF EXISTS "managed sources restrict update" ON public.internship_sources;
DROP POLICY IF EXISTS "managed sources restrict delete" ON public.internship_sources;
CREATE POLICY "managed sources public read"
  ON public.internship_sources FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (is_active AND verification_status = 'verified')
  );
CREATE POLICY "managed sources restrict visibility"
  ON public.internship_sources AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (is_active AND verification_status = 'verified')
  );
CREATE POLICY "managed sources admin manage"
  ON public.internship_sources FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed sources restrict insert"
  ON public.internship_sources AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed sources restrict update"
  ON public.internship_sources AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed sources restrict delete"
  ON public.internship_sources AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "managed internships public read" ON public.internship_listings;
DROP POLICY IF EXISTS "managed internships admin manage" ON public.internship_listings;
DROP POLICY IF EXISTS "managed internships restrict visibility" ON public.internship_listings;
DROP POLICY IF EXISTS "managed internships restrict insert" ON public.internship_listings;
DROP POLICY IF EXISTS "managed internships restrict update" ON public.internship_listings;
DROP POLICY IF EXISTS "managed internships restrict delete" ON public.internship_listings;
CREATE POLICY "managed internships public read"
  ON public.internship_listings FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (
      status = 'active'
      AND verification_status = 'verified'
      AND application_deadline >= (now() AT TIME ZONE 'Asia/Kolkata')::date
    )
  );
CREATE POLICY "managed internships restrict visibility"
  ON public.internship_listings AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (
      status = 'active'
      AND verification_status = 'verified'
      AND application_deadline >= (now() AT TIME ZONE 'Asia/Kolkata')::date
    )
  );
CREATE POLICY "managed internships admin manage"
  ON public.internship_listings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed internships restrict insert"
  ON public.internship_listings AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed internships restrict update"
  ON public.internship_listings AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed internships restrict delete"
  ON public.internship_listings AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "managed apprenticeships public read" ON public.apprenticeship_listings;
DROP POLICY IF EXISTS "managed apprenticeships admin manage" ON public.apprenticeship_listings;
DROP POLICY IF EXISTS "managed apprenticeships restrict visibility" ON public.apprenticeship_listings;
DROP POLICY IF EXISTS "managed apprenticeships restrict insert" ON public.apprenticeship_listings;
DROP POLICY IF EXISTS "managed apprenticeships restrict update" ON public.apprenticeship_listings;
DROP POLICY IF EXISTS "managed apprenticeships restrict delete" ON public.apprenticeship_listings;
CREATE POLICY "managed apprenticeships public read"
  ON public.apprenticeship_listings FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (
      status = 'active'
      AND verification_status = 'verified'
      AND application_deadline >= (now() AT TIME ZONE 'Asia/Kolkata')::date
    )
  );
CREATE POLICY "managed apprenticeships restrict visibility"
  ON public.apprenticeship_listings AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (
      status = 'active'
      AND verification_status = 'verified'
      AND application_deadline >= (now() AT TIME ZONE 'Asia/Kolkata')::date
    )
  );
CREATE POLICY "managed apprenticeships admin manage"
  ON public.apprenticeship_listings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed apprenticeships restrict insert"
  ON public.apprenticeship_listings AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed apprenticeships restrict update"
  ON public.apprenticeship_listings AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed apprenticeships restrict delete"
  ON public.apprenticeship_listings AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "internship activity admins read" ON public.internship_admin_activity;
DROP POLICY IF EXISTS "internship cleanup admins read" ON public.internship_cleanup_runs;
CREATE POLICY "internship activity admins read"
  ON public.internship_admin_activity FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "internship cleanup admins read"
  ON public.internship_cleanup_runs FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

REVOKE ALL ON FUNCTION public.search_managed_internships(
  TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, NUMERIC, NUMERIC, TEXT, INTEGER
) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.search_managed_internships(
  TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, NUMERIC, NUMERIC, TEXT, INTEGER
) TO authenticated;
DROP FUNCTION IF EXISTS public.search_internship_listings(
  TEXT, TEXT, TEXT, TEXT, INTEGER, TEXT, TEXT, TEXT, TEXT
);
REVOKE ALL ON FUNCTION public.cleanup_expired_internship_listings() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_internship_listings() TO service_role;

DROP POLICY IF EXISTS "internships insert own" ON public.internships;
DROP POLICY IF EXISTS "internships update own" ON public.internships;
DROP POLICY IF EXISTS "internships delete own" ON public.internships;
DROP POLICY IF EXISTS "managed legacy internships admin manage" ON public.internships;
DROP POLICY IF EXISTS "managed legacy internships restrict insert" ON public.internships;
DROP POLICY IF EXISTS "managed legacy internships restrict update" ON public.internships;
DROP POLICY IF EXISTS "managed legacy internships restrict delete" ON public.internships;
CREATE POLICY "managed legacy internships admin manage"
  ON public.internships FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed legacy internships restrict insert"
  ON public.internships AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed legacy internships restrict update"
  ON public.internships AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "managed legacy internships restrict delete"
  ON public.internships AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));
