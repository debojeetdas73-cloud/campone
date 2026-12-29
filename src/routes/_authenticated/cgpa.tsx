import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Printer, Calculator, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_authenticated/cgpa")({
  component: CgpaPage,
});

type Sem = { name: string; sgpa: string; credits: string };

// Saved in this browser so the Dashboard can show your CGPA
const STORAGE_KEY = "campone-cgpa";

function CgpaPage() {
  const [semesters, setSemesters] = useState<Sem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // load saved semesters after the page mounts
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSemesters(JSON.parse(raw));
    } catch {
      /* ignore broken or blocked storage */
    }
    setLoaded(true);
  }, []);

  // save whenever the list changes (only after the first load)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(semesters));
    } catch {
      /* ignore */
    }
  }, [semesters, loaded]);
  const [draft, setDraft] = useState<Sem>({ name: "", sgpa: "", credits: "" });

  const cgpa = useMemo(() => {
    let tp = 0, tc = 0;
    for (const s of semesters) {
      const sg = parseFloat(s.sgpa), cr = parseFloat(s.credits);
      if (isNaN(sg) || isNaN(cr) || !cr) continue;
      tp += sg * cr;
      tc += cr;
    }
    return tc ? +(tp / tc).toFixed(2) : 0;
  }, [semesters]);

  const totalCredits = useMemo(
    () => semesters.reduce((a, s) => a + (parseFloat(s.credits) || 0), 0),
    [semesters]
  );

  function add() {
    if (!draft.name || !draft.sgpa || !draft.credits) return;
    setSemesters((s) => [...s, draft]);
    setDraft({ name: "", sgpa: "", credits: "" });
  }

  return (
    <AppShell title="CGPA Calculator">
      <div className="p-4 sm:p-6 md:p-10 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">CGPA Counter</h1>
            <p className="text-sm text-muted-foreground">Add each semester's SGPA and credits to track your cumulative CGPA.</p>
          </div>
          <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4 mr-1" />Print</Button>
        </div>

        {/* Hero CGPA card */}
        <Card className="overflow-hidden border-0">
          <CardContent className="p-0">
            <div className="relative bg-slate-900 text-white p-10 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,theme(colors.blue.500)/40%,transparent_60%)]" />
              <div className="relative flex flex-col md:flex-row items-center md:items-baseline justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
                    <Calculator className="h-3.5 w-3.5" /> Current CGPA
                  </div>
                  <div className="font-display text-7xl md:text-8xl font-semibold mt-2 tabular-nums">
                    {cgpa.toFixed(2)}
                  </div>
                </div>
                <div className="flex gap-6 text-right">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400">Semesters</div>
                    <div className="font-display text-3xl font-semibold mt-1">{semesters.length}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400">Total Credits</div>
                    <div className="font-display text-3xl font-semibold mt-1">{totalCredits}</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Add new semester */}
        <Card>
          <CardContent className="p-6">
            <div className="text-sm font-display font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" /> Add semester
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-3">
              <div>
                <Label className="text-xs">Semester</Label>
                <Input placeholder="e.g. Sem 3" value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
              </div>
              <div>
                <Label className="text-xs">SGPA</Label>
                <Input type="number" step="0.01" min="0" max="10" placeholder="8.75" value={draft.sgpa} onChange={(e) => setDraft((d) => ({ ...d, sgpa: e.target.value }))} />
              </div>
              <div>
                <Label className="text-xs">Credits</Label>
                <Input type="number" placeholder="22" value={draft.credits} onChange={(e) => setDraft((d) => ({ ...d, credits: e.target.value }))} />
              </div>
              <div className="flex items-end">
                <Button onClick={add} className="w-full"><Plus className="h-4 w-4 mr-1" />Add</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* List */}
        <Card>
          <CardContent className="p-6">
            <div className="text-sm font-display font-semibold mb-4">Semesters</div>
            {semesters.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                <Calculator className="h-8 w-8 mx-auto mb-2 opacity-40" />
                No semesters added yet
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {semesters.map((s, i) => (
                  <li key={i} className="py-3 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-display font-semibold">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-display font-semibold">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.credits} credits</div>
                    </div>
                    <div className="font-display text-xl font-semibold tabular-nums">{parseFloat(s.sgpa).toFixed(2)}</div>
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setSemesters((x) => x.filter((_, j) => j !== i))}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}