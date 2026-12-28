import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2, Pencil, CheckCircle2, XCircle, MinusCircle, Target, Check, ArrowUp, BookOpen } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/attendance")({
  head: () => ({ meta: [{ title: "Attendance — CampOne" }, { name: "description", content: "Track class attendance." }] }),
  component: AttendancePage,
});

type Subject = { id: string; name: string; code: string | null; target_percent: number };
type Record = { id: string; subject_id: string; date: string; status: "present" | "absent" | "cancelled"; note: string | null };

/* ---------- Theme helpers (all colors work in light + dark) ---------- */

type Tone = "ok" | "warn" | "bad" | "idle";

const TONE = {
  ok: {
    chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
    ring: "text-emerald-500 dark:text-emerald-400",
    bar: "bg-emerald-500 dark:bg-emerald-400",
  },
  warn: {
    chip: "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300",
    ring: "text-amber-500 dark:text-amber-400",
    bar: "bg-amber-500 dark:bg-amber-400",
  },
  bad: {
    chip: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
    ring: "text-rose-500 dark:text-rose-400",
    bar: "bg-rose-500 dark:bg-rose-400",
  },
  idle: {
    chip: "bg-secondary text-muted-foreground",
    ring: "text-muted-foreground",
    bar: "bg-muted-foreground",
  },
} as const;

// Each subject gets a stable accent tile, derived from its name (nothing is stored).
const TILES = [
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300",
  "bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300",
  "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-400/15 dark:text-fuchsia-300",
  "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
  "bg-lime-100 text-lime-800 dark:bg-lime-400/15 dark:text-lime-300",
];

