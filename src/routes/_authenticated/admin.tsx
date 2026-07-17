import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus, Shield, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
});

function AdminPage() {
  const { data, isLoading } = useProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && data && !data.isAdmin) navigate({ to: "/dashboard", replace: true });
  }, [data, isLoading, navigate]);

  if (isLoading || !data?.isAdmin) {
    return <AppShell title="Admin"><div className="p-8 text-muted-foreground">Checking access…</div></AppShell>;
  }

  return (
    <AppShell title="Admin">
      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h1 className="font-display text-2xl font-semibold">Admin panel</h1>
        </div>
        <UniversitiesSection />
        <DepartmentsSection />
        <SemestersSection />
        <SubjectsSection />
      </div>
    </AppShell>
  );
}

function UniversitiesSection() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const q = useQuery({
    queryKey: ["admin-universities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("universities").select("*").order("name");
      if (error) throw error;
      return data ?? [];
    },
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("universities").insert({ name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") });
      if (error) throw error;
    },
    onSuccess: () => { setName(""); setSlug(""); toast.success("Added"); qc.invalidateQueries({ queryKey: ["admin-universities"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("universities").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-universities"] }),
  });
  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Universities</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="slug (optional)" value={slug} onChange={(e) => setSlug(e.target.value)} />
          <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
        </div>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {q.data?.map(u => (
            <li key={u.id} className="p-3 flex items-center justify-between">
              <div><div className="font-display font-semibold">{u.name}</div><div className="text-xs text-muted-foreground">{u.slug}</div></div>
              <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(u.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function DepartmentsSection() {
  const qc = useQueryClient();
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const uniQ = useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [] });
  const q = useQuery({
    queryKey: ["admin-departments", universityId],
    enabled: !!universityId,
    queryFn: async () => (await supabase.from("departments").select("*").eq("university_id", universityId!).order("name")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("departments").insert({ university_id: universityId!, name, code }); if (error) throw error; },
    onSuccess: () => { setName(""); setCode(""); qc.invalidateQueries({ queryKey: ["admin-departments"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("departments").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-departments"] }),
  });
  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Departments</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <Select value={universityId ?? undefined} onValueChange={setUniversityId}>
          <SelectTrigger><SelectValue placeholder="Choose university" /></SelectTrigger>
          <SelectContent>{uniQ.data?.map(u => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
        </Select>
        {universityId && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Input placeholder="Department name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map(d => (
                <li key={d.id} className="p-3 flex items-center justify-between">
                  <div><div className="font-display font-semibold">{d.name}</div><div className="text-xs text-muted-foreground">{d.code}</div></div>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(d.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function SemestersSection() {
  const qc = useQueryClient();
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [number, setNumber] = useState("");
  const depQ = useQuery({
    queryKey: ["all-departments"],
    queryFn: async () => (await supabase.from("departments").select("id, name").order("name")).data ?? [],
  });
  const q = useQuery({
    queryKey: ["admin-semesters", departmentId], enabled: !!departmentId,
    queryFn: async () => (await supabase.from("semesters").select("*").eq("department_id", departmentId!).order("number")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("semesters").insert({ department_id: departmentId!, number: parseInt(number, 10) }); if (error) throw error; },
    onSuccess: () => { setNumber(""); qc.invalidateQueries({ queryKey: ["admin-semesters"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Semesters</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <Select value={departmentId ?? undefined} onValueChange={setDepartmentId}>
          <SelectTrigger><SelectValue placeholder="Choose department" /></SelectTrigger>
          <SelectContent>{depQ.data?.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
        </Select>
        {departmentId && (
          <>
            <div className="flex gap-2">
              <Input placeholder="Number" type="number" value={number} onChange={(e) => setNumber(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!number}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {q.data?.map(s => <span key={s.id} className="px-3 py-1 rounded-full bg-secondary text-sm">Sem {s.number}</span>)}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function SubjectsSection() {
  const qc = useQueryClient();
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [semesterId, setSemesterId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const depQ = useQuery({
    queryKey: ["all-departments"],
    queryFn: async () => (await supabase.from("departments").select("id, name").order("name")).data ?? [],
  });
  const semQ = useQuery({
    queryKey: ["admin-semesters", departmentId], enabled: !!departmentId,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId!).order("number")).data ?? [],
  });
  const q = useQuery({
    queryKey: ["admin-subjects", semesterId], enabled: !!semesterId,
    queryFn: async () => (await supabase.from("subjects").select("*").eq("semester_id", semesterId!).order("name")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("subjects").insert({ department_id: departmentId!, semester_id: semesterId!, name, code });
      if (error) throw error;
    },
    onSuccess: () => { setName(""); setCode(""); qc.invalidateQueries({ queryKey: ["admin-subjects"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("subjects").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-subjects"] }),
  });
  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Subjects</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Select value={departmentId ?? undefined} onValueChange={(v) => { setDepartmentId(v); setSemesterId(null); }}>
            <SelectTrigger><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>{depQ.data?.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={semesterId ?? undefined} onValueChange={setSemesterId} disabled={!departmentId}>
            <SelectTrigger><SelectValue placeholder="Semester" /></SelectTrigger>
            <SelectContent>{semQ.data?.map(s => <SelectItem key={s.id} value={s.id}>Sem {s.number}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        {semesterId && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Input placeholder="Subject" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map(s => (
                <li key={s.id} className="p-3 flex items-center justify-between">
                  <div><div className="font-display font-semibold">{s.name}</div><div className="text-xs text-muted-foreground">{s.code}</div></div>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}
