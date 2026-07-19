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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Download, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/downloads")({
  component: DownloadsPage,
});

function DownloadsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const q = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("downloads")
        .select("id, uploader_id, title, description, category, file_url, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("downloads").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["downloads"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <AppShell title="Downloads">
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Downloads</h1>
            <p className="text-sm text-muted-foreground">Handbooks, syllabi, and other useful resources.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56" />
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Upload</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">Upload resource</DialogTitle></DialogHeader>
                <NewDownloadForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["downloads"] }); }} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No resources yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((n) => {
              const mine = n.uploader_id === p?.profile?.user_id;
              return (
                <Card key={n.id}>
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
                      <Download className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-semibold line-clamp-1">{n.title}</div>
                      {n.category && <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{n.category}</div>}
                      {n.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{n.description}</p>}
                      <div className="mt-2 flex gap-2">
                        <Button asChild size="sm" variant="outline">
                          <a href={n.file_url} target="_blank" rel="noreferrer"><Download className="h-3.5 w-3.5 mr-1" />Download</a>
                        </Button>
                        {mine && (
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

function NewDownloadForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [state, setState] = useState({ title: "", description: "", category: "", file_url: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("downloads").insert({
        uploader_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        department_id: p.profile.department_id,
        title: state.title, description: state.description || null,
        category: state.category || null, file_url: state.file_url,
      });
      if (error) throw error;
      toast.success("Uploaded");
      onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Title</Label><Input value={state.title} onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))} required /></div>
      <div><Label>Category</Label><Input value={state.category} onChange={(e) => setState((s) => ({ ...s, category: e.target.value }))} placeholder="Syllabus, Handbook…" /></div>
      <div><Label>Description</Label><Textarea value={state.description} onChange={(e) => setState((s) => ({ ...s, description: e.target.value }))} rows={2} /></div>
      <div><Label>File URL</Label><Input value={state.file_url} onChange={(e) => setState((s) => ({ ...s, file_url: e.target.value }))} required placeholder="https://…" /></div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save
      </Button>
    </form>
  );
}
