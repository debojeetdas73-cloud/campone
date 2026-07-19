import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, ExternalLink, Link as LinkIcon } from "lucide-react";

export const Route = createFileRoute("/_authenticated/university-links")({
  component: UniversityLinksPage,
});

function UniversityLinksPage() {
  const { data: p } = useProfile();

  const q = useQuery({
    queryKey: ["university-links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("university_links")
        .select("id, title, url, category, description, icon, created_at")
        .order("category")
        .order("title");
      if (error) throw error;
      return data ?? [];
    },
  });

  const grouped: Record<string, typeof q.data> = {};
  (q.data ?? []).forEach((l) => {
    const k = l.category ?? "other";
    grouped[k] = [...(grouped[k] ?? []), l];
  });

  return (
    <AppShell title="University Links">
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold">{p?.university?.name ?? "University"} — Quick Links</h1>
          <p className="text-sm text-muted-foreground">Official links curated by your university admin.</p>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : (q.data?.length ?? 0) === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No links added yet. Admins can add them from the Admin panel.</CardContent></Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(grouped).map(([cat, items]) => (
              <section key={cat}>
                <h2 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-3">{cat}</h2>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {items?.map((l) => (
                    <a key={l.id} href={l.url} target="_blank" rel="noreferrer" className="group">
                      <Card className="hover:border-primary/40 hover:shadow-sm transition h-full">
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <LinkIcon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-display font-semibold flex items-center gap-1.5">
                              <span className="line-clamp-1">{l.title}</span>
                              <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
                            </div>
                            {l.description && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{l.description}</p>}
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
