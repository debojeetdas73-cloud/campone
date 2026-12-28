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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Github, ExternalLink, ImageIcon, Loader2, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/projects")({
  component: ProjectsPage,
});

/* Cover tints used when a project has no image. Each works in light and dark. */
const TINTS = [
  "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  "bg-amber-500/20 text-amber-800 dark:text-amber-300",
  "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  "bg-teal-500/15 text-teal-700 dark:text-teal-300",
];
const tintFor = (id: string) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
};
const STRIPES = {
  backgroundImage:
    "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, currentColor 9%, transparent) 14px 28px)",
};

type Project = {
  id: string;
  owner_id: string;
  title: string;
  description: string | null;
  tech_stack: string[] | null;
  github_url: string | null;
  demo_url: string | null;
  cover_url: string | null;
  created_at: string;
};

function ProjectsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [confirm, setConfirm] = useState<Project | null>(null);

  const q = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("id, owner_id, title, description, tech_stack, github_url, demo_url, cover_url, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Project[];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { setConfirm(null); toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["projects"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];
  const myId = p?.profile?.user_id;
  const mine = filtered.filter((r) => r.owner_id === myId);
  const others = filtered.filter((r) => r.owner_id !== myId);

  return (
    <AppShell title="Projects">
      <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.05]">
              Student Projects
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Discover and share what your peers are building.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="h-12 rounded-2xl px-6 font-bold">
                <Plus className="h-5 w-5 mr-2" /> New project
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">New project</DialogTitle></DialogHeader>
              <NewProjectForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["projects"] }); }} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 rounded-2xl pl-12 bg-card"
          />
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : (
          <div className="space-y-10">
            <Shelf
              title="Your projects"
              note="Only you can delete these"
              items={mine}
              isMine={() => true}
              onDelete={(proj) => setConfirm(proj)}
              onAdd={() => setOpen(true)}
            />
            {others.length > 0 ? (
              <Shelf
                title="From your peers"
                items={others}
                isMine={() => false}
                onDelete={(proj) => setConfirm(proj)}
              />
            ) : (
              <GhostShelf searching={search.trim().length > 0} />
            )}
          </div>
        )}
      </div>
      <Dialog open={!!confirm} onOpenChange={(o) => { if (!o) setConfirm(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Delete this project?</DialogTitle>
            <DialogDescription>
              <strong className="text-foreground">{confirm?.title}</strong> will be removed for everyone. This can't be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" className="h-11 rounded-xl" onClick={() => setConfirm(null)}>Keep it</Button>
            <Button
              variant="destructive"
              className="h-11 rounded-xl font-bold"
              disabled={del.isPending}
              onClick={() => confirm && del.mutate(confirm.id)}
            >
              {del.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Delete project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}

/* One horizontal shelf of project tiles. */
function Shelf({
  title,
  note,
  items,
  isMine,
  onDelete,
  onAdd,
}: {
  title: string;
  note?: string;
  items: Project[];
  isMine: (p: Project) => boolean;
  onDelete: (p: Project) => void;
  onAdd?: () => void;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <h2 className="font-display text-xl font-extrabold tracking-tight">{title}</h2>
        {note && (
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {note}
          </span>
        )}
      </div>
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:px-0">
        {onAdd && <AddTile onClick={onAdd} />}
        {items.map((n) => (
          <ProjectTile key={n.id} n={n} mine={isMine(n)} onDelete={() => onDelete(n)} />
        ))}
      </div>
    </section>
  );
}

function ProjectTile({ n, mine, onDelete }: { n: Project; mine: boolean; onDelete: () => void }) {
  return (
    <article className="flex w-[232px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground md:w-[256px]">
      {/* Cover */}
      {n.cover_url ? (
        <img src={n.cover_url} alt="" className="h-36 w-full object-cover" />
      ) : (
        <div
          className={`flex h-36 w-full flex-col items-center justify-center gap-1.5 text-xs font-bold ${tintFor(n.id)}`}
          style={STRIPES}
          aria-hidden="true"
        >
          <ImageIcon className="h-6 w-6" />
          Project image
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-base font-bold leading-tight line-clamp-2">{n.title}</h3>
        {n.description && <p className="text-xs text-muted-foreground line-clamp-2">{n.description}</p>}

        {n.tech_stack && n.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {n.tech_stack.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="flex-1" />

        {/* Links */}
        <div className="flex flex-col gap-2">
          {n.github_url && (
            <a
              href={n.github_url}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 text-xs hover:bg-secondary/70"
            >
              <Github className="h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 flex-1 leading-tight">
                <strong className="block font-bold">GitHub</strong>
                <span className="block truncate text-muted-foreground">{n.github_url.replace(/^https?:\/\//, "")}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          )}
          {n.demo_url && (
            <a
              href={n.demo_url}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 text-xs hover:bg-secondary/70"
            >
              <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 flex-1 leading-tight">
                <strong className="block font-bold">Demo</strong>
                <span className="block truncate text-muted-foreground">{n.demo_url.replace(/^https?:\/\//, "")}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          )}
        </div>

        {mine && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onDelete}
            aria-label="Delete project"
            className="h-11 justify-start px-3 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" /> Delete
          </Button>
        )}
      </div>
    </article>
  );
}

function AddTile({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[300px] w-[232px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed bg-card/50 p-6 text-center transition-colors hover:bg-card md:w-[256px]"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Plus className="h-6 w-6" />
      </span>
      <span className="font-display text-base font-bold">Add your project</span>
      <span className="text-xs text-muted-foreground">Cover image, links and details</span>
    </button>
  );
}

/* Shown when no peer has shared anything yet (or the search matches nothing). */
function GhostShelf({ searching }: { searching: boolean }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-extrabold tracking-tight">From your peers</h2>
      <div className="-mx-4 flex gap-4 overflow-hidden px-4 md:mx-0 md:px-0" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="w-[232px] shrink-0 overflow-hidden rounded-3xl border bg-card/60 opacity-70 md:w-[256px]">
            <div className={`h-36 ${TINTS[i % TINTS.length]}`} style={STRIPES} />
            <div className="space-y-2 p-4">
              <div className="h-4 w-4/5 rounded bg-secondary" />
              <div className="h-3 w-2/3 rounded bg-secondary" />
              <div className="mt-4 h-11 w-full rounded-xl bg-secondary" />
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {searching ? "No projects match your search." : "No projects from peers yet. Yours could be the first."}
      </p>
    </section>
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
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div><Label>GitHub</Label><Input value={github} onChange={(e) => setGithub(e.target.value)} placeholder="https://github.com/..." /></div>
        <div><Label>Demo</Label><Input value={demo} onChange={(e) => setDemo(e.target.value)} placeholder="https://..." /></div>
      </div>
      <Button type="submit" disabled={busy} className="h-12 w-full rounded-2xl font-bold">
        {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save
      </Button>
    </form>
  );
}