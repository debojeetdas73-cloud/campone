
-- 1. COLLEGES TABLE
CREATE TABLE public.colleges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  university_id UUID NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  code TEXT,
  is_independent BOOLEAN NOT NULL DEFAULT false,
  logo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.colleges TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.colleges TO authenticated;
GRANT ALL ON public.colleges TO service_role;
ALTER TABLE public.colleges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read colleges" ON public.colleges FOR SELECT USING (true);
CREATE POLICY "admin manage colleges" ON public.colleges FOR ALL USING (has_role(auth.uid(),'admin')) WITH CHECK (has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_colleges_upd BEFORE UPDATE ON public.colleges FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 2. Add college_id to relevant tables (nullable = existing rows untouched)
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS college_id UUID REFERENCES public.colleges(id) ON DELETE SET NULL;
ALTER TABLE public.departments ADD COLUMN IF NOT EXISTS college_id UUID REFERENCES public.colleges(id) ON DELETE SET NULL;
ALTER TABLE public.role_assignments ADD COLUMN IF NOT EXISTS college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE;

-- 3. Helper
CREATE OR REPLACE FUNCTION public.current_college_id()
RETURNS UUID LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$
  SELECT college_id FROM public.profiles WHERE user_id = auth.uid();
$$;
REVOKE EXECUTE ON FUNCTION public.current_college_id() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_college_id() TO authenticated;

-- 4. ATTENDANCE
CREATE TABLE public.attendance_subjects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  code TEXT,
  target_percent INTEGER NOT NULL DEFAULT 75 CHECK (target_percent BETWEEN 1 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.attendance_subjects TO authenticated;
GRANT ALL ON public.attendance_subjects TO service_role;
ALTER TABLE public.attendance_subjects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "att subj own" ON public.attendance_subjects FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE TRIGGER trg_att_subj_upd BEFORE UPDATE ON public.attendance_subjects FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE public.attendance_records (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_id UUID NOT NULL REFERENCES public.attendance_subjects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL CHECK (status IN ('present','absent','cancelled')),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_att_rec_subject ON public.attendance_records(subject_id, date DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.attendance_records TO authenticated;
GRANT ALL ON public.attendance_records TO service_role;
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "att rec own" ON public.attendance_records FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE TRIGGER trg_att_rec_upd BEFORE UPDATE ON public.attendance_records FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 5. Marketplace & Lost-found university_admin scoped moderation
DROP POLICY IF EXISTS "market delete own" ON public.marketplace_items;
DROP POLICY IF EXISTS "market update own" ON public.marketplace_items;
CREATE POLICY "market delete (owner/mod)" ON public.marketplace_items FOR DELETE
  USING (seller_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));
CREATE POLICY "market update (owner/mod)" ON public.marketplace_items FOR UPDATE
  USING (seller_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid))
  WITH CHECK (seller_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));

DROP POLICY IF EXISTS "lf delete own" ON public.lost_found;
DROP POLICY IF EXISTS "lf update own" ON public.lost_found;
CREATE POLICY "lf delete (owner/mod)" ON public.lost_found FOR DELETE
  USING (reporter_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));
CREATE POLICY "lf update (owner/mod)" ON public.lost_found FOR UPDATE
  USING (reporter_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid))
  WITH CHECK (reporter_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));

-- 6. Exam routines: university_admin moderation
DROP POLICY IF EXISTS "delete exam routines in own dept" ON public.exam_routines;
DROP POLICY IF EXISTS "update exam routines in own dept" ON public.exam_routines;
CREATE POLICY "exam del (owner/mod)" ON public.exam_routines FOR DELETE
  USING (uploader_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'dept_moderator', university_id, department_id)
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));
CREATE POLICY "exam upd (owner/mod)" ON public.exam_routines FOR UPDATE
  USING (uploader_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'dept_moderator', university_id, department_id)
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid))
  WITH CHECK (uploader_id = auth.uid() OR has_role(auth.uid(),'admin')
    OR has_scoped_role(auth.uid(),'dept_moderator', university_id, department_id)
    OR has_scoped_role(auth.uid(),'university_admin', university_id, NULL::uuid));
