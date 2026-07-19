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
import { Lightbulb, Github, ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const q = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("id, owner_id, title, description, tech_stack, github_url, demo_url, cover_url, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["projects"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <AppShell title="Projects">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Student Projects</h1>
            <p className="text-sm text-muted-foreground">Discover and share what your peers are building.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56" />
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> New</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">New project</DialogTitle></DialogHeader>
                <NewProjectForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["projects"] }); }} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No projects yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((n) => {
              const mine = n.owner_id === p?.profile?.user_id;
              return (
                <Card key={n.id} className="overflow-hidden">
                  {n.cover_url && <img src={n.cover_url} alt="" className="h-32 w-full object-cover" />}
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-fuchsia-500/10 text-fuchsia-600 flex items-center justify-center shrink-0">
                        <Lightbulb className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-display font-semibold line-clamp-1">{n.title}</div>
                        {n.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{n.description}</p>}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {n.tech_stack?.slice(0, 4).map((t: string) => (
                            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          {n.github_url && (
                            <Button asChild size="sm" variant="outline">
                              <a href={n.github_url} target="_blank" rel="noreferrer"><Github className="h-3.5 w-3.5 mr-1" />Code</a>
                            </Button>
                          )}
                          {n.demo_url && (
                            <Button asChild size="sm" variant="outline">
                              <a href={n.demo_url} target="_blank" rel="noreferrer"><ExternalLink className="h-3.5 w-3.5 mr-1" />Demo</a>
                            </Button>
                          )}
                          {mine && (
                            <Button size="sm" variant="ghost" onClick={() => del.mutate(n.id)} className="text-destructive ml-auto">
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          )}
                        </div>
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

function NewProjectForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tech, setTech] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("projects").insert({
        owner_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        department_id: p.profile.department_id,
        title,
        description,
        tech_stack: tech.split(",").map((s) => s.trim()).filter(Boolean),
        github_url: github || null,
        demo_url: demo || null,
      });
      if (error) throw error;
      toast.success("Project added");
      onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
      <div><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></div>
      <div><Label>Tech stack (comma separated)</Label><Input value={tech} onChange={(e) => setTech(e.target.value)} placeholder="React, Node, Postgres" /></div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>GitHub</Label><Input value={github} onChange={(e) => setGithub(e.target.value)} placeholder="https://github.com/..." /></div>
        <div><Label>Demo</Label><Input value={demo} onChange={(e) => setDemo(e.target.value)} placeholder="https://..." /></div>
      </div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save
      </Button>
    </form>
  );
}
