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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ShoppingBag, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/image-uploader";
import { SignedImage } from "@/components/signed-image";

export const Route = createFileRoute("/_authenticated/marketplace")({
  component: MarketplacePage,
});

function MarketplacePage() {
  const { data: p } = useProfile();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const q = useQuery({
    queryKey: ["marketplace"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marketplace_items")
        .select("id, seller_id, title, description, price, category, condition, contact, status, images, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("marketplace_items").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Removed"); qc.invalidateQueries({ queryKey: ["marketplace"] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <AppShell title="Marketplace">
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold">Marketplace</h1>
            <p className="text-sm text-muted-foreground">Buy & sell within your university.</p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56" />
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-1" /> Sell</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle className="font-display">List an item</DialogTitle></DialogHeader>
                <NewItemForm onDone={() => { setOpen(false); qc.invalidateQueries({ queryKey: ["marketplace"] }); }} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading…</div>
        ) : filtered.length === 0 ? (
          <Card><CardContent className="p-10 text-center text-muted-foreground">Nothing listed yet.</CardContent></Card>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((n) => {
              const mine = n.seller_id === p?.profile?.user_id;
              return (
                <Card key={n.id} className="overflow-hidden">
                  {n.images?.[0] ? (
                    <SignedImage bucket="marketplace-images" path={n.images[0]} className="w-full h-40 object-cover" />
                  ) : (
                    <div className="w-full h-40 bg-secondary flex items-center justify-center"><ShoppingBag className="h-6 w-6 text-muted-foreground" /></div>
                  )}
                  <CardContent className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="font-display font-semibold line-clamp-1">{n.title}</div>
                      <div className="font-display font-semibold text-primary">₹{Number(n.price).toLocaleString()}</div>
                    </div>
                    {n.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{n.description}</p>}
                    <div className="mt-2 flex gap-2 text-[10px]">
                      {n.category && <span className="px-2 py-0.5 rounded-full bg-secondary">{n.category}</span>}
                      {n.condition && <span className="px-2 py-0.5 rounded-full bg-secondary">{n.condition}</span>}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      {n.contact && <div className="text-xs text-muted-foreground">Contact: {n.contact}</div>}
                      {mine && (
                        <Button size="sm" variant="ghost" onClick={() => del.mutate(n.id)} className="text-destructive ml-auto">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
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

function NewItemForm({ onDone }: { onDone: () => void }) {
  const { data: p } = useProfile();
  const [state, setState] = useState({ title: "", description: "", price: "0", category: "", condition: "Good", contact: "" });
  const [images, setImages] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!p?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("marketplace_items").insert({
        seller_id: p.profile.user_id,
        university_id: p.profile.university_id!,
        title: state.title, description: state.description || null,
        price: parseFloat(state.price) || 0, category: state.category || null,
        condition: state.condition || null, contact: state.contact || null,
        images,
      });
      if (error) throw error;
      toast.success("Listed"); onDone();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }
  const upd = (k: keyof typeof state) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setState((s) => ({ ...s, [k]: e.target.value }));

  return (
    <form onSubmit={submit} className="space-y-3">
      <div><Label>Title</Label><Input value={state.title} onChange={upd("title")} required /></div>
      <div><Label>Description</Label><Textarea value={state.description} onChange={upd("description")} rows={3} /></div>
      <div className="grid grid-cols-3 gap-2">
        <div><Label>Price (₹)</Label><Input type="number" value={state.price} onChange={upd("price")} /></div>
        <div><Label>Category</Label><Input value={state.category} onChange={upd("category")} placeholder="Books" /></div>
        <div><Label>Condition</Label><Input value={state.condition} onChange={upd("condition")} /></div>
      </div>
      <div><Label>Contact</Label><Input value={state.contact} onChange={upd("contact")} placeholder="WhatsApp / email" /></div>
      <div><Label>Photos</Label><ImageUploader bucket="marketplace-images" userId={p?.profile?.user_id ?? ""} value={images} onChange={setImages} max={4} /></div>
      <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}List</Button>
    </form>
  );
}
