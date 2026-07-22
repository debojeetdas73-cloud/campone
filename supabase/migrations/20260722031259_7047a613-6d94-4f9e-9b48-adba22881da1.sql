
CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id uuid REFERENCES public.universities(id) ON DELETE CASCADE,
  college_id uuid REFERENCES public.colleges(id) ON DELETE CASCADE,
  department_id uuid REFERENCES public.departments(id) ON DELETE SET NULL,
  created_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  about text,
  poster_url text,
  registration_url text,
  event_url text,
  location text,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX events_uni_idx ON public.events(university_id);
CREATE INDEX events_college_idx ON public.events(college_id);
CREATE INDEX events_starts_idx ON public.events(starts_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.events TO authenticated;
GRANT ALL ON public.events TO service_role;

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "events viewable by campus" ON public.events FOR SELECT TO authenticated
USING (
  (university_id IS NOT NULL AND university_id = public.current_university_id())
  OR (college_id IS NOT NULL AND college_id = public.current_college_id())
);

CREATE POLICY "events insert own" ON public.events FOR INSERT TO authenticated
WITH CHECK (created_by = auth.uid());

CREATE POLICY "events update own or admin" ON public.events FOR UPDATE TO authenticated
USING (created_by = auth.uid() OR public.has_role(auth.uid(), 'admin')
       OR (university_id IS NOT NULL AND public.has_scoped_role(auth.uid(), 'university_admin', university_id, NULL)));

CREATE POLICY "events delete own or admin" ON public.events FOR DELETE TO authenticated
USING (created_by = auth.uid() OR public.has_role(auth.uid(), 'admin')
       OR (university_id IS NOT NULL AND public.has_scoped_role(auth.uid(), 'university_admin', university_id, NULL)));

CREATE TRIGGER events_set_updated_at BEFORE UPDATE ON public.events
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

ALTER PUBLICATION supabase_realtime ADD TABLE public.events;

-- Storage policies for the event-posters bucket
CREATE POLICY "event posters read authenticated" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'event-posters');
CREATE POLICY "event posters insert own" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'event-posters' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "event posters update own" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'event-posters' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "event posters delete own" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'event-posters' AND (storage.foldername(name))[1] = auth.uid()::text);
