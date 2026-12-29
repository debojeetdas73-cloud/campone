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
import { Briefcase, ExternalLink, Loader2, MapPin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/internships")({
  component: InternshipsPage,
});

function InternshipsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const q = useQuery({
    queryKey: ["internships"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("internships")
        .select("id, posted_by, title, company, location, stipend, apply_url, deadline, description, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("internships").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["internships"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase()) || r.company.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  return (
    <AppShell title="Internships">
      <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Internships</h1>
            <p className="text-sm text-muted-foreground">Opportunities shared by your university community.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56" />
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Post</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">Post an internship</DialogTitle></DialogHeader>
                <NewInternshipForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["internships"] }); }} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No internships yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3">
            {filtered.map((n) => {
              const mine = n.posted_by === p?.profile?.user_id;
              const expired = n.deadline && new Date(n.deadline) < new Date();
              return (
                <Card key={n.id}>
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-cyan-500/10 text-cyan-600 flex items-center justify-center shrink-0">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <div className="font-display font-semibold">{n.title}</div>
                        <div className="text-sm text-muted-foreground">· {n.company}</div>
                        {expired && <span className="text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive">expired</span>}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground flex flex-wrap gap-3">
                        {n.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{n.location}</span>}
                        {n.stipend && <span>Stipend: {n.stipend}</span>}
                        {n.deadline && <span>Apply by {new Date(n.deadline).toLocaleDateString()}</span>}
                      </div>
                      {n.description && <p className="text-sm mt-2 line-clamp-2 text-muted-foreground">{n.description}</p>}
                      <div className="mt-3 flex items-center gap-2">
                        {n.apply_url && (
                          <Button asChild size="sm">
                            <a href={n.apply_url} target="_blank" rel="noreferrer"><ExternalLink className="h-3.5 w-3.5 mr-1" />Apply</a>
                          </Button>
                        )}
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

function NewInternshipForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [state, setState] = useState({ title: "", company: "", location: "", stipend: "", apply_url: "", deadline: "", description: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("internships").insert({
        posted_by: p.profile.user_id,
        university_id: p.profile.university_id!,
        title: state.title, company: state.company, location: state.location || null,
        stipend: state.stipend || null, apply_url: state.apply_url || null,
        deadline: state.deadline || null, description: state.description || null,
      });
      if (error) throw error;
      toast.success("Posted");
      onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  const upd = (k: keyof typeof state) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setState((s) => ({ ...s, [k]: e.target.value }));

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Title</Label><Input value={state.title} onChange={upd("title")} required /></div>
        <div><Label>Company</Label><Input value={state.company} onChange={upd("company")} required /></div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Location</Label><Input value={state.location} onChange={upd("location")} /></div>
        <div><Label>Stipend</Label><Input value={state.stipend} onChange={upd("stipend")} placeholder="₹20k / month" /></div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Apply URL</Label><Input value={state.apply_url} onChange={upd("apply_url")} /></div>
        <div><Label>Deadline</Label><Input type="date" value={state.deadline} onChange={upd("deadline")} /></div>
      </div>
      <div><Label>Description</Label><Textarea value={state.description} onChange={upd("description")} rows={3} /></div>
      <Button type="submit" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Post
      </Button>
    </form>
  );
}
