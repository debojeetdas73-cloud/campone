import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, ChevronLeft, ChevronRight, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/exam-routine")({
  component: ExamRoutinePage,
});

type ExamRow = { subject: string; date: string; time: string };
type Routine = {
  id: string; title: string; start_date: string | null; end_date: string | null;
  department_id: string; uploader_id: string; college_id: string | null;
  university_id: string | null; payload: unknown;
};

const HUES = ["bg-blue-500/15 border-blue-500/40 text-blue-700 dark:text-blue-300",
  "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300",
  "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300",
  "bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300",
  "bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300",
  "bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300"];

function ExamRoutinePage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [deptId, setDeptId] = useState<string | undefined>(undefined);
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));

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

  const currentDept = deptId ?? p?.profile?.department_id ?? undefined;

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
          "id, title, start_date, end_date, department_id, uploader_id, college_id, university_id, payload"
        )
        .eq("department_id", currentDept!);

      if (p?.profile?.college_id) {
        query = query.eq("college_id", p.profile.college_id);
      } else {
        query = query.eq("college_id", p!.profile!.college_id!);;
      }

      const { data, error } = await query.order("start_date", {
        ascending: true,
      });

      if (error) throw error;

      return (data ?? []) as Routine[];
    },
  }); 
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("exam_routines").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["exam-routines"] }); },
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
  const hours = Array.from({ length: 10 }, (_, i) => 8 + i); // 8am-6pm

  return (
    <AppShell title="Exam Routine">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Exam Schedule</h1>
            <p className="text-sm text-muted-foreground">Weekly view — pick any department in your university.</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={currentDept} onValueChange={setDeptId}>
              <SelectTrigger className="w-56"><SelectValue placeholder="Department" /></SelectTrigger>
              <SelectContent>
                {deptsQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" />Add routine</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">New routine</DialogTitle></DialogHeader>
                <AddRoutineForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["exam-routines"] }); }} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          {/* Week grid */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-display font-semibold">{fmtMonth(weekStart)}</div>
                  <div className="text-xs text-muted-foreground">{fmtDate(days[0])} — {fmtDate(days[6])}</div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="outline" onClick={() => setWeekStart(addDays(weekStart, -7))}><ChevronLeft className="h-4 w-4" /></Button>
                  <Button size="sm" variant="outline" onClick={() => setWeekStart(startOfWeek(new Date()))}>Today</Button>
                  <Button size="icon" variant="outline" onClick={() => setWeekStart(addDays(weekStart, 7))}><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>

              <div className="grid grid-cols-[48px_repeat(7,1fr)] text-xs">
                <div />
                {days.map((d) => (
                  <div key={d.toISOString()} className={`text-center py-2 ${isSameDay(d, new Date()) ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                    <div className="uppercase tracking-wider">{fmtDay(d)}</div>
                    <div className="font-display text-base text-foreground">{d.getDate()}</div>
                  </div>
                ))}

                {hours.map((h) => (
                  <>
                    <div key={"h" + h} className="text-right pr-2 text-muted-foreground pt-2 border-t border-border/60">
                      {h}:00
                    </div>
                    {days.map((d) => {
                      const key = toIso(d);
                      const exams = allExams.filter((e) => e.date === key && parseHour(e.time) === h);
                      return (
                        <div key={key + "-" + h} className="min-h-14 border-t border-l border-border/60 first:border-l-0 relative p-1">
                          {exams.map((e, i) => (
                            <div key={i} className={`text-[10px] px-2 py-1 rounded-md border ${HUES[i % HUES.length]} truncate`} title={e.subject}>
                              <div className="font-semibold truncate">{e.subject}</div>
                              <div className="opacity-70">{e.time}</div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right rail — routines list */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="font-display font-semibold mb-3 flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />Termtest schedule
                </div>
                {listQ.isLoading ? (
                  <div className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-3.5 w-3.5 animate-spin" />Loading…</div>
                ) : (listQ.data?.length ?? 0) === 0 ? (
                  <div className="text-sm text-muted-foreground">No routines yet.</div>
                ) : (
                  <ul className="space-y-3">
                    {listQ.data?.map((r, i) => {
                      const canEdit = r.department_id === p?.profile?.department_id || p?.isAdmin;
                      return (
                        <li key={r.id} className="flex items-start gap-3">
                          <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${HUES[i % HUES.length]}`}>
                            <CalendarDays className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-display text-sm font-semibold truncate">{r.title}</div>
                            <div className="text-[11px] text-muted-foreground">{r.start_date ?? "—"} → {r.end_date ?? "—"}</div>
                          </div>
                          {canEdit && (
                            <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => del.mutate(r.id)}>
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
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

function AddRoutineForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [rows, setRows] = useState<ExamRow[]>([{ subject: "", date: "", time: "10:00" }]);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("exam_routines").insert({
         uploader_id: p.profile.user_id,
         university_id: p.profile.university_id!,
         college_id: p.profile.college_id,
         department_id: p.profile.department_id!,
         semester_id: p.profile.semester_id,
        title,
        start_date: start || null,
        end_date: end || null,
        payload: rows.filter((r) => r.subject),
      });
      if (error) throw error;
      toast.success("Saved");
      onDone();
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Mid-sem exams" /></div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Start</Label><Input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
        <div><Label>End</Label><Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
      </div>
      <div className="space-y-2">
        <Label>Exams</Label>
        {rows.map((row, i) => (
          <div key={i} className="grid grid-cols-[1fr_140px_100px_auto] gap-2">
            <Input placeholder="Subject" value={row.subject} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, subject: e.target.value } : x))} />
            <Input type="date" value={row.date} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, date: e.target.value } : x))} />
            <Input type="time" value={row.time} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, time: e.target.value } : x))} />
            <Button type="button" size="icon" variant="ghost" className="text-destructive" onClick={() => setRows(r => r.filter((_, j) => j !== i))}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => setRows(r => [...r, { subject: "", date: "", time: "10:00" }])}>
          <Plus className="h-3.5 w-3.5 mr-1" />Add exam
        </Button>
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save routine
      </Button>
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
function parseHour(t: string) { const m = /(\d{1,2}):/.exec(t); return m ? parseInt(m[1], 10) : 9; }
