import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, FileText, Loader2, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/exam-routine")({
  component: ExamRoutinePage,
});

type ExamRow = { subject: string; date: string; time: string };
type Routine = {
  id: string; title: string; start_date: string | null; end_date: string | null;
  department_id: string; uploader_id: string; college_id: string | null;
  university_id: string | null; payload: unknown;
  document_path: string | null; document_name: string | null;
};

/*
 * THEME NOTE: everything below uses your shadcn tokens (bg-card, border-border,
 * text-muted-foreground, bg-primary …) so the profile Light/Dark switch restyles
 * the whole page automatically. Only the subject colours need explicit dark: variants.
 */
const HUES = [
  { chip: "bg-blue-500/10 border-blue-500 text-blue-800 dark:bg-blue-400/15 dark:border-blue-400 dark:text-blue-200", dot: "bg-blue-500" },
  { chip: "bg-emerald-500/10 border-emerald-500 text-emerald-800 dark:bg-emerald-400/15 dark:border-emerald-400 dark:text-emerald-200", dot: "bg-emerald-500" },
  { chip: "bg-amber-500/10 border-amber-500 text-amber-800 dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-200", dot: "bg-amber-500" },
  { chip: "bg-violet-500/10 border-violet-500 text-violet-800 dark:bg-violet-400/15 dark:border-violet-400 dark:text-violet-200", dot: "bg-violet-500" },
  { chip: "bg-rose-500/10 border-rose-500 text-rose-800 dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-200", dot: "bg-rose-500" },
  { chip: "bg-cyan-500/10 border-cyan-500 text-cyan-800 dark:bg-cyan-400/15 dark:border-cyan-400 dark:text-cyan-200", dot: "bg-cyan-500" },
];
// same subject → same colour everywhere (calendar, list, mobile)
const hueOf = (subject: string) => HUES[[...subject.toLowerCase().trim()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) % HUES.length];

