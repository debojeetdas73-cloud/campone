import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plus, FileText, Trash2, Download } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/notes")({
  component: NotesPage,
});

function NotesPage() {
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

  const notesQ = useQuery({
    queryKey: ["notes", currentDept, semId],
    enabled: !!currentDept,
    queryFn: async () => {
      let q = supabase
        .from("notes")
        .select(
          "id, title, description, subject_id, uploader_id, pdf_url, created_at, department_id, semester_id"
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

      q = q.order("created_at", { ascending: false });

      const { data, error } = await q;

      if (error) throw error;

      return data ?? [];
    },
  });

  const subjectsQ = useQuery({
    queryKey: ["subjects-map", currentDept],
    enabled: !!currentDept,
    queryFn: async () => {
      const { data } = await supabase.from("subjects").select("id, name").eq("department_id", currentDept!);
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("notes").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["notes"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const subjectById = new Map(subjectsQ.data?.map((s) => [s.id, s]) ?? []);
  const filtered = notesQ.data?.filter((n) => n.title.toLowerCase().includes(search.toLowerCase())) ?? [];
  async function handleDownload(note: any) {
    if (!p?.profile || !note.pdf_url) return;

    const { error } = await supabase
      .from("download_history")
      .insert({
        user_id: p.profile.user_id,

        resource_type: "note",

        resource_id: note.id,

        title: note.title,

        file_url: note.pdf_url,

        university_id: p.profile.university_id,

        college_id: p.profile.college_id,

        department_id: p.profile.department_id,
      });

    if (error) {
      console.error(error);
    }

    window.open(note.pdf_url, "_blank");
  }
  return (
    <AppShell title="Notes">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Notes</h1>
            <p className="text-sm text-muted-foreground">View any department in   {p?.college?.name ?? p?.university?.name}. Only your uploads can be edited.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Upload</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Upload note</DialogTitle></DialogHeader>
              <UploadNoteForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["notes"] }); }} />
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
            <SelectContent>
              {semsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>Semester {s.number}</SelectItem>)}
            </SelectContent>
          </Select>
          {semId && <Button variant="ghost" size="sm" onClick={() => setSemId(undefined)}>Clear semester</Button>}
          <div className="flex-1" />
          <Input placeholder="Search notes…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-64" />
        </div>

        {notesQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No notes here yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((n) => {
              const isMine = n.uploader_id === p?.profile?.user_id;
              return (
                <Card key={n.id}>
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-semibold line-clamp-1">{n.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{subjectById.get(n.subject_id)?.name ?? "Subject"}</div>
                      {n.description && <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{n.description}</p>}
                      <div className="mt-3 flex items-center gap-2">
                        {n.pdf_url && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(n)}
                          >
                            <Download className="h-3.5 w-3.5 mr-1" />
                            Download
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

function UploadNoteForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const subjectsQ = useQuery({
    queryKey: ["my-subjects", p?.profile?.semester_id],
    enabled: !!p?.profile?.semester_id,
    queryFn: async () => (await supabase.from("subjects").select("id, name").eq("semester_id", p!.profile!.semester_id!).order("name")).data ?? [],
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    if (!subjectId) { toast.error("Pick a subject"); return; }
    setBusy(true);
    try {
      let pdfUrl: string | null = null;
      if (file) {
        const path = `${p.profile.user_id}/${crypto.randomUUID()}-${file.name}`;
        const up = await supabase.storage.from("notes-pdfs").upload(path, file);
        if (up.error) throw up.error;
        const signed = await supabase.storage.from("notes-pdfs").createSignedUrl(path, 60 * 60 * 24 * 365);
        if (signed.error) throw signed.error;
        pdfUrl = signed.data.signedUrl;
      }
      const { error } = await supabase.from("notes").insert({
        uploader_id: p.profile.user_id,

        university_id: p.profile.university_id!,
        college_id: p.profile.college_id,

        department_id: p.profile.department_id!,
        semester_id: p.profile.semester_id!,

        subject_id: subjectId,
        title,
        description,
        pdf_url: pdfUrl,
        is_free: true,
      });
      if (error) throw error;
      toast.success("Uploaded");
      onDone();
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
      <div><Label>Description</Label><Textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} /></div>
      <div>
        <Label>Subject (your semester)</Label>
        <Select value={subjectId ?? undefined} onValueChange={setSubjectId}>
          <SelectTrigger><SelectValue placeholder="Choose subject" /></SelectTrigger>
          <SelectContent>{subjectsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div><Label>PDF</Label><Input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Upload
      </Button>
    </form>
  );
}
