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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { ImageUploader, SignedImage } from "@/components/image-uploader";
import { CalendarDays, Clock, ExternalLink, Link2, Loader2, Lightbulb, MapPin, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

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
  category: string | null;
};

const CATEGORIES = [
  { name: "Fest", dot: "bg-red-500", tag: "bg-red-500/10 text-red-600 dark:text-red-300" },
  { name: "Workshop", dot: "bg-blue-500", tag: "bg-blue-500/10 text-blue-600 dark:text-blue-300" },
  { name: "Meet-up", dot: "bg-emerald-500", tag: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" },
  { name: "Talk", dot: "bg-purple-500", tag: "bg-purple-500/10 text-purple-600 dark:text-purple-300" },
  { name: "Sports", dot: "bg-orange-500", tag: "bg-orange-500/10 text-orange-600 dark:text-orange-300" },
  { name: "Other", dot: "bg-slate-500", tag: "bg-slate-500/10 text-slate-600 dark:text-slate-300" },
];

/* ---------- Shared event card (used by the list AND the live preview) ---------- */
type CardData = {
  title: string;
  about: string | null;
  poster_url: string | null;
  registration_url: string | null;
  event_url: string | null;
  location: string | null;
  starts_at: string | null;
  category: string | null;
};

function EventCard({ e, actions, preview }: { e: CardData; actions?: React.ReactNode; preview?: boolean }) {
  const d = e.starts_at ? new Date(e.starts_at) : null;
  const validDate = d && !isNaN(d.getTime()) ? d : null;
  return (
    <article className={cn(
      "group flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all",
      !preview && "hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/30",
    )}>
      {/* poster */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-primary/80 to-primary/30">
        {e.poster_url ? (
          <SignedImage bucket="event-posters" path={e.poster_url} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-primary-foreground/90">
            <Sparkles className="h-10 w-10" strokeWidth={1.5} />
          </div>
        )}
        {/* date badge */}
        <div className="absolute left-3 top-3 min-w-[46px] rounded-xl bg-background px-2.5 py-1.5 text-center leading-none shadow-md">
          <div className="text-[10px] font-bold uppercase tracking-wider text-destructive">
            {validDate ? validDate.toLocaleString(undefined, { month: "short" }) : "Date"}
          </div>
          <div className="mt-0.5 font-display text-lg font-bold text-foreground">{validDate ? validDate.getDate() : "--"}</div>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {e.category && (
          <span className={cn("self-start rounded-full px-2.5 py-0.5 text-[11px] font-bold", CATEGORIES.find((c) => c.name === e.category)?.tag)}>
            {e.category}
          </span>
        )}
        <div className="flex items-start justify-between gap-2">
          <h3 className={cn("font-display text-base font-semibold leading-snug line-clamp-2", !e.title && "text-muted-foreground")}>
            {e.title || "Your event name"}
          </h3>
          {actions}
        </div>

        <div className="space-y-1 text-[13px] text-muted-foreground">
          {(validDate || preview) && (
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              {validDate ? validDate.toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "Date & time"}
            </div>
          )}
          {(e.location || preview) && (
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" />{e.location || "Location"}</div>
          )}
        </div>

        {e.about && <p className="text-sm text-muted-foreground line-clamp-3">{e.about}</p>}

        {(e.registration_url || e.event_url) && (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {e.registration_url && (
              <a href={e.registration_url} target="_blank" rel="noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
                Register <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {e.event_url && (
              <a href={e.event_url} target="_blank" rel="noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border bg-secondary px-3.5 text-xs font-semibold text-secondary-foreground transition hover:bg-secondary/70">
                Event link <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function EventsPage() {
  const { data: prof } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<EventRow | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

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
      <div className="mx-auto max-w-6xl space-y-6 p-4 pb-28 sm:p-6 md:p-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight md:text-3xl">
              <Sparkles className="h-6 w-6 text-primary" />Events
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">Everything happening across your campus.</p>
          </div>

          <Dialog open={open || !!editing} onOpenChange={(o) => { if (!o) { setOpen(false); setEditing(null); } }}>
            <DialogTrigger asChild>
              {/* desktop button */}
              <Button onClick={() => setOpen(true)} className="max-md:hidden rounded-xl shadow-md shadow-primary/25">
                <Plus className="h-4 w-4 mr-1" />New event
              </Button>
            </DialogTrigger>
            <DialogContent
              className={cn(
                "flex max-h-[90vh] w-full max-w-4xl flex-col gap-0 overflow-hidden rounded-3xl p-0",
                // phone: full-width bottom sheet
                "max-sm:bottom-0 max-sm:top-auto max-sm:left-0 max-sm:h-[94vh] max-sm:max-h-[94vh] max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-3xl",
              )}
            >
              <DialogHeader className="space-y-0.5 border-b px-5 py-4 text-left sm:px-6">
                <DialogTitle className="font-display text-lg font-bold">{editing ? "Edit event" : "Create event"}</DialogTitle>
                <DialogDescription className="max-sm:hidden">
                  Fill in the details — students will see it exactly like the preview.
                </DialogDescription>
              </DialogHeader>
              <EventForm key={editing?.id ?? "new"} existing={editing} onDone={() => { setOpen(false); setEditing(null); qc.invalidateQueries({ queryKey: ["events"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {!!listQ.data?.length && (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[{ name: "All" }, ...CATEGORIES].map((c) => {
              const active = (c.name === "All" && !filter) || filter === c.name;
              return (
                <button key={c.name} type="button" onClick={() => setFilter(c.name === "All" ? null : c.name)} aria-pressed={active}
                  className={cn("h-8 shrink-0 rounded-full border bg-card px-3.5 text-[13px] font-semibold text-muted-foreground transition hover:text-foreground",
                    active && "border-foreground bg-foreground text-background hover:text-background")}>
                  {c.name}
                </button>
              );
            })}
          </div>
        )}

        {listQ.isLoading ? (
          <div className="flex items-center gap-2 p-8 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : listQ.data?.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed bg-card px-6 py-14 text-center">
            <div className="mb-2 grid h-20 w-20 -rotate-6 place-items-center rounded-3xl bg-primary/10 text-primary">
              <CalendarDays className="h-9 w-9" />
            </div>
            <h2 className="font-display text-lg font-semibold">No events yet</h2>
            <p className="max-w-xs text-sm text-muted-foreground">Be the first to post one — a fest, workshop or meet-up. It takes under a minute.</p>
            <Button className="mt-3 rounded-xl" onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-1" />Create the first event</Button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listQ.data?.filter((e) => !filter || e.category === filter).map((e) => {
              const canEdit = isAdmin || currentUserId === e.created_by;
              return (
                <EventCard
                  key={e.id}
                  e={e}
                  actions={canEdit && (
                    <div className="-mr-1.5 -mt-1 flex shrink-0 gap-0.5">
                      <Button size="icon" variant="ghost" className="h-8 w-8" aria-label="Edit event" onClick={() => setEditing(e)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" aria-label="Delete event" onClick={() => del.mutate(e.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  )}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* mobile floating button */}
      <Button onClick={() => setOpen(true)} className="fixed bottom-5 right-4 z-30 h-12 rounded-2xl px-5 font-semibold shadow-xl shadow-primary/30 md:hidden">
        <Plus className="h-4 w-4 mr-1.5" />New event
      </Button>
    </AppShell>
  );
}

/* ---------- Form helpers ---------- */
function Section({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[11px] text-primary">{n}</span>
        {title}
        {hint && <span className="font-medium normal-case tracking-normal">· {hint}</span>}
      </div>
      {children}
    </section>
  );
}

function FieldLabel({ htmlFor, children, right }: { htmlFor?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-1.5 flex items-baseline justify-between">
      <Label htmlFor={htmlFor} className="text-[13px] font-semibold">{children}</Label>
      {right && <span className="text-xs tabular-nums text-muted-foreground">{right}</span>}
    </div>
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
  const [category, setCategory] = useState<string | null>(existing?.category ?? null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"form" | "preview">("form"); // mobile only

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
        category,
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

  const previewData: CardData = {
    title: title.trim(),
    about: about.trim() || null,
    location: location.trim() || null,
    starts_at: startsAt ? new Date(startsAt).toISOString() : null,
    registration_url: registrationUrl.trim() || null,
    event_url: eventUrl.trim() || null,
    poster_url: poster[0] ?? null,
    category,
  };

  return (
    <>
      {/* mobile tabs */}
      <div className="mx-4 mt-3 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1 md:hidden">
        {(["form", "preview"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)}
            className={cn("h-8 rounded-lg text-[13px] font-semibold text-muted-foreground transition", tab === t && "bg-background text-foreground shadow-sm")}>
            {t === "form" ? "Details" : "Preview"}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 md:grid-cols-[1.15fr_.85fr]">
        {/* ---- form ---- */}
        <div className={cn("space-y-6 overflow-y-auto px-5 py-5 sm:px-6", tab === "preview" && "max-md:hidden")}>
          <Section n={1} title="The basics">
            <div>
              <FieldLabel htmlFor="ev-title" right={`${title.length}/60`}>Event name</FieldLabel>
              <Input id="ev-title" maxLength={60} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Fest, workshop, meet-up…" className="h-11 rounded-xl text-base md:text-sm" />
            </div>
            <div>
              <FieldLabel right="Pick one">Type</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c.name} type="button" aria-pressed={category === c.name}
                    onClick={() => setCategory(category === c.name ? null : c.name)}
                    className={cn("inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-semibold text-muted-foreground transition hover:text-foreground",
                      category === c.name && "border-primary bg-primary/10 text-foreground")}>
                    <span className={cn("h-2 w-2 rounded-full", c.dot)} />{c.name}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section n={2} title="Poster & description">
            <div>
              <FieldLabel right="Optional">Poster</FieldLabel>
              {userId && <ImageUploader bucket="event-posters" userId={userId} value={poster} onChange={setPoster} max={1} />}
              <p className="mt-1.5 text-xs text-muted-foreground">A clear poster gets far more views. 16:9 images look best.</p>
            </div>
            <div>
              <FieldLabel htmlFor="ev-about" right={`${about.length}/300`}>About</FieldLabel>
              <Textarea id="ev-about" rows={3} maxLength={300} value={about} onChange={(e) => setAbout(e.target.value)}
                placeholder="What's happening? Who should come? What should they bring?" className="rounded-xl text-base md:text-sm" />
            </div>
          </Section>

          <Section n={3} title="When & where">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="ev-start">Starts</FieldLabel>
                <Input id="ev-start" type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} className="h-11 rounded-xl text-base md:text-sm" />
              </div>
              <div>
                <FieldLabel htmlFor="ev-loc">Location</FieldLabel>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="ev-loc" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Auditorium…" className="h-11 rounded-xl pl-9 text-base md:text-sm" />
                </div>
              </div>
            </div>
          </Section>

          <Section n={4} title="Links" hint="optional">
            <div>
              <FieldLabel htmlFor="ev-reg" right="Optional">Registration link</FieldLabel>
              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="ev-reg" inputMode="url" value={registrationUrl} onChange={(e) => setRegistrationUrl(e.target.value)} placeholder="https://…" className="h-11 rounded-xl pl-9 text-base md:text-sm" />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">Adds a <b>Register</b> button to your event.</p>
            </div>
            <div>
              <FieldLabel htmlFor="ev-url" right="Optional">Event / app link</FieldLabel>
              <div className="relative">
                <ExternalLink className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="ev-url" inputMode="url" value={eventUrl} onChange={(e) => setEventUrl(e.target.value)} placeholder="https://…" className="h-11 rounded-xl pl-9 text-base md:text-sm" />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">Website, livestream or app for more info.</p>
            </div>
          </Section>
        </div>

        {/* ---- live preview ---- */}
        <aside className={cn("overflow-y-auto border-l bg-muted/40 p-5 sm:p-6", tab === "form" && "max-md:hidden")}>
          <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />Live preview
          </div>
          <EventCard e={previewData} preview />
          <div className="mt-4 flex gap-2 rounded-xl border bg-card p-3 text-xs text-muted-foreground">
            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            Events with a poster and a clear location get the most views. Add a registration link so students can sign up in one tap.
          </div>
        </aside>
      </div>

      {/* footer */}
      <div className="flex items-center gap-3 border-t bg-card px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
        <span className="hidden flex-1 text-xs text-muted-foreground sm:block">
          {title.trim() ? "Looks good — ready to post." : "Add an event name to post."}
        </span>
        <Button className="h-11 w-full rounded-xl font-semibold sm:w-auto sm:min-w-36" onClick={submit} disabled={busy || !title.trim()}>
          {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{existing ? "Save changes" : "Post event"}
        </Button>
      </div>
    </>
  );
}