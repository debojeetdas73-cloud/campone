import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2, Pencil, CheckCircle2, XCircle, MinusCircle, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/attendance")({
  head: () => ({ meta: [{ title: "Attendance — CampOne" }, { name: "description", content: "Track class attendance." }] }),
  component: AttendancePage,
});

type Subject = { id: string; name: string; code: string | null; target_percent: number };
type Record = { id: string; subject_id: string; date: string; status: "present" | "absent" | "cancelled"; note: string | null };

function AttendancePage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Subject | null>(null);

  const subjectsQ = useQuery({
    queryKey: ["att-subjects"],
    queryFn: async (): Promise<Subject[]> => {
      const { data, error } = await supabase.from("attendance_subjects").select("id, name, code, target_percent").order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const recordsQ = useQuery({
    queryKey: ["att-records"],
    queryFn: async (): Promise<Record[]> => {
      const { data, error } = await supabase.from("attendance_records").select("id, subject_id, date, status, note").order("date", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Record[];
    },
  });

  const delSubj = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("attendance_subjects").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["att-subjects"] }); qc.invalidateQueries({ queryKey: ["att-records"] }); },
  });

  const overall = computeOverall(subjectsQ.data ?? [], recordsQ.data ?? []);

  return (
    <AppShell title="Attendance">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Attendance</h1>
            <p className="text-sm text-muted-foreground">Track classes per subject. No department — just add subjects and mark them.</p>
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setEditing(null); }}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" />Add subject</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">{editing ? "Edit subject" : "New subject"}</DialogTitle></DialogHeader>
              <SubjectForm
                userId={p?.profile?.user_id ?? ""}
                initial={editing}
                onDone={() => { setOpen(false); setEditing(null); qc.invalidateQueries({ queryKey: ["att-subjects"] }); }}
              />
            </DialogContent>
          </Dialog>
        </div>

        <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
          <CardContent className="p-6 flex flex-wrap items-center gap-6">
            <div>
              <div className="text-xs uppercase text-muted-foreground tracking-wider">Overall</div>
              <div className="font-display text-5xl font-bold mt-1">{overall.pct.toFixed(1)}<span className="text-xl text-muted-foreground">%</span></div>
              <div className="text-xs text-muted-foreground mt-1">{overall.attended} / {overall.total} classes attended</div>
            </div>
            <div className="h-16 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Target: {overall.target}%</span>
            </div>
          </CardContent>
        </Card>

        {subjectsQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : subjectsQ.data?.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No subjects yet. Add one to start tracking.</CardContent></Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {subjectsQ.data?.map((s) => (
              <SubjectCard
                key={s.id}
                subject={s}
                records={(recordsQ.data ?? []).filter((r) => r.subject_id === s.id)}
                userId={p?.profile?.user_id ?? ""}
                onEdit={() => { setEditing(s); setOpen(true); }}
                onDelete={() => delSubj.mutate(s.id)}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function computeOverall(subs: Subject[], recs: Record[]) {
  const held = recs.filter((r) => r.status !== "cancelled");
  const attended = held.filter((r) => r.status === "present").length;
  const total = held.length;
  const pct = total ? (attended / total) * 100 : 0;
  const target = subs.length ? Math.round(subs.reduce((a, s) => a + s.target_percent, 0) / subs.length) : 75;
  return { attended, total, pct, target };
}

function SubjectCard({ subject, records, userId, onEdit, onDelete }: {
  subject: Subject;
  records: Record[];
  userId: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const qc = useQueryClient();
  const held = records.filter((r) => r.status !== "cancelled");
  const attended = held.filter((r) => r.status === "present").length;
  const total = held.length;
  const pct = total ? (attended / total) * 100 : 0;
  const target = subject.target_percent;

  // Skips or catch-up: keep attended/total, want attended/(total+x) >= target/100  OR (attended+y)/(total+y) >= target/100
  let advice = "";
  if (total === 0) advice = "Mark a class to start.";
  else if (pct >= target) {
    const canSkip = Math.floor((attended * 100 - target * total) / target);
    advice = canSkip > 0 ? `You can skip ${canSkip} more class${canSkip > 1 ? "es" : ""}.` : "Right on target.";
  } else {
    const needed = Math.ceil((target * total - attended * 100) / (100 - target));
    advice = `Attend ${needed} more to reach ${target}%.`;
  }

  const mark = useMutation({
    mutationFn: async (status: "present" | "absent" | "cancelled") => {
      const today = new Date().toISOString().slice(0, 10);
      const { error } = await supabase.from("attendance_records").insert({
        subject_id: subject.id, user_id: userId, date: today, status,
      });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["att-records"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const delRec = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("attendance_records").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["att-records"] }),
  });

  const good = pct >= target;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="font-display text-lg">{subject.name}</CardTitle>
            {subject.code && <div className="text-xs text-muted-foreground">{subject.code}</div>}
          </div>
          <div className="flex gap-1">
            <Button size="sm" variant="ghost" onClick={onEdit}><Pencil className="h-3.5 w-3.5" /></Button>
            <Button size="sm" variant="ghost" onClick={onDelete} className="text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline gap-2">
          <div className={`font-display text-3xl font-bold ${good ? "text-emerald-600" : "text-rose-600"}`}>{pct.toFixed(1)}%</div>
          <div className="text-xs text-muted-foreground">{attended}/{total} · target {target}%</div>
        </div>
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <div className={`h-full transition-all ${good ? "bg-emerald-500" : "bg-rose-500"}`} style={{ width: `${Math.min(100, pct)}%` }} />
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <TrendingUp className="h-3.5 w-3.5" />{advice}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Button size="sm" variant="outline" onClick={() => mark.mutate("present")} className="text-emerald-700 border-emerald-500/30">
            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />Present
          </Button>
          <Button size="sm" variant="outline" onClick={() => mark.mutate("absent")} className="text-rose-700 border-rose-500/30">
            <XCircle className="h-3.5 w-3.5 mr-1" />Absent
          </Button>
          <Button size="sm" variant="outline" onClick={() => mark.mutate("cancelled")} className="text-slate-600">
            <MinusCircle className="h-3.5 w-3.5 mr-1" />Cancel
          </Button>
        </div>
        {records.length > 0 && (
          <details className="text-xs">
            <summary className="text-muted-foreground cursor-pointer hover:text-foreground">History ({records.length})</summary>
            <ul className="mt-2 max-h-40 overflow-y-auto divide-y divide-border rounded-md border border-border">
              {records.slice(0, 30).map((r) => (
                <li key={r.id} className="p-2 flex items-center justify-between">
                  <span>{r.date}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase ${
                    r.status === "present" ? "bg-emerald-500/10 text-emerald-700"
                    : r.status === "absent" ? "bg-rose-500/10 text-rose-700"
                    : "bg-slate-500/10 text-slate-700"
                  }`}>{r.status}</span>
                  <Button size="sm" variant="ghost" className="text-destructive h-6 w-6 p-0" onClick={() => delRec.mutate(r.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </CardContent>
    </Card>
  );
}

function SubjectForm({ userId, initial, onDone }: { userId: string; initial: Subject | null; onDone: () => void }) {
  const [name, setName] = useState(initial?.name ?? "");
  const [code, setCode] = useState(initial?.code ?? "");
  const [target, setTarget] = useState(String(initial?.target_percent ?? 75));
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return;
    setBusy(true);
    try {
      if (initial) {
        const { error } = await supabase.from("attendance_subjects")
          .update({ name, code: code || null, target_percent: parseInt(target, 10) || 75 })
          .eq("id", initial.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("attendance_subjects").insert({
          user_id: userId, name, code: code || null, target_percent: parseInt(target, 10) || 75,
        });
        if (error) throw error;
      }
      toast.success(initial ? "Updated" : "Added");
      onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Subject name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Code (optional)</Label><Input value={code} onChange={(e) => setCode(e.target.value)} /></div>
        <div><Label>Target %</Label><Input type="number" min={1} max={100} value={target} onChange={(e) => setTarget(e.target.value)} /></div>
      </div>
      <Button type="submit" disabled={busy || !name} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{initial ? "Save" : "Add"}
      </Button>
    </form>
  );
}
