import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { supabase } from "@/integrations/supabase/client";
import {
  Search,
  BookOpen,
  FileText,
  Lightbulb,
  Briefcase,
  ShoppingBag,
  Download,
  Link as LinkIcon,
} from "lucide-react";

type Hit = { id: string; title: string; kind: string; to: string };

function indiaToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Hit[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!q || q.length < 2) {
      setResults([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const like = `%${q}%`;
      const safeQuery = q.replace(/[,()%\\"]/g, " ").trim();
      const internshipRequest = safeQuery
        ? supabase
            .from("internship_listings")
            .select("id, title, organisation_name, company")
            .eq("status", "active")
            .eq("verification_status", "verified")
            .gte("application_deadline", indiaToday())
            .or(
              `title.ilike.%${safeQuery}%,organisation_name.ilike.%${safeQuery}%,company.ilike.%${safeQuery}%`,
            )
            .limit(5)
        : Promise.resolve({
            data: [] as {
              id: string;
              title: string;
              organisation_name: string | null;
              company: string | null;
            }[],
          });
      const [notes, pyqs, projects, internships, market, downloads, links] = await Promise.all([
        supabase.from("notes").select("id, title").ilike("title", like).limit(5),
        supabase.from("pyqs").select("id, year, subject_id").limit(5),
        supabase.from("projects").select("id, title").ilike("title", like).limit(5),
        internshipRequest,
        supabase.from("marketplace_items").select("id, title").ilike("title", like).limit(5),
        supabase.from("downloads").select("id, title").ilike("title", like).limit(5),
        supabase.from("university_links").select("id, title").ilike("title", like).limit(5),
      ]);
      if (cancelled) return;
      const hits: Hit[] = [
        ...(notes.data ?? []).map((r) => ({
          id: r.id,
          title: r.title,
          kind: "Note",
          to: "/notes",
        })),
        ...(pyqs.data ?? []).map((r) => ({
          id: r.id,
          title: `PYQ ${r.year}`,
          kind: "PYQ",
          to: "/pyq",
        })),
        ...(projects.data ?? []).map((r) => ({
          id: r.id,
          title: r.title,
          kind: "Project",
          to: "/projects",
        })),
        ...(internships.data ?? []).map((r) => ({
          id: r.id,
          title: `${r.title} · ${r.organisation_name || r.company || "Internship"}`,
          kind: "Internship",
          to: "/internships",
        })),
        ...(market.data ?? []).map((r) => ({
          id: r.id,
          title: r.title,
          kind: "Marketplace",
          to: "/marketplace",
        })),
        ...(downloads.data ?? []).map((r) => ({
          id: r.id,
          title: r.title,
          kind: "Download",
          to: "/downloads",
        })),
        ...(links.data ?? []).map((r) => ({
          id: r.id,
          title: r.title,
          kind: "Link",
          to: "/university-links",
        })),
      ];
      setResults(hits);
    })();
    return () => {
      cancelled = true;
    };
  }, [q]);

  const iconFor = (k: string) => {
    switch (k) {
      case "Note":
        return BookOpen;
      case "PYQ":
        return FileText;
      case "Project":
        return Lightbulb;
      case "Internship":
        return Briefcase;
      case "Marketplace":
        return ShoppingBag;
      case "Download":
        return Download;
      case "Link":
        return LinkIcon;
      default:
        return Search;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative hidden md:flex w-72 items-center gap-2 rounded-md border border-border bg-background h-9 px-3 text-sm text-muted-foreground hover:border-primary/40 transition"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search everything…</span>
        <kbd className="ml-auto text-[10px] rounded bg-muted px-1.5 py-0.5">⌘K</kbd>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition hover:border-primary/40 md:hidden"
      >
        <Search className="h-4 w-4" />
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search notes, PYQs, projects, internships…"
          value={q}
          onValueChange={setQ}
        />
        <CommandList>
          <CommandEmpty>
            {q.length < 2 ? "Type at least 2 characters" : "No results found."}
          </CommandEmpty>
          {results.length > 0 && (
            <CommandGroup heading="Results">
              {results.map((r) => {
                const Icon = iconFor(r.kind);
                return (
                  <CommandItem
                    key={r.kind + r.id}
                    onSelect={() => {
                      setOpen(false);
                      navigate({ to: r.to });
                    }}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    <span className="flex-1">{r.title}</span>
                    <span className="text-xs text-muted-foreground">{r.kind}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
