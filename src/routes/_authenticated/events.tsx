import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ImageUploader, SignedImage } from "@/components/image-uploader";
import { CalendarDays, ExternalLink, Loader2, MapPin, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/events")({
  head: () => ({ meta: [{ title: "Events — CampOne" }, { name: "description", content: "Campus events." }] }),
  component: EventsPage,
});

type EventRow = {
  id: string;
  title: string;
  about: string | null;
  poster_url: string | null;
  registration_url: string | null;
  event_url: string | null;
  location: string | null;
  starts_at: string | null;
  ends_at: string | null;
  created_by: string;
  university_id: string | null;
  college_id: string | null;
};

function EventsPage() {
  const { data: prof } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<EventRow | null>(null);

  const listQ = useQuery({
    queryKey: ["events"],
    queryFn: async (): Promise<EventRow[]> => {
      const { data, error } = await supabase.from("events").select("*").order("starts_at", { ascending: true, nullsFirst: false });
      if (error) throw error;
      return (data ?? []) as EventRow[];
    },
  });

  useEffect(() => {
    const ch = supabase.channel("events-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "events" }, () => qc.invalidateQueries({ queryKey: ["events"] }))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [qc]);

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("events").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Event removed"); qc.invalidateQueries({ queryKey: ["events"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const currentUserId = prof?.profile?.user_id;
  const isAdmin = prof?.isAdmin ?? false;

  return (
    <AppShell title="Events">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" />Events</h1>
            <p className="text-sm text-muted-foreground mt-1">Everything happening across your campus.</p>
          </div>
          <Dialog open={open || !!editing} onOpenChange={(o) => { if (!o) { setOpen(false); setEditing(null); } }}>
            <DialogTrigger asChild><Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-1" />New event</Button></DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader><DialogTitle>{editing ? "Edit event" : "Create event"}</DialogTitle></DialogHeader>
              <EventForm existing={editing} onDone={() => { setOpen(false); setEditing(null); qc.invalidateQueries({ queryKey: ["events"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {listQ.isLoading ? (
          <div className="p-8 text-muted-foreground flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : listQ.data?.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No events yet. Be the first to post one.</CardContent></Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {listQ.data?.map((e) => {
              const canEdit = isAdmin || currentUserId === e.created_by;
              return (
                <Card key={e.id} className="overflow-hidden">
                  {e.poster_url && (
                    <div className="aspect-[16/10] w-full bg-muted overflow-hidden">
                      <SignedImage bucket="event-posters" path={e.poster_url} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-display font-semibold line-clamp-2">{e.title}</div>
                      {canEdit && (
                        <div className="flex gap-1 shrink-0">
                          <Button size="sm" variant="ghost" onClick={() => setEditing(e)}><Pencil className="h-3.5 w-3.5" /></Button>
                          <Button size="sm" variant="ghost" className="text-destructive" onClick={() => del.mutate(e.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      )}
                    </div>
                    {e.starts_at && (
                      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {new Date(e.starts_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                      </div>
                    )}
                    {e.location && (
                      <div className="text-xs text-muted-foreground flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{e.location}</div>
                    )}
                    {e.about && <p className="text-sm text-muted-foreground line-clamp-3">{e.about}</p>}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {e.registration_url && (
                        <a href={e.registration_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-primary text-primary-foreground hover:opacity-90">
                          Register <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {e.event_url && (
                        <a href={e.event_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-secondary hover:bg-secondary/80">
                          Event link <ExternalLink className="h-3 w-3" />
                        </a>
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

function EventForm({ existing, onDone }: { existing: EventRow | null; onDone: () => void }) {
  const { data: prof } = useProfile();
  const [title, setTitle] = useState(existing?.title ?? "");
  const [about, setAbout] = useState(existing?.about ?? "");
  const [location, setLocation] = useState(existing?.location ?? "");
  const [startsAt, setStartsAt] = useState(existing?.starts_at ? existing.starts_at.slice(0, 16) : "");
  const [registrationUrl, setRegistrationUrl] = useState(existing?.registration_url ?? "");
  const [eventUrl, setEventUrl] = useState(existing?.event_url ?? "");
  const [poster, setPoster] = useState<string[]>(existing?.poster_url ? [existing.poster_url] : []);
  const [busy, setBusy] = useState(false);

  const userId = prof?.profile?.user_id;

  async function submit() {
    if (!title.trim()) return toast.error("Title is required");
    if (!userId) return toast.error("Not signed in");
    setBusy(true);
    try {
      const payload = {
        title: title.trim(),
        about: about.trim() || null,
        location: location.trim() || null,
        starts_at: startsAt ? new Date(startsAt).toISOString() : null,
        registration_url: registrationUrl.trim() || null,
        event_url: eventUrl.trim() || null,
        poster_url: poster[0] ?? null,
      };
      if (existing) {
        const { error } = await supabase.from("events").update(payload).eq("id", existing.id);
        if (error) throw error;
        toast.success("Event updated");
      } else {
        const { error } = await supabase.from("events").insert({
          ...payload,
          created_by: userId,
          university_id: prof?.profile?.university_id ?? null,
          college_id: (prof?.profile as { college_id: string | null } | null | undefined)?.college_id ?? null,
          department_id: prof?.profile?.department_id ?? null,
        });
        if (error) throw error;
        toast.success("Event posted");
      }
      onDone();
    } catch (e) {
      toast.error((e as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <div className="space-y-3">
      <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Fest, workshop, meet-up…" /></div>
      <div>
        <Label>Poster</Label>
        {userId && <ImageUploader bucket="event-posters" userId={userId} value={poster} onChange={setPoster} max={1} />}
      </div>
      <div><Label>About</Label><Textarea rows={3} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="What is this event about?" /></div>
      <div className="grid grid-cols-2 gap-2">
        <div><Label>Starts</Label><Input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} /></div>
        <div><Label>Location</Label><Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Auditorium…" /></div>
      </div>
      <div><Label>Registration link (optional)</Label><Input value={registrationUrl} onChange={(e) => setRegistrationUrl(e.target.value)} placeholder="https://…" /></div>
      <div><Label>Event / app link (optional)</Label><Input value={eventUrl} onChange={(e) => setEventUrl(e.target.value)} placeholder="https://…" /></div>
      <Button className="w-full" onClick={submit} disabled={busy || !title.trim()}>
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{existing ? "Save changes" : "Post event"}
      </Button>
    </div>
  );
}
