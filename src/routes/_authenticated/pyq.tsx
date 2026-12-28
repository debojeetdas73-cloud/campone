import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowUpDown, Building2, CheckCircle2, Download, Eye, FileText, Info, Loader2, Lock, Plus, Search, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/pyq")({
  component: PyqPage,
});

/* Paper tints — each has a light and a dark variant so it follows the theme toggle. */
const TINTS = [
  { band: "bg-blue-100 dark:bg-blue-500/15", ink: "text-blue-700 dark:text-blue-300", bar: "bg-blue-500" },
  { band: "bg-violet-100 dark:bg-violet-500/15", ink: "text-violet-700 dark:text-violet-300", bar: "bg-violet-500" },
  { band: "bg-emerald-100 dark:bg-emerald-500/15", ink: "text-emerald-700 dark:text-emerald-300", bar: "bg-emerald-500" },
  { band: "bg-amber-100 dark:bg-amber-500/15", ink: "text-amber-800 dark:text-amber-300", bar: "bg-amber-500" },
  { band: "bg-rose-100 dark:bg-rose-500/15", ink: "text-rose-700 dark:text-rose-300", bar: "bg-rose-500" },
];
function tintFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i)) % TINTS.length;
  return TINTS[h];
}

/* ---- helpers for the new columns: exam_type, file_size, uploader_name, created_at ---- */
const EXAMS = [
  { v: "mid", label: "Mid Sem" },
  { v: "end", label: "End Sem" },
] as const;
const examLabel = (v?: string | null) => EXAMS.find((e) => e.v === v)?.label ?? "End Sem";

// Change this if your profile column is called something else (e.g. p.profile.full_name).
const profileName = (pr: any): string | null => pr?.full_name ?? pr?.name ?? pr?.display_name ?? null;