function tileFor(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TILES[h % TILES.length];
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function Ring({ pct, size, stroke, className, trackClassName, children }: {
  pct: number; size: number; stroke: number; className: string; trackClassName: string; children?: React.ReactNode;
}) {
  const r = 50 - stroke / 2;
  const c = 2 * Math.PI * r;
  const dash = (Math.max(0, Math.min(100, pct)) / 100) * c;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} className="-rotate-90" fill="none">
        <circle cx="50" cy="50" r={r} stroke="currentColor" strokeWidth={stroke} className={trackClassName} />
        <circle cx="50" cy="50" r={r} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`} className={`${className} transition-all duration-500`} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/* ---------- Page ---------- */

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
  const overallTone: Tone = overall.total === 0 ? "idle" : overall.pct >= overall.target ? "ok" : "bad";
  const diff = Math.abs(overall.pct - overall.target).toFixed(1);

  return (
    <AppShell title="Attendance">
      <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6 md:space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-extrabold tracking-tight">Attendance</h1>
            <p className="text-sm text-muted-foreground">Track classes per subject. No department — just add subjects and mark them.</p>
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setEditing(null); }}>
            <DialogTrigger asChild>
              <Button className="h-12 w-full sm:w-auto rounded-xl px-6 text-[15px] font-bold shadow-lg shadow-primary/25">
                <Plus className="h-[18px] w-[18px] mr-2" strokeWidth={2.6} />Add subject
              </Button>
            </DialogTrigger>
            <DialogContent className="gap-0 p-0 overflow-hidden rounded-3xl sm:max-w-md max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-w-full max-sm:w-full max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none">
              <DialogHeader className="flex-row items-center gap-4 space-y-0 border-b border-border p-6 text-left">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="space-y-0.5">
                  <DialogTitle className="font-display text-xl font-extrabold">{editing ? "Edit subject" : "New subject"}</DialogTitle>
                  <DialogDescription className="text-sm">{editing ? "Update the name, code or target." : "Takes about 10 seconds. You can change it later."}</DialogDescription>
                </div>
              </DialogHeader>
              <SubjectForm
                userId={p?.profile?.user_id ?? ""}
                initial={editing}
                onDone={() => { setOpen(false); setEditing(null); qc.invalidateQueries({ queryKey: ["att-subjects"] }); }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Overall hero */}
        <Card className="overflow-hidden rounded-3xl border-0 bg-indigo-900 text-white shadow-xl shadow-indigo-900/10 dark:border dark:border-indigo-400/20 dark:bg-indigo-950">
          <CardContent className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
            <div className="flex items-center gap-5 lg:gap-8">
              <Ring pct={overall.pct} size={132} stroke={11} className="text-emerald-300" trackClassName="text-white/15">
                <div className="text-center">
                  <div className="font-display text-3xl font-extrabold leading-none tracking-tight">{overall.pct.toFixed(1)}<span className="text-base">%</span></div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200">Overall</div>
                </div>
              </Ring>
              <div className="min-w-0 space-y-2 lg:max-w-xs">
                {overall.total > 0 && (
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${overallTone === "ok" ? "bg-emerald-400/20 text-emerald-200" : "bg-rose-400/20 text-rose-200"}`}>
                    {overallTone === "ok" ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <ArrowUp className="h-3.5 w-3.5" strokeWidth={3} />}
                    {overallTone === "ok" ? `${diff}% above target` : `${diff}% below target`}
                  </span>
                )}
                <div className="font-display text-xl font-extrabold leading-snug">
                  {overall.total === 0 ? "Mark a class to start" : overallTone === "ok" ? "You're on track" : "You're below your target"}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-indigo-200">
                  <Target className="h-4 w-4" />Target: {overall.target}%
                </div>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3">
              {[
                { n: overall.attended, l: "Attended" },
                { n: overall.missed, l: "Missed" },
                { n: overall.cancelled, l: "Cancelled" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/10 px-4 py-3">
                  <div className="font-display text-2xl font-extrabold sm:text-3xl">{s.n}</div>
                  <div className="text-xs text-indigo-200 sm:text-sm">{s.l}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subjects */}
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">Your subjects</h2>
          <span className="text-sm text-muted-foreground">{overall.attended} / {overall.total} classes attended</span>
        </div>

        {subjectsQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : subjectsQ.data?.length === 0 ? (
          <Card className="rounded-3xl border-dashed">
            <CardContent className="flex flex-col items-center gap-3 p-10 text-center text-muted-foreground">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><BookOpen className="h-7 w-7" /></div>
              No subjects yet. Add one to start tracking.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:gap-5 md:grid-cols-2">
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
  const missed = total - attended;
  const cancelled = recs.length - held.length;
  const pct = total ? (attended / total) * 100 : 0;
  const target = subs.length ? Math.round(subs.reduce((a, s) => a + s.target_percent, 0) / subs.length) : 75;
  return { attended, total, missed, cancelled, pct, target };
}

/* ---------- Subject card ---------- */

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
  let tone: Tone = "idle";
  if (total === 0) advice = "Mark a class to start.";
  else if (pct >= target) {
    const canSkip = Math.floor((attended * 100 - target * total) / target);
    advice = canSkip > 0 ? `You can skip ${canSkip} more class${canSkip > 1 ? "es" : ""}.` : "Right on target.";
    tone = "ok";
  } else {
    const needed = Math.ceil((target * total - attended * 100) / (100 - target));
    advice = `Attend ${needed} more to reach ${target}%.`;
    tone = needed <= 2 ? "warn" : "bad";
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

  const t = TONE[tone];
  const recent = records.slice(0, 8);

  return (
    <Card className="rounded-3xl shadow-sm">
      <CardContent className="space-y-5 p-5 sm:p-6">
        {/* Title row */}
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold ${tileFor(subject.name)}`}>
            {initials(subject.name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-display text-lg font-bold">{subject.name}</div>
            {subject.code && <div className="text-xs text-muted-foreground">{subject.code}</div>}
          </div>
          <div className="flex gap-1">
            <Button size="icon" variant="ghost" aria-label="Edit subject" onClick={onEdit} className="h-11 w-11 rounded-xl text-muted-foreground sm:h-9 sm:w-9">
              <Pencil className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Delete subject" onClick={onDelete} className="h-11 w-11 rounded-xl text-destructive sm:h-9 sm:w-9">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Ring + numbers + advice */}
        <div className="flex items-center gap-4">
          <Ring pct={pct} size={76} stroke={11} className={t.ring} trackClassName="text-secondary">
            <span className="font-display text-base font-extrabold">{pct.toFixed(0)}%</span>
          </Ring>
          <div className="min-w-0 space-y-2">
            <div className="text-sm text-muted-foreground">
              <b className="font-display text-xl text-foreground">{attended}</b> of {total} classes attended
            </div>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${t.chip}`}>
              {tone === "ok" ? <Check className="h-3.5 w-3.5" strokeWidth={3} />
                : tone === "idle" ? <Target className="h-3.5 w-3.5" />
                  : <ArrowUp className="h-3.5 w-3.5" strokeWidth={3} />}
              {advice}
            </span>
          </div>
        </div>

        {/* Progress bar with target marker */}
        <div className="space-y-2">
          <div className="relative h-2.5 rounded-full bg-secondary">
            <div className={`h-full rounded-full transition-all ${t.bar}`} style={{ width: `${Math.min(100, pct)}%` }} />
            <div className="absolute -top-1 h-[18px] w-0.5 rounded-full bg-foreground" style={{ left: `${Math.min(100, target)}%` }} />
          </div>
          <div className="text-xs text-muted-foreground">Target {target}%</div>
        </div>

        {/* Recent classes strip */}
        {recent.length > 0 && (
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Recent classes</div>
            <div className="flex flex-wrap gap-1.5">
              {recent.map((r) => (
                <span key={r.id} title={`${r.date} · ${r.status}`} className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${r.status === "present" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : r.status === "absent" ? "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300"
                      : "border border-dashed border-border bg-secondary text-muted-foreground"
                  }`}>{r.status === "present" ? "P" : r.status === "absent" ? "A" : "C"}</span>
              ))}
            </div>
          </div>
        )}

        {/* Mark today */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Mark today's class</div>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" disabled={mark.isPending} onClick={() => mark.mutate("present")} className="h-12 rounded-xl bg-secondary/50 font-semibold">
              <CheckCircle2 className="mr-1.5 h-[18px] w-[18px] text-emerald-500" />Present
            </Button>
            <Button variant="outline" disabled={mark.isPending} onClick={() => mark.mutate("absent")} className="h-12 rounded-xl bg-secondary/50 font-semibold">
              <XCircle className="mr-1.5 h-[18px] w-[18px] text-rose-500" />Absent
            </Button>
            <Button variant="outline" disabled={mark.isPending} onClick={() => mark.mutate("cancelled")} className="h-12 rounded-xl bg-secondary/50 font-semibold">
              <MinusCircle className="mr-1.5 h-[18px] w-[18px] text-muted-foreground" />Cancel
            </Button>
          </div>
        </div>

        {/* Full history */}
        {records.length > 0 && (
          <details className="group text-sm">
            <summary className="cursor-pointer text-xs font-semibold text-primary hover:underline">History ({records.length})</summary>
            <ul className="mt-3 max-h-48 divide-y divide-border overflow-y-auto rounded-2xl border border-border">
              {records.slice(0, 30).map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-2 p-2.5 pl-3.5">
                  <span className="text-xs">{r.date}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${r.status === "present" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : r.status === "absent" ? "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300"
                        : "bg-secondary text-muted-foreground"
                    }`}>{r.status}</span>
                  <Button size="icon" variant="ghost" aria-label="Delete record" className="h-8 w-8 rounded-lg text-destructive" onClick={() => delRec.mutate(r.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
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

/* ---------- Add / edit form ---------- */

const PRESETS = [60, 65, 70, 75, 80, 85];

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

  const targetNum = parseInt(target, 10) || 75;

  return (
    <form onSubmit={submit} className="space-y-6 p-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="subject-name" className="font-bold">Subject name</Label>
          <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-bold text-muted-foreground">Required</span>
        </div>
        <Input id="subject-name" className="h-12 rounded-xl text-base" placeholder="e.g. Data Structures" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="subject-code" className="font-bold">Code</Label>
            <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-bold text-muted-foreground">Optional</span>
          </div>
          <Input id="subject-code" className="h-12 rounded-xl" placeholder="CS201" value={code} onChange={(e) => setCode(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject-target" className="font-bold">Target %</Label>
          <Input id="subject-target" className="h-12 rounded-xl" type="number" min={1} max={100} value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-semibold text-muted-foreground">Quick pick</div>
        <div className="grid grid-cols-6 gap-1.5">
          {PRESETS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setTarget(String(v))}
              className={`h-11 rounded-xl border text-sm font-bold transition-colors ${targetNum === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/50 hover:bg-secondary"
                }`}
            >{v}</button>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">Most colleges ask for 75%. We use this to tell you how many classes you can skip.</p>
      </div>

      {/* Live preview of the card (uses only what you type) */}
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${tileFor(name || "Subject")}`}>
          {initials(name || "Subject")}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold">{name || "Your subject"}</div>
          <div className="text-xs text-muted-foreground">{code ? `${code} · ` : ""}Target {targetNum}%</div>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">Preview</span>
      </div>

      <Button type="submit" disabled={busy || !name} className="h-12 w-full rounded-xl text-[15px] font-bold shadow-lg shadow-primary/25">
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{initial ? "Save changes" : "Add subject"}
      </Button>
    </form>
  );
}