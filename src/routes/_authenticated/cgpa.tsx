import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Printer } from "lucide-react";

export const Route = createFileRoute("/_authenticated/cgpa")({
  component: CgpaPage,
});

type Course = { name: string; credits: string; grade: string };
type Semester = { name: string; courses: Course[] };

const gradeMap: Record<string, number> = {
  "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0,
};

function gradeToPoint(g: string): number {
  const key = g.toUpperCase();
  if (key in gradeMap) return gradeMap[key];
  const n = parseFloat(g);
  return isNaN(n) ? 0 : n;
}

function CgpaPage() {
  const [semesters, setSemesters] = useState<Semester[]>([
    { name: "Semester 1", courses: [{ name: "", credits: "3", grade: "A" }] },
  ]);

  const sgpas = useMemo(() => semesters.map((sem) => {
    let tp = 0, tc = 0;
    for (const c of sem.courses) {
      const cr = parseFloat(c.credits);
      if (!cr) continue;
      tp += gradeToPoint(c.grade) * cr;
      tc += cr;
    }
    return tc ? { sgpa: +(tp / tc).toFixed(2), credits: tc, points: tp } : { sgpa: 0, credits: 0, points: 0 };
  }), [semesters]);

  const cgpa = useMemo(() => {
    let tp = 0, tc = 0;
    for (const s of sgpas) { tp += s.points; tc += s.credits; }
    return tc ? +(tp / tc).toFixed(2) : 0;
  }, [sgpas]);

  return (
    <AppShell title="CGPA Calculator">
      <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">CGPA Calculator</h1>
            <p className="text-sm text-muted-foreground">Add semesters and courses to compute SGPA and cumulative CGPA.</p>
          </div>
          <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4 mr-1" />Print / PDF</Button>
        </div>

        <Card>
          <CardContent className="p-6 flex flex-wrap items-baseline gap-8">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">CGPA</div>
              <div className="font-display text-4xl font-semibold text-primary">{cgpa.toFixed(2)}</div>
            </div>
            <div className="flex gap-6">
              {sgpas.map((s, i) => (
                <div key={i}>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">SGPA {i + 1}</div>
                  <div className="font-display text-xl font-semibold">{s.sgpa.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {semesters.map((sem, si) => (
          <Card key={si}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-display text-base">{sem.name}</CardTitle>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setSemesters(s => s.map((x, j) => j === si ? { ...x, courses: [...x.courses, { name: "", credits: "3", grade: "A" }] } : x))}>
                  <Plus className="h-3.5 w-3.5 mr-1" />Course
                </Button>
                {semesters.length > 1 && (
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setSemesters(s => s.filter((_, j) => j !== si))}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-12 gap-2 text-xs uppercase tracking-wider text-muted-foreground px-1">
                <div className="col-span-6">Course</div>
                <div className="col-span-3">Credits</div>
                <div className="col-span-3">Grade</div>
              </div>
              {sem.courses.map((c, ci) => (
                <div key={ci} className="grid grid-cols-12 gap-2">
                  <Input className="col-span-6" placeholder="Course" value={c.name} onChange={(e) => setSemesters(s => s.map((x, j) => j === si ? { ...x, courses: x.courses.map((y, k) => k === ci ? { ...y, name: e.target.value } : y) } : x))} />
                  <Input className="col-span-3" type="number" step="0.5" value={c.credits} onChange={(e) => setSemesters(s => s.map((x, j) => j === si ? { ...x, courses: x.courses.map((y, k) => k === ci ? { ...y, credits: e.target.value } : y) } : x))} />
                  <Input className="col-span-3" placeholder="A / 9" value={c.grade} onChange={(e) => setSemesters(s => s.map((x, j) => j === si ? { ...x, courses: x.courses.map((y, k) => k === ci ? { ...y, grade: e.target.value } : y) } : x))} />
                </div>
              ))}
              <div className="text-xs text-muted-foreground pt-2">
                O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0. You can also type a numeric grade point.
              </div>
            </CardContent>
          </Card>
        ))}

        <Button variant="outline" onClick={() => setSemesters(s => [...s, { name: `Semester ${s.length + 1}`, courses: [{ name: "", credits: "3", grade: "A" }] }])}>
          <Plus className="h-4 w-4 mr-1" />Add semester
        </Button>
      </div>
    </AppShell>
  );
}
