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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

  const notesQ = useQuery({
    queryKey: ["notes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notes")
        .select("id, title, description, subject_id, uploader_id, pdf_url, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const subjectsQ = useQuery({
    queryKey: ["subjects", p?.profile?.department_id, p?.profile?.semester_id],
    enabled: !!p?.profile?.semester_id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subjects")
        .select("id, name, code")
        .eq("semester_id", p!.profile!.semester_id!)
        .order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("notes").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const subjectById = new Map(subjectsQ.data?.map((s) => [s.id, s]) ?? []);

  return (
    <AppShell title="Notes">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">Notes</h1>
            <p className="text-sm text-muted-foreground">Shared within {" "}
              <span className="text-foreground">{null ?? "your university"}</span>. Only your uploads can be edited.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-1" /> Upload</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Upload note</DialogTitle></DialogHeader>
              <UploadNoteForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["notes"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {notesQ.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : notesQ.data?.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No notes uploaded yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {notesQ.data?.map((n) => {
              const isMine = n.uploader_id === p?.profile?.user_id;
              return (
                <Card key={n.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <CardTitle className="font-display text-base line-clamp-1">{n.title}</CardTitle>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {subjectById.get(n.subject_id)?.name ?? "Subject"}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm">
                    {n.description && <p className="text-muted-foreground line-clamp-2 mb-3">{n.description}</p>}
                    <div className="flex items-center gap-2">
                      {n.pdf_url && (
                        <Button asChild size="sm" variant="outline">
                          <a href={n.pdf_url} target="_blank" rel="noopener noreferrer">
                            <Download className="h-3.5 w-3.5 mr-1" /> View PDF
                          </a>
                        </Button>
                      )}
                      {isMine && (
                        <Button size="sm" variant="ghost" onClick={() => del.mutate(n.id)} className="text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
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
    queryKey: ["subjects", p?.profile?.department_id, p?.profile?.semester_id],
    enabled: !!p?.profile?.semester_id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subjects")
        .select("id, name, code")
        .eq("semester_id", p!.profile!.semester_id!)
        .order("name");
      if (error) throw error;
      return data ?? [];
    },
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
        const up = await supabase.storage.from("notes-pdfs").upload(path, file, { upsert: false });
        if (up.error) throw up.error;
        const signed = await supabase.storage.from("notes-pdfs").createSignedUrl(path, 60 * 60 * 24 * 365);
        if (signed.error) throw signed.error;
        pdfUrl = signed.data.signedUrl;
      }
      const { error } = await supabase.from("notes").insert({
        uploader_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        department_id: p.profile.department_id!,
        semester_id: p.profile.semester_id!,
        subject_id: subjectId,
        title,
        description,
        pdf_url: pdfUrl,
        is_free: true,
      });
      if (error) throw error;
      toast.success("Note uploaded");
      onDone();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div>
        <Label htmlFor="desc">Description</Label>
        <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
      </div>
      <div>
        <Label>Subject</Label>
        <Select value={subjectId ?? undefined} onValueChange={setSubjectId}>
          <SelectTrigger><SelectValue placeholder="Choose subject" /></SelectTrigger>
          <SelectContent>
            {subjectsQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="file">PDF</Label>
        <Input id="file" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
        Upload note
      </Button>
    </form>
  );
}
