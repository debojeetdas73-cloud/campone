import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { AppShell } from "@/components/app-shell";
import { SearchableSelect } from "@/components/searchable-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, CheckCircle2, Clock, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/backlogs")({
  head: () => ({
    meta: [
      { title: "Backlogs — CampOne" },
      { name: "description", content: "Track pending backlog exams by semester and get reminded before each re-exam date." },
      { property: "og:title", content: "Backlogs — CampOne" },
      { property: "og:description", content: "Keep every pending backlog exam and re-exam date in one private place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BacklogsPage,
});

type Backlog = {
  id: string;
  subject_id: string | null;
  subject_name: string;
  semester_label: string;
  status: string;
  exam_date: string | null;
  created_at: string;
};

const SELECT_COLS = "id, subject_id, subject_name, semester_label, status, exam_date, created_at";

function BacklogsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Backlog | null>(null);

  const listQ = useQuery({
    queryKey: ["backlogs"],
    queryFn: async (): Promise<Backlog[]> => {
      const { data, error } = await supabase
        .from("backlogs")
        .select(SELECT_COLS)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Backlog[];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("backlogs").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["backlogs"] });
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const clear = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("backlogs").update({ status: "cleared" }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Marked as cleared");
      qc.invalidateQueries({ queryKey: ["backlogs"] });
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const rows = listQ.data ?? [];
  const pending = rows.filter((r) => r.status === "pending");
  const cleared = rows.filter((r) => r.status === "cleared");

  const grouped = useMemo(() => {
    const map = new Map<string, Backlog[]>();
    rows.forEach((r) => {
      const list = map.get(r.semester_label) ?? [];
      list.push(r);
      map.set(r.semester_label, list);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
  }, [rows]);

  return (
    <AppShell title="Backlogs">
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Backlogs</h1>
            <p className="text-sm text-muted-foreground">
              Private to you. Add the exams you still have to clear and get reminded before each re-exam date.
            </p>
          </div>
          <Dialog
            open={open}
            onOpenChange={(o) => {
              setOpen(o);
              if (!o) setEditing(null);
            }}
          >
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-1" />
                Add backlog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-display">{editing ? "Edit backlog" : "New backlog"}</DialogTitle>
              </DialogHeader>
              <BacklogForm
                userId={p?.profile?.user_id ?? ""}
                departmentId={p?.profile?.department_id ?? null}
                initial={editing}
                onDone={() => {
                  setOpen(false);
                  setEditing(null);
                  qc.invalidateQueries({ queryKey: ["backlogs"] });
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard label="Total" value={rows.length} icon={Clock} tint="bg-blue-500/10 text-blue-600" />
          <StatCard label="Pending" value={pending.length} icon={AlertTriangle} tint="bg-amber-500/10 text-amber-600" />
          <StatCard label="Cleared" value={cleared.length} icon={CheckCircle2} tint="bg-emerald-500/10 text-emerald-600" />
        </div>

        {listQ.isLoading ? (
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading…
          </div>
        ) : rows.length === 0 ? (
          <Card>
            <CardContent className="p-10 text-center">
              <div className="font-display text-lg font-semibold">No backlogs added yet</div>
              <p className="text-sm text-muted-foreground mt-1">
                Add a subject you have to re-appear for and we'll remind you as the exam gets close.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {grouped.map(([sem, items]) => (
              <div key={sem} className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{sem}</div>
                <Card>
                  <CardContent className="p-0 divide-y divide-border">
                    {items.map((b) => (
                      <div key={b.id} className="flex flex-wrap items-center gap-3 p-4">
                        <div className="min-w-0 flex-1">
                          <div className="font-display font-semibold truncate">{b.subject_name}</div>
                          <div className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-muted px-1.5 py-0.5">{b.semester_label}</span>
                            {b.exam_date ? (
                              <span>
                                Exam {b.exam_date} · {countdown(b.exam_date, b.status)}
                              </span>
                            ) : (
                              <span>No exam date yet</span>
                            )}
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-medium rounded-full px-2 py-1 border ${
                            b.status === "cleared"
                              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                              : "bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {b.status === "cleared" ? "Cleared" : "Pending"}
                        </span>
                        {b.status === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => clear.mutate(b.id)}>
                            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                            Mark cleared
                          </Button>
                        )}
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => {
                            setEditing(b);
                            setOpen(true);
                          }}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive"
                          onClick={() => del.mutate(b.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  tint,
}: {
  label: string;
  value: number;
  icon: typeof Clock;
  tint: string;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${tint}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="mt-3 font-display text-2xl font-semibold">{value}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
      </CardContent>
    </Card>
  );
}

function BacklogForm({
  userId,
  departmentId,
  initial,
  onDone,
}: {
  userId: string;
  departmentId: string | null;
  initial: Backlog | null;
  onDone: () => void;
}) {
  const [subjectId, setSubjectId] = useState<string | null>(initial?.subject_id ?? null);
  const [subjectName, setSubjectName] = useState(initial?.subject_name ?? "");
  const [semester, setSemester] = useState(initial?.semester_label ?? "");
  const [status, setStatus] = useState(initial?.status ?? "pending");
  const [examDate, setExamDate] = useState(initial?.exam_date ?? "");
  const [busy, setBusy] = useState(false);

  const subjectsQ = useQuery({
    queryKey: ["backlog-subjects", departmentId],
    enabled: !!departmentId,
    queryFn: async () => {
      const { data } = await supabase
        .from("subjects")
        .select("id, name, code")
        .eq("department_id", departmentId!)
        .is("deleted_at", null)
        .order("name");
      return data ?? [];
    },
  });

  const options = (subjectsQ.data ?? []).map((s) => ({
    value: s.id,
    label: s.name,
    hint: s.code ?? undefined,
  }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = subjectName.trim();
    if (!name || !semester.trim()) {
      toast.error("Subject and semester are required");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        user_id: userId,
        subject_id: subjectId,
        subject_name: name,
        semester_label: semester.trim(),
        status,
        exam_date: examDate || null,
      };
      const { error } = initial
        ? await supabase.from("backlogs").update(payload).eq("id", initial.id)
        : await supabase.from("backlogs").insert(payload);
      if (error) throw error;
      toast.success(initial ? "Updated" : "Added");
      onDone();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-1.5">
        <Label>Subject</Label>
        {options.length > 0 && (
          <SearchableSelect
            options={options}
            value={subjectId}
            onChange={(v) => {
              setSubjectId(v);
              setSubjectName(options.find((o) => o.value === v)?.label ?? "");
            }}
            placeholder="Pick from your department"
            searchPlaceholder="Search subjects…"
          />
        )}
        <Input
          value={subjectName}
          onChange={(e) => {
            setSubjectName(e.target.value);
            setSubjectId(null);
          }}
          placeholder="Or type the subject name"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          <Label>Semester / Year</Label>
          <Input value={semester} onChange={(e) => setSemester(e.target.value)} placeholder="Semester 3" required />
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="cleared">Cleared</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Re-exam date (optional)</Label>
        <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
        {initial ? "Save changes" : "Add backlog"}
      </Button>
    </form>
  );
}

function countdown(date: string, status: string) {
  if (status === "cleared") return "done";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date + "T00:00:00");
  const days = Math.round((target.getTime() - today.getTime()) / 86400000);
  if (days < 0) return "overdue";
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}
