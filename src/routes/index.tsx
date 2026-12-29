import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FileText,
  CalendarDays,
  Calculator,
  Bell,
  Briefcase,
  ShoppingBag,
  Search,
  Lightbulb,
  Download,
  GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampOne — Your university, all in one place" },
      {
        name: "description",
        content:
          "Notes, PYQs, exam routines, CGPA calculator and more — scoped strictly to your university, department and semester.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: BookOpen, label: "Notes", desc: "Subject-wise notes shared by your seniors and classmates." },
  { icon: FileText, label: "PYQs", desc: "Previous year question papers organized by subject and year." },
  { icon: CalendarDays, label: "Exam Routine", desc: "Department schedules with time-blocked views." },
  { icon: Calculator, label: "CGPA Calculator", desc: "SGPA and CGPA in seconds, exportable." },
  { icon: Briefcase, label: "Internships", desc: "Openings matched to your department." },
  { icon: Lightbulb, label: "Project Ideas", desc: "Curated for coding, mechanical, civil and more." },
  { icon: ShoppingBag, label: "Marketplace", desc: "Buy and sell books, notes and gear on campus." },
  { icon: Search, label: "Lost & Found", desc: "Report and recover items with photos." },
  { icon: Bell, label: "Notifications", desc: "Realtime, only from your university." },
  { icon: Download, label: "Downloads", desc: "Forms, prospectus, syllabus, circulars." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </span>
            CampOne
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <Link to="/business-hub" className="hover:text-foreground">Business Hub</Link>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/auth">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/auth" search={{ mode: "signup" }}>Create account</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,theme(colors.blue.100/50),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Built for Indian universities
          </div>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground max-w-3xl mx-auto">
            Your university, all in one calm place.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Notes, PYQs, exam routines and a CGPA calculator — organized by university, department and semester. Nothing from other campuses ever bleeds in.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/auth" search={{ mode: "signup" }}>Get started free</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/auth">I already have an account</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-semibold text-center">Everything you actually use.</h2>
        <p className="mt-3 text-center text-muted-foreground max-w-xl mx-auto">
          Ten focused modules — starting with the essentials.
        </p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-sm"
            >
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <f.icon className="h-4 w-4" />
              </div>
              <div className="mt-4 font-display font-semibold">{f.label}</div>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How */}
      <section id="how" className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-14 grid gap-6 sm:px-6 sm:py-20 md:grid-cols-3 md:gap-8">
          {[
            { n: "1", t: "Sign in", d: "Email and password — one minute." },
            { n: "2", t: "Pick your university, department, semester", d: "This locks your data to your campus only." },
            { n: "3", t: "Open your dashboard", d: "Notes, PYQs, routine and CGPA — right there." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl bg-card border border-border p-6">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-semibold">
                {s.n}
              </div>
              <div className="mt-4 font-display text-lg font-semibold">{s.t}</div>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl min-h-16 px-4 py-4 flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:h-16 sm:flex-row sm:gap-0 sm:px-6 sm:py-0">
          <div>© {new Date().getFullYear()} CampOne</div>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-foreground">Features</a>
            <Link to="/auth" className="hover:text-foreground">Sign in</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
