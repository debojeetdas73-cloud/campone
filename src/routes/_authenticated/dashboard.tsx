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
  Bell,
} from "lucide-react";
import { Loader2 } from "lucide-react";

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
    queryKey: ["dashboard-counts", data?.profile?.user_id],
    enabled: !!data?.profile?.university_id,
    queryFn: async () => {
      const [notes, pyqs, routines, notifs] = await Promise.all([
        supabase.from("notes").select("id", { count: "exact", head: true }),
        supabase.from("pyqs").select("id", { count: "exact", head: true }),
        supabase.from("exam_routines").select("id", { count: "exact", head: true }),
        supabase.from("notifications").select("id", { count: "exact", head: true }),
      ]);
      return {
        notes: notes.count ?? 0,
        pyqs: pyqs.count ?? 0,
        routines: routines.count ?? 0,
        notifs: notifs.count ?? 0,
      };
    },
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
    { label: "CGPA Calculator", icon: Calculator, count: 0, to: "/cgpa" as const, tint: "bg-amber-500/10 text-amber-600" },
    { label: "Projects", icon: Lightbulb, count: 0, to: null, tint: "bg-fuchsia-500/10 text-fuchsia-600" },
    { label: "Internships", icon: Briefcase, count: 0, to: null, tint: "bg-cyan-500/10 text-cyan-600" },
    { label: "Marketplace", icon: ShoppingBag, count: 0, to: null, tint: "bg-orange-500/10 text-orange-600" },
    { label: "Lost & Found", icon: Search, count: 0, to: null, tint: "bg-rose-500/10 text-rose-600" },
    { label: "Downloads", icon: Download, count: 0, to: null, tint: "bg-teal-500/10 text-teal-600" },
    { label: "Notifications", icon: Bell, count: counts.data?.notifs ?? 0, to: null, tint: "bg-indigo-500/10 text-indigo-600" },
  ];

  return (
    <AppShell title="Dashboard">
      <div className="p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
        {/* Welcome / cover */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
          <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top_right,theme(colors.blue.200/60),transparent_60%)]" />
          <div className="relative p-8 md:p-10">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              {data.university?.name}
            </div>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">
              Welcome, {firstName}.
            </h1>
            <p className="mt-2 text-muted-foreground">
              {data.department?.name} · Semester {data.semester?.number}
            </p>
          </div>
        </section>

        {/* Module cards */}
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">Your modules</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {cards.map((c) => {
              const inner = (
                <div className="rounded-2xl border border-border bg-card p-4 h-full hover:border-primary/40 hover:shadow-sm transition">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${c.tint}`}>
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div className="mt-4 font-display text-2xl font-semibold">{c.count}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{c.label}</div>
                </div>
              );
              return c.to ? (
                <Link key={c.label} to={c.to}>{inner}</Link>
              ) : (
                <div key={c.label} className="opacity-80 cursor-not-allowed" title="Coming soon">{inner}</div>
              );
            })}
          </div>
        </section>

        {/* Quick tips */}
        <section className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display font-semibold">Upload notes for your batch</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Notes you share are visible only within {data.university?.name}.
            </p>
            <Link to="/notes" className="mt-3 inline-block text-sm text-primary hover:underline">Go to Notes →</Link>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display font-semibold">Track your CGPA</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Add semester GPAs and credits to get your running CGPA.
            </p>
            <Link to="/cgpa" className="mt-3 inline-block text-sm text-primary hover:underline">Open calculator →</Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
