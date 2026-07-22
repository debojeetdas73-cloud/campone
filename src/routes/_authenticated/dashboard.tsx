import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import {
  BookOpen,
  FileText,
  CalendarDays,
  Calculator,
  Briefcase,
  Lightbulb,
  ShoppingBag,
  Search,
  Download,
  Loader2,
  Sparkles,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { data, isLoading } = useProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && data && (!data.profile?.university_id || !data.profile?.department_id || !data.profile?.semester_id)) {
      navigate({ to: "/onboarding", replace: true });
    }
  }, [data, isLoading, navigate]);

  const counts = useQuery({
    queryKey: ["dashboard-counts"],
    enabled: !!data?.profile?.university_id,
    queryFn: async () => {
      const [notes, pyqs, routines, projects, internships, market, lostFound, downloads, events] = await Promise.all([
        supabase.from("notes").select("id", { count: "exact", head: true }),
        supabase.from("pyqs").select("id", { count: "exact", head: true }),
        supabase.from("exam_routines").select("id", { count: "exact", head: true }),
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase.from("internships").select("id", { count: "exact", head: true }),
        supabase.from("marketplace_items").select("id", { count: "exact", head: true }),
        supabase.from("lost_found").select("id", { count: "exact", head: true }),
        supabase.from("downloads").select("id", { count: "exact", head: true }),
        supabase.from("events").select("id", { count: "exact", head: true }),
      ]);
      return {
        notes: notes.count ?? 0, pyqs: pyqs.count ?? 0, routines: routines.count ?? 0,
        projects: projects.count ?? 0, internships: internships.count ?? 0,
        marketplace: market.count ?? 0, lostFound: lostFound.count ?? 0, downloads: downloads.count ?? 0,
        events: events.count ?? 0,
      };
    },
  });

  const linksQ = useQuery({
    queryKey: ["dashboard-links"],
    enabled: !!data?.profile?.university_id,
    queryFn: async () =>
      (await supabase.from("university_links").select("id, title, url, category").order("category").limit(6)).data ?? [],
  });

  if (isLoading || !data?.profile) {
    return (
      <AppShell title="Dashboard">
        <div className="p-8 flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      </AppShell>
    );
  }

  const firstName = (data.profile.full_name ?? "").split(" ")[0] || "there";

  const cards = [
    { label: "Notes", icon: BookOpen, count: counts.data?.notes ?? 0, to: "/notes" as const, tint: "bg-blue-500/10 text-blue-600" },
    { label: "PYQ", icon: FileText, count: counts.data?.pyqs ?? 0, to: "/pyq" as const, tint: "bg-violet-500/10 text-violet-600" },
    { label: "Exam Routine", icon: CalendarDays, count: counts.data?.routines ?? 0, to: "/exam-routine" as const, tint: "bg-emerald-500/10 text-emerald-600" },
    { label: "CGPA", icon: Calculator, count: 0, to: "/cgpa" as const, tint: "bg-amber-500/10 text-amber-600" },
    { label: "Events", icon: Sparkles, count: counts.data?.events ?? 0, to: "/events" as const, tint: "bg-pink-500/10 text-pink-600" },
    { label: "Projects", icon: Lightbulb, count: counts.data?.projects ?? 0, to: "/projects" as const, tint: "bg-fuchsia-500/10 text-fuchsia-600" },
    { label: "Internships", icon: Briefcase, count: counts.data?.internships ?? 0, to: "/internships" as const, tint: "bg-cyan-500/10 text-cyan-600" },
    { label: "Marketplace", icon: ShoppingBag, count: counts.data?.marketplace ?? 0, to: "/marketplace" as const, tint: "bg-orange-500/10 text-orange-600" },
    { label: "Lost & Found", icon: Search, count: counts.data?.lostFound ?? 0, to: "/lost-found" as const, tint: "bg-rose-500/10 text-rose-600" },
    { label: "Downloads", icon: Download, count: counts.data?.downloads ?? 0, to: "/downloads" as const, tint: "bg-teal-500/10 text-teal-600" },
    { label: "Uni Links", icon: LinkIcon, count: linksQ.data?.length ?? 0, to: "/university-links" as const, tint: "bg-indigo-500/10 text-indigo-600" },
  ];

  return (
    <AppShell title="Dashboard">
      <div className="p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
        <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
          <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top_right,theme(colors.blue.200/60),transparent_60%)]" />
          <div className="relative p-8 md:p-10">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{data.college?.name ?? data.university?.name}</div>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Welcome, {firstName}.</h1>
            <p className="mt-2 text-muted-foreground">{data.department?.name} · Semester {data.semester?.number}</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold mb-4">Your modules</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {cards.map((c) => (
              <Link key={c.label} to={c.to}>
                <div className="rounded-2xl border border-border bg-card p-4 h-full hover:border-primary/40 hover:shadow-sm transition">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${c.tint}`}>
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div className="mt-4 font-display text-2xl font-semibold">{c.count}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{c.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {(linksQ.data?.length ?? 0) > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold">Quick university links</h2>
              <Link to="/university-links" className="text-sm text-primary hover:underline">See all →</Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {linksQ.data?.map((l) => (
                <a key={l.id} href={l.url} target="_blank" rel="noreferrer"
                  className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition flex items-start gap-3 group">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <LinkIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-semibold flex items-center gap-1.5">
                      <span className="line-clamp-1">{l.title}</span>
                      <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{l.category}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
