CREATE TABLE public.backlogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject_id uuid REFERENCES public.subjects(id) ON DELETE SET NULL,
  subject_name text NOT NULL,
  semester_label text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  exam_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.backlogs TO authenticated;
GRANT ALL ON public.backlogs TO service_role;

ALTER TABLE public.backlogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage their own backlogs"
  ON public.backlogs FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER trg_backlogs_upd BEFORE UPDATE ON public.backlogs
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE INDEX idx_backlogs_user ON public.backlogs(user_id);
CREATE INDEX idx_backlogs_exam_date ON public.backlogs(exam_date) WHERE status = 'pending';

CREATE TABLE public.backlog_reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  backlog_id uuid NOT NULL REFERENCES public.backlogs(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  milestone text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (backlog_id, milestone)
);

GRANT SELECT ON public.backlog_reminders TO authenticated;
GRANT ALL ON public.backlog_reminders TO service_role;

ALTER TABLE public.backlog_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own backlog reminders"
  ON public.backlog_reminders FOR SELECT TO authenticated
  USING (auth.uid() = user_id);