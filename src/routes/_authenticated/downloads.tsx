import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
export const Route = createFileRoute("/_authenticated/downloads")({
  component: DownloadsPage,
});

function DownloadsPage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const q = useQuery({
    queryKey: ["my-downloads", p?.profile?.user_id],
    enabled: !!p?.profile?.user_id,

    queryFn: async () => {
      const { data, error } = await supabase
        .from("download_history")
        .select("*")
        .eq("user_id", p!.profile!.user_id)
        .order("downloaded_at", { ascending: false });

      if (error) throw error;

      return data ?? [];
    },
  });
  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("download_history")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },

    onSuccess: () => {
      toast.success("Removed from download history");

      qc.invalidateQueries({
        queryKey: ["my-downloads"],
      });
    },

    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <AppShell title="Downloads">
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">My Downloads</h1>
            <p className="text-sm text-muted-foreground">All the files you've downloaded from CampOne.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56" />
          </div>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">No resources yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((n) => {
              
              return (
                <Card key={n.id}>
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
                      <Download className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-semibold line-clamp-1">
                        {n.title}
                      </div>

                      <div className="text-xs text-muted-foreground mt-1">
                        {n.resource_type.toUpperCase()}
                      </div>

                      <div className="text-xs text-muted-foreground">
                        Downloaded {new Date(n.downloaded_at).toLocaleDateString()}
                      </div>
                      
                      <div className="mt-2 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(n.file_url, "_blank")}
                        >
                          <Download className="h-3.5 w-3.5 mr-1" />
                          Download Again
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => del.mutate(n.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                        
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

