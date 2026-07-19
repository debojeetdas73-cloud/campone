
-- role_assignments
CREATE TABLE public.role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  university_id UUID REFERENCES public.universities(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE CASCADE,
  granted_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX role_assignments_uniq ON public.role_assignments (user_id, role, COALESCE(university_id,'00000000-0000-0000-0000-000000000000'), COALESCE(department_id,'00000000-0000-0000-0000-000000000000'));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.role_assignments TO authenticated;
GRANT ALL ON public.role_assignments TO service_role;
ALTER TABLE public.role_assignments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "admins read all role_assignments" ON public.role_assignments FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "users read own role_assignments" ON public.role_assignments FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "admins insert role_assignments" ON public.role_assignments FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins update role_assignments" ON public.role_assignments FOR UPDATE USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins delete role_assignments" ON public.role_assignments FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- has_scoped_role helper
CREATE OR REPLACE FUNCTION public.has_scoped_role(_user_id uuid, _role public.app_role, _university uuid, _department uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.role_assignments
    WHERE user_id = _user_id
      AND role = _role
      AND (university_id IS NULL OR university_id = _university)
      AND (department_id IS NULL OR department_id = _department)
  );
$$;
REVOKE ALL ON FUNCTION public.has_scoped_role(uuid, public.app_role, uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_scoped_role(uuid, public.app_role, uuid, uuid) TO authenticated;

-- Extend notes/pyqs delete+update policies (with roles now committed)
DROP POLICY IF EXISTS "delete own notes" ON public.notes;
CREATE POLICY "delete notes (owner or mod)" ON public.notes FOR DELETE USING (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
DROP POLICY IF EXISTS "update own notes" ON public.notes;
CREATE POLICY "update notes (owner or mod)" ON public.notes FOR UPDATE USING (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
) WITH CHECK (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
DROP POLICY IF EXISTS "delete own pyqs" ON public.pyqs;
CREATE POLICY "delete pyqs (owner or mod)" ON public.pyqs FOR DELETE USING (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
DROP POLICY IF EXISTS "update own pyqs" ON public.pyqs;
CREATE POLICY "update pyqs (owner or mod)" ON public.pyqs FOR UPDATE USING (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
) WITH CHECK (
  uploader_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.has_scoped_role(auth.uid(), 'dept_moderator'::public.app_role, university_id, department_id)
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);

-- projects
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  github_url TEXT, demo_url TEXT, cover_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "projects read" ON public.projects FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "projects insert own" ON public.projects FOR INSERT WITH CHECK (owner_id = auth.uid() AND university_id = public.current_university_id());
CREATE POLICY "projects update own" ON public.projects FOR UPDATE USING (owner_id = auth.uid() OR public.has_role(auth.uid(),'admin')) WITH CHECK (owner_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "projects delete own" ON public.projects FOR DELETE USING (owner_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER tg_projects_updated BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- internships
CREATE TABLE public.internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  posted_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  title TEXT NOT NULL, company TEXT NOT NULL,
  location TEXT, stipend TEXT, apply_url TEXT, deadline DATE, description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.internships TO authenticated;
GRANT ALL ON public.internships TO service_role;
ALTER TABLE public.internships ENABLE ROW LEVEL SECURITY;
CREATE POLICY "internships read" ON public.internships FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "internships insert own" ON public.internships FOR INSERT WITH CHECK (posted_by = auth.uid() AND university_id = public.current_university_id());
CREATE POLICY "internships update own" ON public.internships FOR UPDATE USING (posted_by = auth.uid() OR public.has_role(auth.uid(),'admin')) WITH CHECK (posted_by = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "internships delete own" ON public.internships FOR DELETE USING (posted_by = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER tg_internships_updated BEFORE UPDATE ON public.internships FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- marketplace_items
CREATE TABLE public.marketplace_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  title TEXT NOT NULL, description TEXT,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  category TEXT, condition TEXT,
  images TEXT[] NOT NULL DEFAULT '{}', contact TEXT,
  status TEXT NOT NULL DEFAULT 'available',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.marketplace_items TO authenticated;
GRANT ALL ON public.marketplace_items TO service_role;
ALTER TABLE public.marketplace_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "market read" ON public.marketplace_items FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "market insert own" ON public.marketplace_items FOR INSERT WITH CHECK (seller_id = auth.uid() AND university_id = public.current_university_id());
CREATE POLICY "market update own" ON public.marketplace_items FOR UPDATE USING (seller_id = auth.uid() OR public.has_role(auth.uid(),'admin')) WITH CHECK (seller_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "market delete own" ON public.marketplace_items FOR DELETE USING (seller_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER tg_market_updated BEFORE UPDATE ON public.marketplace_items FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- lost_found
CREATE TABLE public.lost_found (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('lost','found')),
  title TEXT NOT NULL, description TEXT, location TEXT, contact TEXT, image_url TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lost_found TO authenticated;
GRANT ALL ON public.lost_found TO service_role;
ALTER TABLE public.lost_found ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lf read" ON public.lost_found FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "lf insert own" ON public.lost_found FOR INSERT WITH CHECK (reporter_id = auth.uid() AND university_id = public.current_university_id());
CREATE POLICY "lf update own" ON public.lost_found FOR UPDATE USING (reporter_id = auth.uid() OR public.has_role(auth.uid(),'admin')) WITH CHECK (reporter_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "lf delete own" ON public.lost_found FOR DELETE USING (reporter_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER tg_lf_updated BEFORE UPDATE ON public.lost_found FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- downloads
CREATE TABLE public.downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  uploader_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  title TEXT NOT NULL, description TEXT, category TEXT,
  file_url TEXT NOT NULL, file_size BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.downloads TO authenticated;
GRANT ALL ON public.downloads TO service_role;
ALTER TABLE public.downloads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dl read" ON public.downloads FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "dl insert own" ON public.downloads FOR INSERT WITH CHECK (uploader_id = auth.uid() AND university_id = public.current_university_id());
CREATE POLICY "dl update own" ON public.downloads FOR UPDATE USING (uploader_id = auth.uid() OR public.has_role(auth.uid(),'admin')) WITH CHECK (uploader_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "dl delete own" ON public.downloads FOR DELETE USING (uploader_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER tg_dl_updated BEFORE UPDATE ON public.downloads FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- university_links
CREATE TABLE public.university_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id UUID NOT NULL REFERENCES public.universities(id) ON DELETE CASCADE,
  title TEXT NOT NULL, url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'other',
  description TEXT, icon TEXT,
  added_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.university_links TO authenticated;
GRANT ALL ON public.university_links TO service_role;
ALTER TABLE public.university_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ul read" ON public.university_links FOR SELECT USING (university_id = public.current_university_id() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "ul insert admin" ON public.university_links FOR INSERT WITH CHECK (
  public.has_role(auth.uid(),'admin')
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
CREATE POLICY "ul update admin" ON public.university_links FOR UPDATE USING (
  public.has_role(auth.uid(),'admin')
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
) WITH CHECK (
  public.has_role(auth.uid(),'admin')
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
CREATE POLICY "ul delete admin" ON public.university_links FOR DELETE USING (
  public.has_role(auth.uid(),'admin')
  OR public.has_scoped_role(auth.uid(), 'university_admin'::public.app_role, university_id, NULL)
);
CREATE TRIGGER tg_ul_updated BEFORE UPDATE ON public.university_links FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