function ExamRoutinePage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Routine | null>(null);
  const [deptId, setDeptId] = useState<string | undefined>(undefined);
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [selDay, setSelDay] = useState(() => toIso(new Date())); // mobile: selected day
  const refreshRoutineData = () => Promise.all([
    qc.invalidateQueries({ queryKey: ["exam-routines"] }),
    qc.invalidateQueries({ queryKey: ["dashboard-counts"] }),
    qc.invalidateQueries({ queryKey: ["dashboard-extras"] }),
  ]);

  const deptsQ = useQuery({
    queryKey: [
      "depts",
      p?.profile?.college_id,
      p?.profile?.university_id,
    ],
    enabled: !!p?.profile,

    queryFn: async () => {
      let query = supabase
        .from("departments")
        .select("id, name");

      if (p?.profile?.college_id) {
        query = query.eq("college_id", p.profile.college_id);
      } else {
        query = query.eq("university_id", p!.profile!.university_id!);
      }

      const { data } = await query.order("name");

      return data ?? [];
    },
  });

  const currentDept = p?.isAdmin
    ? deptId ?? p?.profile?.department_id ?? undefined
    : p?.profile?.department_id ?? undefined;

  const listQ = useQuery({
    queryKey: [
      "exam-routines",
      currentDept,
      p?.profile?.college_id,
      p?.profile?.university_id,
    ],
    enabled: !!currentDept,

    queryFn: async () => {
      let query = supabase
        .from("exam_routines")
        .select(
          "id, title, start_date, end_date, department_id, uploader_id, college_id, university_id, payload, document_path, document_name"
        )
        .eq("department_id", currentDept!);

      // match how the row was saved: same college, or (no college) same university
      if (p?.profile?.college_id) {
        query = query.eq("college_id", p.profile.college_id);
      } else {
        query = query.is("college_id", null).eq("university_id", p!.profile!.university_id!);
      }

      const { data, error } = await query.order("start_date", {
        ascending: true,
      });

      if (error) throw error;

      return (data ?? []) as Routine[];
    },
  });
  const del = useMutation({
    mutationFn: async (id: string) => {
      const doc = listQ.data?.find((r) => r.id === id)?.document_path;
      const { error } = await supabase.from("exam_routines").delete().eq("id", id);
      if (error) throw error;
      if (doc) await supabase.storage.from("exam-docs").remove([doc]); // best-effort cleanup
    },
    onSuccess: () => {
      toast.success("Deleted");
      void refreshRoutineData();
    },
    onError: (e) => toast.error((e as Error).message),
  });

  // All exams flattened across routines for calendar
  const allExams = useMemo(() => {
    const exams: Array<ExamRow & { routineId: string; routineTitle: string }> = [];
    (listQ.data ?? []).forEach((r) => {
      const rows = (r.payload as ExamRow[] | null) ?? [];
      rows.forEach((row) => exams.push({ ...row, routineId: r.id, routineTitle: r.title }));
    });
    return exams;
  }, [listQ.data]);

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekKeys = days.map(toIso);
  const weekExams = allExams.filter((e) => weekKeys.includes(e.date));

  // visible hours: 8am–6pm by default, grows if an exam falls outside
  const hStart = Math.min(8, ...allExams.map((e) => parseHour(e.time)));
  const hEnd = Math.max(17, ...allExams.map((e) => parseHour(e.time)));
  const hours = Array.from({ length: hEnd - hStart + 1 }, (_, i) => hStart + i);

  // next upcoming exam for the highlight card
  const nextExam = useMemo(() => {
    const now = toIso(new Date()) + " " + new Date().toTimeString().slice(0, 5);
    return [...allExams].filter((e) => `${e.date} ${e.time}` >= now).sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];
  }, [allExams]);

  function jumpTo(dateIso: string) {
    const d = fromIso(dateIso);
    setWeekStart(startOfWeek(d));
    setSelDay(dateIso);
  }
  function shiftWeek(n: number) {
    const w = addDays(weekStart, n * 7);
    setWeekStart(w);
    setSelDay(toIso(w));
  }
  const dayExams = allExams.filter((e) => e.date === selDay).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <AppShell title="Exam Routine">
      <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Exam Schedule</h1>
            <p className="text-sm text-muted-foreground">
              {p?.isAdmin
                ? "Weekly view — pick a department in your institution."
                : "Weekly view — exam schedule for your department."}
            </p>
          </div>
          <div className="flex w-full sm:w-auto items-center gap-2">
            {p?.isAdmin && (
              <Select value={currentDept} onValueChange={setDeptId}>
                <SelectTrigger className="flex-1 sm:w-64 h-10 rounded-xl bg-card font-medium"><SelectValue placeholder="Department" /></SelectTrigger>
                <SelectContent>
                  {deptsQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
            <Dialog open={open} onOpenChange={(nextOpen) => {
              setOpen(nextOpen);
              if (!nextOpen) setEditing(null);
            }}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditing(null)} className="h-10 rounded-xl px-4 font-semibold shadow-md shadow-primary/25 max-sm:fixed max-sm:bottom-5 max-sm:right-4 max-sm:z-30 max-sm:h-12 max-sm:rounded-full max-sm:px-5 max-sm:shadow-lg">
                  <Plus className="h-4 w-4 mr-1.5" />Add routine
                </Button>
              </DialogTrigger>
              {/* centered modal on desktop, bottom sheet on phones */}
              <DialogContent className="sm:max-w-2xl rounded-2xl p-0 gap-0 max-h-[92dvh] flex flex-col overflow-hidden max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0 max-sm:max-w-none max-sm:w-full max-sm:rounded-b-none max-sm:data-[state=open]:slide-in-from-bottom">
                <DialogHeader className="px-5 pt-5 pb-2 text-left">
                  <DialogTitle className="font-display text-xl">{editing ? "Edit exam routine" : "New exam routine"}</DialogTitle>
                  <DialogDescription>{editing ? "Update the routine details and exams." : "Fill this in once — we'll put every exam on your calendar."}</DialogDescription>
                </DialogHeader>
                <AddRoutineForm
                  key={editing?.id ?? "new"}
                  existing={editing ?? undefined}
                  onDone={(first) => {
                    setOpen(false);
                    setEditing(null);
                    void refreshRoutineData();
                    if (first) jumpTo(first);
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          {/* ─────────── Calendar ─────────── */}
          <Card className="rounded-2xl shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center justify-between gap-3 p-4 border-b border-border">
                <div>
                  <div className="font-display text-lg font-bold">{fmtMonth(weekStart)}</div>
                  <div className="text-xs text-muted-foreground">
                    {fmtDate(days[0])} — {fmtDate(days[6])} · {weekExams.length} exam{weekExams.length === 1 ? "" : "s"}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button size="icon" variant="ghost" className="h-9 w-9 rounded-xl" onClick={() => shiftWeek(-1)} aria-label="Previous week"><ChevronLeft className="h-4 w-4" /></Button>
                  <Button size="sm" variant="outline" className="rounded-xl font-semibold" onClick={() => jumpTo(toIso(new Date()))}>Today</Button>
                  <Button size="icon" variant="ghost" className="h-9 w-9 rounded-xl" onClick={() => shiftWeek(1)} aria-label="Next week"><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>

              {/* Mobile: day strip + agenda */}
              <div className="md:hidden">
                <div className="grid grid-cols-7 gap-1 p-3 border-b border-border">
                  {days.map((d) => {
                    const k = toIso(d);
                    const n = allExams.filter((e) => e.date === k).length;
                    const sel = k === selDay;
                    const today = isSameDay(d, new Date());
                    return (
                      <button key={k} onClick={() => setSelDay(k)}
                        className={`flex flex-col items-center gap-0.5 rounded-xl py-2 transition-colors ${sel ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>
                        <span className="text-[10px] font-semibold uppercase tracking-wide">{fmtDay(d).slice(0, 1)}</span>
                        <span className={`font-display text-base font-bold ${sel ? "" : today ? "text-primary" : "text-foreground"}`}>{d.getDate()}</span>
                        <span className="flex h-1.5 gap-0.5">
                          {Array.from({ length: Math.min(n, 3) }).map((_, i) => <i key={i} className={`h-1.5 w-1.5 rounded-full ${sel ? "bg-primary-foreground" : "bg-primary"}`} />)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="p-4 space-y-3">
                  <div className="font-display font-semibold">{fromIso(selDay).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</div>
                  {dayExams.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground">No exams on this day 🎉</div>
                  ) : dayExams.map((e, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-16 shrink-0 pt-3 text-xs font-semibold text-muted-foreground">{fmt12(e.time)}</div>
                      <div className={`flex-1 rounded-xl border-l-4 px-3 py-2.5 ${hueOf(e.subject).chip}`}>
                        <div className="font-semibold">{e.subject}</div>
                        <div className="text-xs opacity-75">{e.routineTitle}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop: week grid */}
              <div className="hidden md:grid grid-cols-[56px_repeat(7,1fr)] text-xs">
                <div className="border-b border-border" />
                {days.map((d) => {
                  const today = isSameDay(d, new Date());
                  return (
                    <div key={d.toISOString()} className={`text-center py-2.5 border-b border-l border-border ${today ? "bg-primary/5" : ""}`}>
                      <div className="uppercase tracking-wider text-[11px] font-semibold text-muted-foreground">{fmtDay(d)}</div>
                      <div className={`mx-auto mt-0.5 grid h-8 w-8 place-items-center rounded-full font-display text-base font-bold ${today ? "bg-primary text-primary-foreground" : "text-foreground"}`}>{d.getDate()}</div>
                    </div>
                  );
                })}

                {hours.map((h) => (
                  <Fragment key={h}>
                    <div className="text-right pr-2 pt-1.5 text-[11px] font-medium text-muted-foreground border-t border-border/60">
                      {fmtHour(h)}
                    </div>
                    {days.map((d) => {
                      const key = toIso(d);
                      const exams = allExams.filter((e) => e.date === key && parseHour(e.time) === h);
                      const today = isSameDay(d, new Date());
                      return (
                        <div key={key + "-" + h} className={`min-h-16 border-t border-l border-border/60 relative p-1 space-y-1 ${today ? "bg-primary/5" : ""}`}>
                          {exams.map((e, i) => (
                            <div key={i} title={`${e.subject} · ${fmt12(e.time)}`}
                              className={`rounded-lg border-l-4 px-2 py-1.5 text-[11px] leading-tight transition-transform hover:scale-[1.03] hover:shadow-md ${hueOf(e.subject).chip}`}>
                              <div className="font-semibold line-clamp-2">{e.subject}</div>
                              <div className="opacity-75 mt-0.5">{fmt12(e.time)}</div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </Fragment>
                ))}
              </div>

              {weekExams.length === 0 && (
                <div className="hidden md:block border-t border-border py-4 text-center text-sm text-muted-foreground">
                  No exams this week — use <span className="font-semibold text-foreground">Add routine</span> and they'll appear here.
                </div>
              )}
            </CardContent>
          </Card>

          {/* ─────────── Right rail ─────────── */}
          <div className="space-y-4">
            {/* Next exam */}
            <div className="rounded-2xl p-5 text-primary-foreground bg-gradient-to-br from-primary to-primary/70 shadow-md">
              <div className="text-[11px] font-semibold uppercase tracking-widest opacity-80">Next exam</div>
              {nextExam ? (
                <>
                  <div className="font-display text-xl font-bold mt-1">{nextExam.subject}</div>
                  <div className="text-sm opacity-90 flex items-center gap-1.5 mt-0.5">
                    <Clock className="h-3.5 w-3.5" />
                    {fromIso(nextExam.date).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })} · {fmt12(nextExam.time)}
                  </div>
                  <span className="inline-block mt-3 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{daysFromNow(nextExam.date)}</span>
                </>
              ) : (
                <div className="mt-1 text-sm opacity-90">Nothing scheduled yet.</div>
              )}
            </div>

            {/* Routines list */}
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">
                <div className="font-display font-bold mb-3 flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />Termtest schedule
                  {(listQ.data?.length ?? 0) > 0 && <span className="ml-auto text-xs font-medium text-muted-foreground">{listQ.data!.length}</span>}
                </div>
                {listQ.isError ? (
                  <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                    Couldn't load routines: {(listQ.error as Error).message}
                  </div>
                ) : listQ.isLoading ? (
                  <div className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-3.5 w-3.5 animate-spin" />Loading…</div>
                ) : (listQ.data?.length ?? 0) === 0 ? (
                  <div className="rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground">No routines yet.<br />Tap “Add routine” to create one.</div>
                ) : (
                  <ul className="space-y-3">
                    {listQ.data?.map((r) => {
                      const canEdit =
                        r.uploader_id === p?.profile?.user_id ||
                        p?.roles.includes("admin") ||
                        p?.scopedRoles.some((role) =>
                          (role.role === "dept_moderator" &&
                            role.university_id === r.university_id &&
                            role.department_id === r.department_id) ||
                          (role.role === "university_admin" &&
                            role.university_id === r.university_id)
                        );
                      const rows = ((r.payload as ExamRow[] | null) ?? []).slice().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
                      const from = r.start_date ?? rows[0]?.date;
                      const to = r.end_date ?? rows[rows.length - 1]?.date;
                      return (
                        <li key={r.id} className="rounded-xl border border-border bg-muted/40 p-3">
                          <div className="flex items-start gap-2">
                            <button type="button" className="min-w-0 flex-1 text-left" onClick={() => from && jumpTo(from)}>
                              <div className="font-display text-sm font-bold truncate">{r.title}</div>
                              <div className="text-[11px] text-muted-foreground">{from ?? "—"} → {to ?? "—"} · {rows.length} exam{rows.length === 1 ? "" : "s"}</div>
                            </button>
                            {canEdit && (
                              <>
                                <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => { setEditing(r); setOpen(true); }} aria-label="Edit routine">
                                  <Pencil className="h-3.5 w-3.5" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive hover:bg-destructive/10" onClick={() => del.mutate(r.id)} aria-label="Delete routine">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </>
                            )}
                          </div>
                          {r.document_path && (
                            <button type="button" className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/15"
                              onClick={async () => {
                                const { data, error } = await supabase.storage.from("exam-docs").createSignedUrl(r.document_path!, 60);
                                if (error) return toast.error(error.message);
                                window.open(data.signedUrl, "_blank");
                              }}>
                              <FileText className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{r.document_name ?? "Routine document"}</span>
                            </button>
                          )}
                          {rows.length > 0 && (
                            <div className="mt-2.5 space-y-1.5">
                              {rows.map((e, i) => (
                                <div key={i} className="flex items-center gap-2 rounded-lg bg-card px-2.5 py-1.5 text-xs">
                                  <i className={`h-2 w-2 rounded-full shrink-0 ${hueOf(e.subject).dot}`} />
                                  <span className="flex-1 truncate font-medium">{e.subject}</span>
                                  <span className="text-muted-foreground whitespace-nowrap">{fmtDate(fromIso(e.date))} · {fmt12(e.time)}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

const QUICK_TITLES = ["Term Test", "Midterm", "Final Exam", "Class Test"];

function AddRoutineForm({ onDone, existing }: { onDone: (firstDate?: string) => void; existing?: Routine }) {
  const { data: p } = useProfile();
  const [title, setTitle] = useState(existing?.title ?? "");
  const [start, setStart] = useState(existing?.start_date ?? "");
  const [end, setEnd] = useState(existing?.end_date ?? "");
  const [rows, setRows] = useState<ExamRow[]>(() => {
    const savedRows = Array.isArray(existing?.payload) ? existing.payload as ExamRow[] : [];
    return savedRows.length
      ? savedRows
      : [{ subject: "", date: toIso(addDays(new Date(), 1)), time: "10:00" }];
  });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const filled = rows.filter((r) => r.subject || r.date);
  const valid = title.trim().length > 0 && filled.length > 0 && filled.every((r) => r.subject.trim() && r.date && r.time);
  const dates = filled.map((r) => r.date).filter(Boolean).sort();

  const setRow = (i: number, patch: Partial<ExamRow>) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  // new row copies the previous time and moves the date forward one day
  const addRow = () => setRows((r) => {
    const last = r[r.length - 1];
    return [...r, { subject: "", date: last?.date ? toIso(addDays(fromIso(last.date), 1)) : "", time: last?.time || "10:00" }];
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile || !valid) return;
    setBusy(true);
    try {
      const payload = rows.filter((r) => r.subject);
      let document_path: string | null = null;
      if (!existing && file) {
        const ext = file.name.split(".").pop();
        document_path = `${p.profile.user_id}/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage.from("exam-docs").upload(document_path, file);
        if (upErr) throw upErr;
      }
      const routineValues = {
        title,
        // start/end are optional — if left empty we use the first/last exam date
        start_date: start || dates[0] || null,
        end_date: end || dates[dates.length - 1] || null,
        payload,
      };
      const { error } = existing
        ? await supabase.from("exam_routines").update(routineValues).eq("id", existing.id)
        : await supabase.from("exam_routines").insert({
          uploader_id: p.profile.user_id,
          university_id: p.profile.university_id!,
          college_id: p.profile.college_id,
          department_id: p.profile.department_id!,
          semester_id: p.profile.semester_id,
          ...routineValues,
          document_path,
          document_name: file?.name ?? null,
        });
      if (error) throw error;
      toast.success(existing ? "Routine updated" : "Saved — exams added to your calendar");
      onDone(dates[0]);
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  const Step = ({ n, children, hint }: { n: number; children: React.ReactNode; hint?: string }) => (
    <div className="flex items-center gap-2 mb-2">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">{n}</span>
      <Label className="font-semibold">{children}</Label>
      {hint && <span className="ml-auto text-xs text-muted-foreground">{hint}</span>}
    </div>
  );

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-3">
        <div>
          <Step n={1}>What is this routine called?</Step>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} required autoFocus placeholder="Mid-sem exams" className="h-11 rounded-xl bg-muted/40" />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK_TITLES.map((t) => (
              <button key={t} type="button" onClick={() => setTitle(t)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${title === t ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Step n={2} hint="subject · date · time">Add your exams</Step>
          <div className="space-y-2.5">
            {rows.map((row, i) => (
              <div key={i} className="relative grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/40 p-3 sm:grid-cols-[1fr_150px_110px_auto] sm:items-center sm:border-0 sm:bg-transparent sm:p-0">
                <Input className="col-span-2 sm:col-span-1 h-10 rounded-lg bg-card pr-10 sm:pr-3" placeholder="Subject" value={row.subject} autoFocus={i > 0}
                  onChange={(e) => setRow(i, { subject: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (i === rows.length - 1 && row.subject.trim()) addRow(); } }} />
                <Input className="h-10 rounded-lg bg-card" type="date" value={row.date} onChange={(e) => setRow(i, { date: e.target.value })} />
                <Input className="h-10 rounded-lg bg-card" type="time" value={row.time} onChange={(e) => setRow(i, { time: e.target.value })} />
                <Button type="button" size="icon" variant="ghost"
                  className="absolute right-2 top-2 h-9 w-9 text-muted-foreground hover:text-destructive sm:static"
                  aria-label="Remove exam"
                  onClick={() => setRows((r) => (r.length > 1 ? r.filter((_, j) => j !== i) : [{ subject: "", date: "", time: "10:00" }]))}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <Button type="button" variant="outline" onClick={addRow}
            className="mt-2.5 w-full rounded-xl border-dashed text-primary hover:bg-primary/5 hover:text-primary">
            <Plus className="h-4 w-4 mr-1.5" />Add another exam
          </Button>
        </div>

        {!existing && <div>
          <Step n={3} hint="optional">Routine document</Step>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 p-3 transition-colors hover:border-primary hover:bg-primary/5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Upload className="h-4 w-4" /></span>
            <span className="min-w-0 flex-1">
              <b className="block truncate text-sm">{file ? file.name : "Upload PDF or image"}</b>
              <small className="text-muted-foreground">{file ? `${(file.size / 1024).toFixed(0)} KB · tap to replace` : "Max 10 MB"}</small>
            </span>
            {file && (
              <Button type="button" size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive"
                aria-label="Remove file" onClick={(e) => { e.preventDefault(); setFile(null); }}>
                <X className="h-4 w-4" />
              </Button>
            )}
            <input type="file" hidden accept=".pdf,image/*"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                e.target.value = "";
                if (f && f.size > 10 * 1024 * 1024) return toast.error("File must be under 10 MB");
                setFile(f);
              }} />
          </label>
        </div>}
        {existing?.document_name && (
          <p className="text-xs text-muted-foreground">
            Attached document “{existing.document_name}” will be kept when you save.
          </p>
        )}

        <div>
          <Step n={4} hint="optional">Routine period</Step>
          <div className="grid grid-cols-2 gap-2">
            <div><Label className="text-xs text-muted-foreground">Start</Label><Input className="h-10 rounded-lg bg-muted/40" type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
            <div><Label className="text-xs text-muted-foreground">End</Label><Input className="h-10 rounded-lg bg-muted/40" type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Leave empty and we'll use your first and last exam dates.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-border bg-card px-5 py-3.5 max-sm:pb-[max(0.875rem,env(safe-area-inset-bottom))]">
        <div className="hidden min-w-0 flex-1 text-sm text-muted-foreground sm:block">
          {dates.length
            ? <><b className="text-foreground">{filled.length} exam{filled.length > 1 ? "s" : ""}</b> · {fmtDate(fromIso(dates[0]))}{dates.length > 1 && dates[0] !== dates[dates.length - 1] ? ` → ${fmtDate(fromIso(dates[dates.length - 1]))}` : ""}</>
            : "Add at least one exam"}
        </div>
        <Button type="submit" disabled={busy || !valid} className="h-11 rounded-xl px-6 font-semibold max-sm:flex-1">
          {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{existing ? "Update routine" : "Save routine"}
        </Button>
      </div>
    </form>
  );
}

// Date helpers
function startOfWeek(d: Date) { const x = new Date(d); const day = x.getDay(); const diff = (day === 0 ? -6 : 1) - day; x.setDate(x.getDate() + diff); x.setHours(0, 0, 0, 0); return x; }
function addDays(d: Date, n: number) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function isSameDay(a: Date, b: Date) { return a.toDateString() === b.toDateString(); }
function fmtDay(d: Date) { return d.toLocaleDateString(undefined, { weekday: "short" }); }
function fmtDate(d: Date) { return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
function fmtMonth(d: Date) { return d.toLocaleDateString(undefined, { month: "long", year: "numeric" }); }
function toIso(d: Date) { const y = d.getFullYear(); const m = String(d.getMonth() + 1).padStart(2, "0"); const day = String(d.getDate()).padStart(2, "0"); return `${y}-${m}-${day}`; }
function fromIso(s: string) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function parseHour(t: string) { const m = /(\d{1,2}):/.exec(t); return m ? parseInt(m[1], 10) : 9; }
function fmtHour(h: number) { return `${h % 12 || 12} ${h >= 12 ? "PM" : "AM"}`; }
function fmt12(t: string) { const m = /(\d{1,2}):(\d{2})/.exec(t); if (!m) return t; const h = parseInt(m[1], 10); return `${h % 12 || 12}:${m[2]} ${h >= 12 ? "PM" : "AM"}`; }
function daysFromNow(dateIso: string) {
  const n = Math.round((fromIso(dateIso).getTime() - fromIso(toIso(new Date())).getTime()) / 864e5);
  return n <= 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`;
}