function initials(name?: string | null) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function fmtSize(bytes?: number | null) {
  if (!bytes) return null;
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function timeAgo(iso?: string | null) {
  if (!iso) return null;
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hr ago`;
  const d = Math.floor(s / 86400);
  if (d < 7) return `${d} day${d === 1 ? "" : "s"} ago`;
  if (d < 30) return `${Math.floor(d / 7)} wk ago`;
  if (d < 365) return `${Math.floor(d / 30)} mo ago`;
  return `${Math.floor(d / 365)} yr ago`;
}

function PyqPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const myName = profileName(p?.profile);
  const [open, setOpen] = useState(false);
  const [deptId, setDeptId] = useState<string | undefined>(undefined);
  const [semId, setSemId] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [mine, setMine] = useState(false); // false = All papers, true = My uploads
  const [sort, setSort] = useState<"year_desc" | "year_asc" | "recent" | "subject">("year_desc");

  const currentDept = deptId ?? p?.profile?.department_id ?? undefined;

  const deptsQ = useQuery({
    queryKey: [
      "depts",
      p?.profile?.college_id,
      p?.profile?.university_id,
    ],
    enabled: !!(p?.profile?.college_id || p?.profile?.university_id),
    queryFn: async () => {
      let query = supabase
        .from("departments")
        .select("id, name")
        .order("name");

      if (p?.profile?.college_id) {
        query = query.eq("college_id", p.profile.college_id);
      } else {
        query = query.eq("university_id", p!.profile!.university_id!);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data ?? [];
    },
  });

  const semsQ = useQuery({
    queryKey: ["sems", currentDept],
    enabled: !!currentDept,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", currentDept!).order("number")).data ?? [],
  });

  const listQ = useQuery({
    queryKey: [
      "pyqs",
      currentDept,
      semId,
      p?.profile?.college_id,
      p?.profile?.university_id,
    ],
    enabled: !!currentDept,
    queryFn: async () => {
      let q = supabase
        .from("pyqs")
        .select(
          "id, year, subject_id, uploader_id, pdf_url, department_id, semester_id, exam_type, file_size, uploader_name, created_at"
        )
        .eq("department_id", currentDept!);

      if (p?.profile?.college_id) {
        q = q.eq("college_id", p.profile.college_id);
      } else {
        q = q
          .eq("university_id", p!.profile!.university_id!)
          .is("college_id", null);
      }

      if (semId) {
        q = q.eq("semester_id", semId);
      }

      q = q.order("year", { ascending: false });

      const { data, error } = await q;

      if (error) throw error;

      return data ?? [];
    },
  });

  const subjectsQ = useQuery({
    queryKey: ["subjects-map", currentDept],
    enabled: !!currentDept,
    queryFn: async () => (await supabase.from("subjects").select("id, name").eq("department_id", currentDept!)).data ?? [],
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("pyqs").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["pyqs"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const subjById = new Map(subjectsQ.data?.map((s) => [s.id, s]) ?? []);
  const semById = new Map(semsQ.data?.map((s) => [s.id, s]) ?? []);
  const subjName = (id: string) => subjById.get(id)?.name ?? "";
  const filtered = (listQ.data ?? [])
    .filter((n) => subjName(n.subject_id).toLowerCase().includes(search.toLowerCase()))
    .filter((n) => !mine || n.uploader_id === p?.profile?.user_id)
    .sort((a, b) => {
      switch (sort) {
        case "year_asc": return a.year - b.year;
        case "recent": return new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
        case "subject": return subjName(a.subject_id).localeCompare(subjName(b.subject_id));
        default: return b.year - a.year;
      }
    });
  const deptName = deptsQ.data?.find((d) => d.id === currentDept)?.name;

  return (
    <AppShell title="PYQ">
      <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Previous Year Questions</h1>
            <p className="text-sm text-muted-foreground mt-1.5">Browse any department. Only your uploads can be edited.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="rounded-xl font-semibold shadow-sm"><Plus className="h-4 w-4 mr-1.5" /> Upload paper</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg rounded-2xl max-h-[92vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-display text-xl font-bold">Upload a paper</DialogTitle>
                <p className="text-sm text-muted-foreground">Help your batchmates prepare. It takes under a minute.</p>
              </DialogHeader>
              <UploadPyqForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["pyqs"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border bg-card p-3 sm:p-4 shadow-sm space-y-3">
          {/* Row 1: All papers / My uploads, search, sort */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex w-full lg:w-auto rounded-xl bg-muted p-1" role="group" aria-label="Show">
              {([false, true] as const).map((isMine) => (
                <button
                  key={String(isMine)}
                  type="button"
                  onClick={() => setMine(isMine)}
                  className={cn(
                    "flex-1 lg:flex-none h-9 px-4 rounded-lg text-sm font-semibold transition",
                    mine === isMine ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isMine ? "My uploads" : "All papers"}
                </button>
              ))}
            </div>
            <div className="flex-1" />
            <div className="relative lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search subject…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-11 rounded-xl pl-9" />
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
              <SelectTrigger className="h-11 rounded-xl lg:w-52 font-medium" aria-label="Sort papers">
                <ArrowUpDown className="h-4 w-4 mr-2 text-muted-foreground shrink-0" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="year_desc">Year: newest first</SelectItem>
                <SelectItem value="year_asc">Year: oldest first</SelectItem>
                <SelectItem value="recent">Recently uploaded</SelectItem>
                <SelectItem value="subject">Subject A–Z</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="h-px bg-border" />

          {/* Row 2: department + semester pills */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <Select value={currentDept} onValueChange={(v) => { setDeptId(v); setSemId(undefined); }}>
              <SelectTrigger className="h-11 rounded-xl lg:w-72 font-medium shrink-0">
                <Building2 className="h-4 w-4 mr-2 text-muted-foreground shrink-0" />
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>{deptsQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
            </Select>

            {/* Semester pills (same semId state as before) */}
            <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Pill active={!semId} onClick={() => setSemId(undefined)}>All</Pill>
              {semsQ.data?.map((s) => (
                <Pill key={s.id} active={semId === s.id} onClick={() => setSemId(s.id)}>Sem {s.number}</Pill>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {listQ.isLoading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-72 rounded-2xl border bg-card animate-pulse" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed bg-card px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-3">
            <div className="relative h-28 w-40 mb-2" aria-hidden>
              <div className="absolute bottom-0 left-1/2 h-24 w-20 -ml-10 -translate-x-9 -rotate-12 rounded-xl border bg-blue-100 dark:bg-blue-500/15" />
              <div className="absolute bottom-0 left-1/2 h-24 w-20 -ml-10 translate-x-9 rotate-12 rounded-xl border bg-emerald-100 dark:bg-emerald-500/15" />
              <div className="absolute bottom-0 left-1/2 h-24 w-20 -ml-10 rounded-xl border bg-card shadow-sm p-3 space-y-2">
                <div className="h-2 w-3/5 rounded bg-primary" />
                <div className="h-1.5 rounded bg-muted" /><div className="h-1.5 rounded bg-muted" /><div className="h-1.5 w-4/5 rounded bg-muted" />
              </div>
            </div>
            <h2 className="font-display text-xl font-bold">
              {search ? "No papers match your search" : mine ? "You haven't uploaded any papers here" : "No papers yet"}
            </h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              {search
                ? "Try a different subject name or clear the search."
                : mine
                  ? "Papers you upload will show up here, and you can delete them anytime."
                  : "Be the first to share one. A single past paper can save your whole department hours of guessing."}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              <Button className="rounded-xl font-semibold" onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-1.5" />Upload the first paper</Button>
              {(semId || search || mine) && (
                <Button variant="outline" className="rounded-xl" onClick={() => { setSemId(undefined); setSearch(""); setMine(false); }}>Clear filters</Button>
              )}
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length} paper{filtered.length === 1 ? "" : "s"}</span>
              {deptName ? <> · {deptName}</> : null}
              {mine ? <> · uploaded by you</> : null}
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((n) => {
                const isMine = n.uploader_id === p?.profile?.user_id;
                const t = tintFor(n.subject_id);
                const sem = semById.get(n.semester_id);
                return (
                  <article key={n.id} className="group rounded-2xl border bg-card shadow-sm overflow-hidden flex flex-col transition hover:shadow-md hover:-translate-y-0.5">
                    {/* Paper preview */}
                    <div className={cn("relative h-32 flex items-end justify-center overflow-hidden", t.band)}>
                      <span className={cn("absolute left-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-bold", t.ink)}>{n.year}</span>
                      <span className="absolute right-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">{examLabel(n.exam_type)}</span>
                      <div className="-mb-4 h-28 w-24 -rotate-3 rounded-t-lg border bg-card p-3 shadow-lg space-y-2">
                        <div className={cn("h-2 w-3/5 rounded", t.bar)} />
                        <div className="h-1.5 rounded bg-muted" /><div className="h-1.5 rounded bg-muted" /><div className="h-1.5 w-4/5 rounded bg-muted" /><div className="h-1.5 rounded bg-muted" />
                      </div>
                    </div>

                    <div className="p-4 flex flex-col gap-3 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-base leading-snug">{subjById.get(n.subject_id)?.name ?? "Subject"}</h3>
                        {isMine && (
                          <span className="shrink-0 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">Your upload</span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground font-medium">
                        <span>Year {n.year}</span>
                        {sem && <><span aria-hidden>·</span><span>Sem {sem.number}</span></>}
                        {fmtSize(n.file_size) && <><span aria-hidden>·</span><span>{fmtSize(n.file_size)}</span></>}
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                        <span className="h-7 w-7 shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center text-[11px] font-bold">
                          {initials(isMine ? myName : n.uploader_name)}
                        </span>
                        <span className="truncate">
                          <b className="text-foreground font-semibold">{isMine ? "You" : n.uploader_name || "Student"}</b>
                          {timeAgo(n.created_at) ? <> · {timeAgo(n.created_at)}</> : null}
                        </span>
                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-1">
                        {n.pdf_url ? (
                          <Button asChild variant="secondary" className="flex-1 h-10 rounded-xl font-semibold">
                            <a href={n.pdf_url} target="_blank" rel="noopener noreferrer">
                              <Eye className="h-4 w-4 mr-1.5" />View
                            </a>
                          </Button>
                        ) : (
                          <div className="flex-1 h-10 rounded-xl bg-muted text-muted-foreground text-sm font-medium flex items-center justify-center">No file</div>
                        )}
                        {n.pdf_url && (
                          <Button asChild variant="outline" size="icon" className="h-10 w-10 rounded-xl" aria-label="Download">
                            <a href={n.pdf_url} download target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4" /></a>
                          </Button>
                        )}
                        {isMine && (
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Delete this paper"
                            disabled={del.isPending}
                            onClick={() => del.mutate(n.id)}
                            className="h-10 w-10 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
        active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
      )}
    >
      {children}
    </button>
  );
}

function UploadPyqForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [examType, setExamType] = useState<"mid" | "end">("end");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Read-only department / semester (the upload always goes to the user's own)
  const myDeptQ = useQuery({
    queryKey: ["my-dept", p?.profile?.department_id],
    enabled: !!p?.profile?.department_id,
    queryFn: async () => (await supabase.from("departments").select("name").eq("id", p!.profile!.department_id!).maybeSingle()).data,
  });
  const mySemQ = useQuery({
    queryKey: ["my-sem", p?.profile?.semester_id],
    enabled: !!p?.profile?.semester_id,
    queryFn: async () => (await supabase.from("semesters").select("number").eq("id", p!.profile!.semester_id!).maybeSingle()).data,
  });

  const subjectsQ = useQuery({
    queryKey: ["my-subjects", p?.profile?.semester_id],
    enabled: !!p?.profile?.semester_id,
    queryFn: async () => (await supabase.from("subjects").select("id, name").eq("semester_id", p!.profile!.semester_id!).order("name")).data ?? [],
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile || !subjectId) return;
    setBusy(true);
    try {
      let pdfUrl: string | null = null;
      if (file) {
        const path = `${p.profile.user_id}/${crypto.randomUUID()}-${file.name}`;
        const up = await supabase.storage.from("pyq-pdfs").upload(path, file);
        if (up.error) throw up.error;
        const signed = await supabase.storage.from("pyq-pdfs").createSignedUrl(path, 60 * 60 * 24 * 365);
        if (signed.error) throw signed.error;
        pdfUrl = signed.data.signedUrl;
      }
      const { error } = await supabase.from("pyqs").insert({
        uploader_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        department_id: p.profile.department_id!,
        college_id: p.profile.college_id,
        semester_id: p.profile.semester_id!,
        subject_id: subjectId,
        year: parseInt(year, 10),
        pdf_url: pdfUrl,
        exam_type: examType,
        file_size: file?.size ?? null,
        uploader_name: profileName(p.profile),
      });
      if (error) throw error;
      toast.success("Uploaded");
      onDone();
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  const thisYear = new Date().getFullYear();
  const quickYears = [thisYear, thisYear - 1, thisYear - 2, thisYear - 3];
  const sizeLabel = fmtSize(file?.size) ?? "";

  return (
    <form onSubmit={submit} className="space-y-6">
      {/* Step 1 */}
      <section>
        <StepTitle n={1}>Add the PDF</StepTitle>
        {file ? (
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/60 bg-emerald-50 dark:bg-emerald-500/10 p-3.5">
            <div className="h-11 w-11 rounded-xl bg-card text-emerald-600 dark:text-emerald-400 grid place-items-center shrink-0"><FileText className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold truncate">{file.name}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />{sizeLabel} · ready to upload</div>
            </div>
            <Button type="button" variant="outline" className="rounded-xl h-10" onClick={() => setFile(null)}>Replace</Button>
          </div>
        ) : (
          <label
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f && f.type === "application/pdf") setFile(f);
              else toast.error("Please choose a PDF file");
            }}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed bg-muted/40 px-4 py-8 text-center cursor-pointer transition hover:bg-muted/70",
              dragging && "border-primary bg-primary/5"
            )}
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-1"><UploadCloud className="h-6 w-6" /></div>
            <div className="text-sm font-bold">Drag your PDF here or <span className="text-primary underline underline-offset-4">browse</span></div>
            <div className="text-xs text-muted-foreground">PDF only</div>
            <input type="file" accept="application/pdf" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
        )}
      </section>

      {/* Step 2 */}
      <section>
        <StepTitle n={2}>Tell us about it</StepTitle>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-muted-foreground">Department</Label>
              <div className="h-11 rounded-xl border bg-muted/60 px-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Lock className="h-4 w-4 shrink-0" /><span className="truncate">{myDeptQ.data?.name ?? "—"}</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-muted-foreground">Semester</Label>
              <div className="h-11 rounded-xl border bg-muted/60 px-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Lock className="h-4 w-4 shrink-0" /><span>{mySemQ.data ? `Sem ${mySemQ.data.number}` : "—"}</span>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Subject</Label>
            <Select value={subjectId ?? undefined} onValueChange={setSubjectId}>
              <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Choose subject" /></SelectTrigger>
              <SelectContent>{subjectsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Exam</Label>
            <div className="flex rounded-xl bg-muted p-1" role="group" aria-label="Exam type">
              {EXAMS.map((e) => (
                <button
                  key={e.v}
                  type="button"
                  onClick={() => setExamType(e.v)}
                  className={cn(
                    "flex-1 h-9 rounded-lg text-sm font-semibold transition",
                    examType === e.v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Year</Label>
            <div className="flex flex-wrap items-center gap-2">
              {quickYears.map((y) => (
                <Pill key={y} active={year === String(y)} onClick={() => setYear(String(y))}>{y}</Pill>
              ))}
              <Input type="number" value={year} onChange={(e) => setYear(e.target.value)} required className="h-10 w-24 rounded-xl" aria-label="Year" />
            </div>
          </div>
        </div>
      </section>

      <div className="flex gap-2.5 rounded-xl bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
        <span>Your name is shown on this paper. Only you can delete it later.</span>
      </div>

      <Button type="submit" disabled={busy || !subjectId} className="w-full h-12 rounded-xl text-base font-semibold">
        {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <UploadCloud className="h-4 w-4 mr-2" />}Upload
      </Button>
    </form>
  );
}

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-3 text-sm font-bold">
      <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs">{n}</span>
      {children}
    </div>
  );
}