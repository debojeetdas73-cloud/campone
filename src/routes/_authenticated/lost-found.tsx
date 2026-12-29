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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Loader2, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/image-uploader";
import { SignedImage } from "@/components/signed-image";

export const Route = createFileRoute("/_authenticated/lost-found")({
  component: LostFoundPage,
});

function LostFoundPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"all" | "lost" | "found">("all");

  const q = useQuery({
    queryKey: ["lost-found"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lost_found")
        .select("id, reporter_id, type, title, description, location, contact, status, image_url, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("lost_found").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Removed"); qc.invalidateQueries({ queryKey: ["lost-found"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const resolve = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("lost_found").update({ status: "resolved" }).eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Marked resolved"); qc.invalidateQueries({ queryKey: ["lost-found"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => tab === "all" || r.type === tab) ?? [];

  return (
    <AppShell title="Lost & Found">
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Lost & Found</h1>
            <p className="text-sm text-muted-foreground">Report lost items or list what you've found.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Report</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">New report</DialogTitle></DialogHeader>
              <NewReportForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["lost-found"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="lost">Lost</TabsTrigger>
            <TabsTrigger value="found">Found</TabsTrigger>
          </TabsList>
        </Tabs>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">Nothing here yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((n) => {
              const mine = n.reporter_id === p?.profile?.user_id;
              const isLost = n.type === "lost";
              const done = n.status === "resolved";
              return (
                <Card key={n.id} className={done ? "opacity-60" : ""}>
                  <CardContent className="p-4 flex items-start gap-3">
                    {n.image_url ? (
                      <SignedImage bucket="lost-found-images" path={n.image_url} className="h-20 w-20 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${isLost ? "bg-rose-500/10 text-rose-600" : "bg-emerald-500/10 text-emerald-600"}`}>
                        <Search className="h-4 w-4" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-semibold ${isLost ? "bg-rose-500/10 text-rose-600" : "bg-emerald-500/10 text-emerald-600"}`}>
                          {n.type}
                        </span>
                        {done && <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary">resolved</span>}
                      </div>
                      <div className="font-display font-semibold mt-1">{n.title}</div>
                      {n.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{n.description}</p>}
                      <div className="text-xs text-muted-foreground mt-1">
                        {n.location && <span>📍 {n.location}</span>} {n.contact && <span className="ml-2">📞 {n.contact}</span>}
                      </div>
                      {mine && !done && (
                        <div className="mt-2 flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => resolve.mutate(n.id)}>
                            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />Resolved
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => del.mutate(n.id)} className="text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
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

function NewReportForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [state, setState] = useState({ type: "lost", title: "", description: "", location: "", contact: "" });
  const [images, setImages] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("lost_found").insert({
        reporter_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        type: state.type,
        title: state.title, description: state.description || null,
        location: state.location || null, contact: state.contact || null,
        image_url: images[0] ?? null,
      });
      if (error) throw error;
      toast.success("Reported"); onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <Label>Type</Label>
        <Select value={state.type} onValueChange={(v) => setState((s) => ({ ...s, type: v }))}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="lost">Lost — I lost this</SelectItem>
            <SelectItem value="found">Found — I found this</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div><Label>Title</Label><Input value={state.title} onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))} required /></div>
      <div><Label>Description</Label><Textarea value={state.description} onChange={(e) => setState((s) => ({ ...s, description: e.target.value }))} rows={3} /></div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Location</Label><Input value={state.location} onChange={(e) => setState((s) => ({ ...s, location: e.target.value }))} /></div>
        <div><Label>Contact</Label><Input value={state.contact} onChange={(e) => setState((s) => ({ ...s, contact: e.target.value }))} /></div>
      </div>
      <div><Label>Photo</Label><ImageUploader bucket="lost-found-images" userId={p?.profile?.user_id ?? ""} value={images} onChange={setImages} max={1} /></div>
      <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Submit</Button>
    </form>
  );
}
