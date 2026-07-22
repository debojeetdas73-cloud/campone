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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Loader2, Plus, Trash2, Download } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/pyq")({
  component: PyqPage,
});

function PyqPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [deptId, setDeptId] = useState<string | undefined>(undefined);
  const [semId, setSemId] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState("");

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
          "id, year, subject_id, uploader_id, pdf_url, department_id, semester_id"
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
  const filtered = listQ.data?.filter((n) => (subjById.get(n.subject_id)?.name ?? "").toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <AppShell title="PYQ">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Previous Year Questions</h1>
            <p className="text-sm text-muted-foreground">Browse any department. Only your uploads can be edited.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Upload</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Upload PYQ</DialogTitle></DialogHeader>
              <UploadPyqForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["pyqs"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-wrap gap-2">
          <Select value={currentDept} onValueChange={(v) => { setDeptId(v); setSemId(undefined); }}>
            <SelectTrigger className="w-56"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>{deptsQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={semId} onValueChange={setSemId}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Semester" /></SelectTrigger>
            <SelectContent>{semsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>Semester {s.number}</SelectItem>)}</SelectContent>
          </Select>
          {semId && <Button variant="ghost" size="sm" onClick={() => setSemId(undefined)}>Clear</Button>}
          <div className="flex-1" />
          <Input placeholder="Search subject…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
        </div>

        {listQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No papers yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((n) => {
              const isMine = n.uploader_id === p?.profile?.user_id;
              return (
                <Card key={n.id}>
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-violet-500/10 text-violet-600 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-semibold">{subjById.get(n.subject_id)?.name ?? "Subject"}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Year {n.year}</div>
                      <div className="mt-3 flex items-center gap-2">
                        {n.pdf_url && (
                          <Button asChild size="sm" variant="outline">
                            <a href={n.pdf_url} target="_blank" rel="noopener noreferrer">
                              <Download className="h-3.5 w-3.5 mr-1" />View
                            </a>
                          </Button>
                        )}
                        {isMine && (
                          <Button size="sm" variant="ghost" onClick={() => del.mutate(n.id)} className="text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </div>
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

function UploadPyqForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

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
      });
      if (error) throw error;
      toast.success("Uploaded");
      onDone();
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <Label>Subject</Label>
        <Select value={subjectId ?? undefined} onValueChange={setSubjectId}>
          <SelectTrigger><SelectValue placeholder="Choose subject" /></SelectTrigger>
          <SelectContent>{subjectsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div><Label>Year</Label><Input type="number" value={year} onChange={(e) => setYear(e.target.value)} required /></div>
      <div><Label>PDF</Label><Input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Upload
      </Button>
    </form>
  );
}
