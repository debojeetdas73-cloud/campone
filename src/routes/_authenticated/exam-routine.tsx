import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarDays, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/exam-routine")({
  component: ExamRoutinePage,
});

function ExamRoutinePage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);

  const listQ = useQuery({
    queryKey: ["exam-routines"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("exam_routines")
        .select("id, title, start_date, end_date, department_id, uploader_id, payload")
        .order("start_date", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("exam_routines").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["exam-routines"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  return (
    <AppShell title="Exam Routine">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">Exam routines</h1>
            <p className="text-sm text-muted-foreground">
              View any department in your university. Edit only your own department.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Add routine</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">New routine</DialogTitle></DialogHeader>
              <AddRoutineForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["exam-routines"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {listQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : listQ.data?.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No routines yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3">
            {listQ.data?.map((r) => {
              const canEdit = r.department_id === p?.profile?.department_id || p?.isAdmin;
              const payload = (r.payload as Array<{ subject: string; date: string; time: string }> | null) ?? [];
              return (
                <Card key={r.id}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                          <CalendarDays className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display font-semibold">{r.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {r.start_date ?? "—"} → {r.end_date ?? "—"}
                          </div>
                        </div>
                      </div>
                      {canEdit && (
                        <Button size="sm" variant="ghost" onClick={() => del.mutate(r.id)} className="text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                    {payload.length > 0 && (
                      <div className="mt-4 rounded-xl border border-border overflow-hidden">
                        <table className="w-full text-sm">
                          <thead className="bg-muted/50 text-xs text-muted-foreground">
                            <tr>
                              <th className="text-left px-3 py-2">Subject</th>
                              <th className="text-left px-3 py-2">Date</th>
                              <th className="text-left px-3 py-2">Time</th>
                            </tr>
                          </thead>
                          <tbody>
                            {payload.map((row, i) => (
                              <tr key={i} className="border-t border-border">
                                <td className="px-3 py-2">{row.subject}</td>
                                <td className="px-3 py-2">{row.date}</td>
                                <td className="px-3 py-2">{row.time}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function AddRoutineForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [rows, setRows] = useState<Array<{ subject: string; date: string; time: string }>>([{ subject: "", date: "", time: "" }]);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("exam_routines").insert({
        uploader_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        department_id: p.profile.department_id!,
        semester_id: p.profile.semester_id,
        title,
        start_date: start || null,
        end_date: end || null,
        payload: rows.filter((r) => r.subject),
      });
      if (error) throw error;
      toast.success("Routine added");
      onDone();
    } catch (err) {
      toast.error((err as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label htmlFor="rt">Title</Label>
        <Input id="rt" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g. Sem 5 Final Exams" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label>Start</Label><Input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
        <div><Label>End</Label><Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></div>
      </div>
      <div className="space-y-2">
        <Label>Exams</Label>
        {rows.map((row, i) => (
          <div key={i} className="grid grid-cols-3 gap-2">
            <Input placeholder="Subject" value={row.subject} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, subject: e.target.value } : x))} />
            <Input type="date" value={row.date} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, date: e.target.value } : x))} />
            <Input placeholder="10:00 - 13:00" value={row.time} onChange={(e) => setRows(r => r.map((x, j) => j === i ? { ...x, time: e.target.value } : x))} />
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => setRows(r => [...r, { subject: "", date: "", time: "" }])}>
          <Plus className="h-3.5 w-3.5 mr-1" />Add row
        </Button>
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
        Save routine
      </Button>
    </form>
  );
}
