import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchableSelect } from "@/components/searchable-select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Plus, Shield, Trash2, UserPlus, Link as LinkIcon, Info, Pencil, Building2, Sliders } from "lucide-react";
import { toast } from "sonner";

const ROLE_INFO: Record<string, { title: string; perms: string[]; color: string }> = {
  admin: { title: "Site Admin", color: "bg-rose-500/10 text-rose-600 border-rose-500/40", perms: ["Manage every university, college, department & subject", "Edit/delete any content", "Assign any role"] },
  university_admin: { title: "University Admin", color: "bg-blue-500/10 text-blue-600 border-blue-500/40", perms: ["Manage all notes, PYQs, marketplace, lost & found, exam routines in the university", "Curate university links"] },
  dept_moderator: { title: "Department Moderator", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/40", perms: ["Edit & delete notes/PYQs/routines in their department"] },
  content_contributor: { title: "Content Contributor", color: "bg-amber-500/10 text-amber-600 border-amber-500/40", perms: ["Trusted uploader — appears in leaderboards"] },
  student: { title: "Student", color: "bg-slate-500/10 text-slate-600 border-slate-500/40", perms: ["Default — view content & manage own uploads"] },
};

export const Route = createFileRoute("/_authenticated/admin-old")({
  head: () => ({ meta: [{ title: "Admin — CampOne" }, { name: "description", content: "Admin control panel." }] }),
  component: AdminPage,
});

function AdminPage() {
  const { data, isLoading } = useProfile();
  const navigate = useNavigate();
  useEffect(() => { if (!isLoading && data && !data.isAdmin) navigate({ to: "/dashboard", replace: true }); }, [data, isLoading, navigate]);
  if (isLoading || !data?.isAdmin) return <AppShell title="Admin"><div className="p-8 text-muted-foreground">Checking access…</div></AppShell>;

  return (
    <AppShell title="Admin">
      <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /><h1 className="font-display text-2xl font-semibold">Admin panel</h1></div>
        <Tabs defaultValue="metadata">
          <TabsList>
            <TabsTrigger value="metadata">Metadata</TabsTrigger>
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="links">Institution Links</TabsTrigger>
            <TabsTrigger value="moderation">Moderation</TabsTrigger>
          </TabsList>
          <TabsContent value="metadata" className="space-y-4 mt-4">
            <UniversitiesSection />
            <CollegesSection />
            <DepartmentsSection />
            <SemestersSection />
            <SubjectsSection />
          </TabsContent>
          <TabsContent value="roles" className="mt-4"><RolesSection /></TabsContent>
          <TabsContent value="links" className="mt-4"><UniversityLinksSection /></TabsContent>
          <TabsContent value="moderation" className="mt-4"><ModerationSection /></TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

// ============ helpers ============
function useUniversities() {
  return useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("id, name, slug, description").order("name")).data ?? [] });
}

// ============ Universities ============
function UniversitiesSection() {
  const qc = useQueryClient();
  const [name, setName] = useState(""); const [slug, setSlug] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; slug: string } | null>(null);
  const q = useUniversities();

  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("universities").insert({ name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") }); if (error) throw error; },
    onSuccess: () => { setName(""); setSlug(""); toast.success("Added"); qc.invalidateQueries({ queryKey: ["admin-universities"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const upd = useMutation({
    mutationFn: async () => { if (!editing) return; const { error } = await supabase.from("universities").update({ name: editing.name, slug: editing.slug }).eq("id", editing.id); if (error) throw error; },
    onSuccess: () => { setEditing(null); toast.success("Updated"); qc.invalidateQueries({ queryKey: ["admin-universities"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("universities").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-universities"] }),
    onError: (e) => toast.error((e as Error).message),
  });

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><Building2 className="h-4 w-4 text-primary" />Universities</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="slug (optional)" value={slug} onChange={(e) => setSlug(e.target.value)} />
          <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
        </div>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {q.data?.map((u) => (
            <li key={u.id} className="p-3 flex items-center justify-between">
              <div><div className="font-display font-semibold">{u.name}</div><div className="text-xs text-muted-foreground">{u.slug}</div></div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => setEditing({ id: u.id, name: u.name, slug: u.slug })}><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(u.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent><DialogHeader><DialogTitle>Edit university</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <Button onClick={() => upd.mutate()} className="w-full">{upd.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

// ============ Colleges ============
function CollegesSection() {
  const qc = useQueryClient();
  const [scope, setScope] = useState<string | null>(null); // "independent" or university_id
  const [name, setName] = useState(""); const [slug, setSlug] = useState(""); const [code, setCode] = useState("");
  const [collegeType, setCollegeType] = useState<
    "affiliated" | "autonomous" | "independent"
  >("affiliated");

  const [shortName, setShortName] = useState("");
  const [website, setWebsite] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; slug: string; code: string | null; university_id: string | null } | null>(null);
  const uniQ = useUniversities();

  const q = useQuery({
    queryKey: ["admin-colleges", scope], enabled: !!scope,
    queryFn: async () => {
      const query = supabase.from("colleges").select("id, name, slug, code, university_id, is_independent").order("name");
      const { data } = scope === "independent" ? await query.eq("is_independent", true) : await query.eq("university_id", scope!);
      return data ?? [];
    },
  });
  const add = useMutation({
    mutationFn: async () => {
      const s = slug || name.toLowerCase().replace(/\s+/g, "-");
      const payload = {
        name,
        slug: s,
        code: code || null,

        college_type: collegeType,

        university_id:
          collegeType === "affiliated"
            ? scope
            : null,

        website: website || null,
        city: city || null,
        state: stateName || null,
        description: description || null,

        logo_url: null,
      };
      const { error } = await supabase.from("colleges").insert(payload); if (error) throw error;
    },
    onSuccess: () => {
      setName("");
      setSlug("");
      setCode("");

      setWebsite("");
      setCity("");
      setStateName("");
      setDescription("");

      setCollegeType("affiliated");

      toast.success("College added");

      qc.invalidateQueries({
        queryKey: ["admin-colleges"],
      });
    },
    onError: (e) => toast.error((e as Error).message),
  });
  const upd = useMutation({
    mutationFn: async () => { if (!editing) return; const { error } = await supabase.from("colleges").update({ name: editing.name, slug: editing.slug, code: editing.code }).eq("id", editing.id); if (error) throw error; },
    onSuccess: () => { setEditing(null); toast.success("Updated"); qc.invalidateQueries({ queryKey: ["admin-colleges"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("colleges").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-colleges"] }),
    onError: (e) => toast.error((e as Error).message),
  });

  const scopeOpts = [{ value: "independent", label: "Independent colleges", hint: "Not under any university" },
    ...(uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name, hint: "Under this university" }))];

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Colleges</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-2">

          <div>
            <Label>College Type</Label>

            <SearchableSelect
              value={collegeType}
              onChange={(v) =>
                setCollegeType(
                  v as "affiliated" | "autonomous" | "independent"
                )
              }
              options={[
                {
                  value: "affiliated",
                  label: "Affiliated College",
                },
                {
                  value: "autonomous",
                  label: "Autonomous College",
                },
                {
                  value: "independent",
                  label: "Independent Institution",
                },
              ]}
            />
          </div>

          {collegeType === "affiliated" && (
            <div>
              <Label>Parent University</Label>

              <SearchableSelect
                options={(uniQ.data ?? []).map((u) => ({
                  value: u.id,
                  label: u.name,
                }))}
                value={scope}
                onChange={setScope}
                placeholder="Choose university"
              />
            </div>
          )}

        </div>
        {scope && (
          <>
            <div className="grid grid-cols-4 gap-2">
              <Input placeholder="College name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Slug (optional)" value={slug} onChange={(e) => setSlug(e.target.value)} />
              <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map((c) => (
                <li key={c.id} className="p-3 flex items-center justify-between">
                  <div>
                    <div className="font-display font-semibold">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.code} · {c.is_independent ? "Independent" : "Under university"}</div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ id: c.id, name: c.name, slug: c.slug, code: c.code, university_id: c.university_id })}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(c.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </li>
              ))}
              {q.data?.length === 0 && <li className="p-3 text-xs text-muted-foreground">No colleges yet.</li>}
            </ul>
          </>
        )}
      </CardContent>
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent><DialogHeader><DialogTitle>Edit college</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Slug</Label><Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div><Label>Code</Label><Input value={editing.code ?? ""} onChange={(e) => setEditing({ ...editing, code: e.target.value })} /></div>
              <Button onClick={() => upd.mutate()} className="w-full">{upd.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

// ============ Cascading college picker helper ============
function useCollegesForUniversity(universityId: string | null) {
  return useQuery({
    queryKey: ["admin-colleges-for-uni", universityId], enabled: !!universityId,
    queryFn: async () => (await supabase.from("colleges").select("id, name").eq("university_id", universityId!).order("name")).data ?? [],
  });
}

// ============ Departments (cascading: uni → college) ============
function DepartmentsSection() {
  const qc = useQueryClient();
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [name, setName] = useState(""); const [code, setCode] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; code: string | null } | null>(null);
  const uniQ = useUniversities();
  const colQ = useCollegesForUniversity(universityId);

  const q = useQuery({
    queryKey: ["admin-departments", universityId, collegeId], enabled: !!universityId,
    queryFn: async () => {
      let query = supabase.from("departments").select("id, name, code, college_id").eq("university_id", universityId!).order("name");
      if (collegeId) query = query.eq("college_id", collegeId);
      const { data } = await query;
      return data ?? [];
    },
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("departments").insert({ university_id: universityId!, college_id: collegeId, name, code }); if (error) throw error; },
    onSuccess: () => { setName(""); setCode(""); toast.success("Added"); qc.invalidateQueries({ queryKey: ["admin-departments"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const upd = useMutation({
    mutationFn: async () => { if (!editing) return; const { error } = await supabase.from("departments").update({ name: editing.name, code: editing.code }).eq("id", editing.id); if (error) throw error; },
    onSuccess: () => { setEditing(null); qc.invalidateQueries({ queryKey: ["admin-departments"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("departments").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-departments"] }),
  });
  const uniOpts = (uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name }));
  const colOpts = (colQ.data ?? []).map((c) => ({ value: c.id, label: c.name }));

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Departments</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-2">
          <div><Label>University</Label>
            <SearchableSelect options={uniOpts} value={universityId} onChange={(v) => { setUniversityId(v); setCollegeId(null); }} placeholder="Choose university" searchPlaceholder="Search universities…" />
          </div>
          <div><Label>College</Label>
            <SearchableSelect options={colOpts} value={collegeId} onChange={setCollegeId} placeholder={universityId ? (colQ.isLoading ? "Loading…" : "Choose college") : "Pick university first"} searchPlaceholder="Search colleges…" disabled={!universityId} />
          </div>
        </div>
        {universityId && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Input placeholder="Department name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map((d) => (
                <li key={d.id} className="p-3 flex items-center justify-between">
                  <div><div className="font-display font-semibold">{d.name}</div><div className="text-xs text-muted-foreground">{d.code}</div></div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ id: d.id, name: d.name, code: d.code })}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(d.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </li>
              ))}
              {q.data?.length === 0 && <li className="p-3 text-xs text-muted-foreground">No departments yet in this scope.</li>}
            </ul>
          </>
        )}
      </CardContent>
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent><DialogHeader><DialogTitle>Edit department</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Code</Label><Input value={editing.code ?? ""} onChange={(e) => setEditing({ ...editing, code: e.target.value })} /></div>
              <Button onClick={() => upd.mutate()} className="w-full">Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

// ============ Semesters (cascading: uni → college → dept) ============
function SemestersSection() {
  const qc = useQueryClient();
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [number, setNumber] = useState("");
  const uniQ = useUniversities();
  const colQ = useCollegesForUniversity(universityId);
  const depQ = useQuery({
    queryKey: ["dept-scoped", universityId, collegeId], enabled: !!universityId,
    queryFn: async () => {
      let query = supabase.from("departments").select("id, name").eq("university_id", universityId!).order("name");
      if (collegeId) query = query.eq("college_id", collegeId);
      const { data } = await query;
      return data ?? [];
    },
  });
  const q = useQuery({
    queryKey: ["admin-semesters", departmentId], enabled: !!departmentId,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId!).order("number")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("semesters").insert({ department_id: departmentId!, number: parseInt(number, 10) }); if (error) throw error; },
    onSuccess: () => { setNumber(""); qc.invalidateQueries({ queryKey: ["admin-semesters"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("semesters").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-semesters"] }),
  });

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base">Semesters</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-3 gap-2">
          <div><Label>University</Label>
            <SearchableSelect options={(uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name }))} value={universityId}
              onChange={(v) => { setUniversityId(v); setCollegeId(null); setDepartmentId(null); }} placeholder="Choose university" searchPlaceholder="Search…" />
          </div>
          <div><Label>College</Label>
            <SearchableSelect options={(colQ.data ?? []).map((c) => ({ value: c.id, label: c.name }))} value={collegeId}
              onChange={(v) => { setCollegeId(v); setDepartmentId(null); }} placeholder={universityId ? "Choose college" : "Pick university first"} searchPlaceholder="Search…" disabled={!universityId} />
          </div>
          <div><Label>Department</Label>
            <SearchableSelect options={(depQ.data ?? []).map((d) => ({ value: d.id, label: d.name }))} value={departmentId}
              onChange={setDepartmentId} placeholder={!universityId ? "Pick university first" : "Choose department"} searchPlaceholder="Search…" disabled={!universityId} />
          </div>
        </div>
        {departmentId && (
          <>
            <div className="flex gap-2">
              <Input placeholder="Semester number" type="number" value={number} onChange={(e) => setNumber(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!number}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {q.data?.map((s) => (
                <span key={s.id} className="px-3 py-1 rounded-full bg-secondary text-sm inline-flex items-center gap-1.5">
                  Sem {s.number}
                  <button onClick={() => del.mutate(s.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                </span>
              ))}
              {q.data?.length === 0 && <span className="text-xs text-muted-foreground">No semesters yet.</span>}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// ============ Subjects (cascading: uni → college → dept → sem) ============
function SubjectsSection() {
  const qc = useQueryClient();
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [semesterId, setSemesterId] = useState<string | null>(null);
  const [name, setName] = useState(""); const [code, setCode] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; code: string | null } | null>(null);

  const uniQ = useUniversities();
  const colQ = useCollegesForUniversity(universityId);
  const depQ = useQuery({
    queryKey: ["dept-scoped", universityId, collegeId], enabled: !!universityId,
    queryFn: async () => {
      let query = supabase.from("departments").select("id, name").eq("university_id", universityId!).order("name");
      if (collegeId) query = query.eq("college_id", collegeId);
      const { data } = await query;
      return data ?? [];
    },
  });
  const semQ = useQuery({
    queryKey: ["admin-semesters", departmentId], enabled: !!departmentId,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId!).order("number")).data ?? [],
  });
  const q = useQuery({
    queryKey: ["admin-subjects", semesterId], enabled: !!semesterId,
    queryFn: async () => (await supabase.from("subjects").select("id, name, code").eq("semester_id", semesterId!).order("name")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("subjects").insert({ department_id: departmentId!, semester_id: semesterId!, name, code }); if (error) throw error; },
    onSuccess: () => { setName(""); setCode(""); qc.invalidateQueries({ queryKey: ["admin-subjects"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const upd = useMutation({
    mutationFn: async () => { if (!editing) return; const { error } = await supabase.from("subjects").update({ name: editing.name, code: editing.code }).eq("id", editing.id); if (error) throw error; },
    onSuccess: () => { setEditing(null); qc.invalidateQueries({ queryKey: ["admin-subjects"] }); },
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
        <div className="grid md:grid-cols-4 gap-2">
          <div><Label>University</Label>
            <SearchableSelect options={(uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name }))} value={universityId}
              onChange={(v) => { setUniversityId(v); setCollegeId(null); setDepartmentId(null); setSemesterId(null); }} placeholder="Choose university" searchPlaceholder="Search…" />
          </div>
          <div><Label>College</Label>
            <SearchableSelect options={(colQ.data ?? []).map((c) => ({ value: c.id, label: c.name }))} value={collegeId}
              onChange={(v) => { setCollegeId(v); setDepartmentId(null); setSemesterId(null); }} placeholder={universityId ? "Choose college" : "Pick university first"} searchPlaceholder="Search…" disabled={!universityId} />
          </div>
          <div><Label>Department</Label>
            <SearchableSelect options={(depQ.data ?? []).map((d) => ({ value: d.id, label: d.name }))} value={departmentId}
              onChange={(v) => { setDepartmentId(v); setSemesterId(null); }} placeholder={!universityId ? "Pick university first" : "Choose department"} searchPlaceholder="Search…" disabled={!universityId} />
          </div>
          <div><Label>Semester</Label>
            <SearchableSelect options={(semQ.data ?? []).map((s) => ({ value: s.id, label: `Sem ${s.number}` }))} value={semesterId}
              onChange={setSemesterId} placeholder="Choose semester" disabled={!departmentId} />
          </div>
        </div>
        {semesterId && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Input placeholder="Subject name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!name}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map((s) => (
                <li key={s.id} className="p-3 flex items-center justify-between">
                  <div><div className="font-display font-semibold">{s.name}</div><div className="text-xs text-muted-foreground">{s.code}</div></div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ id: s.id, name: s.name, code: s.code })}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </li>
              ))}
              {q.data?.length === 0 && <li className="p-3 text-xs text-muted-foreground">No subjects yet.</li>}
            </ul>
          </>
        )}
      </CardContent>
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent><DialogHeader><DialogTitle>Edit subject</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              <div><Label>Name</Label><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><Label>Code</Label><Input value={editing.code ?? ""} onChange={(e) => setEditing({ ...editing, code: e.target.value })} /></div>
              <Button onClick={() => upd.mutate()} className="w-full">Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}


// ============ Roles (fixed grant) ============
function RolesSection() {
  const qc = useQueryClient();
  const [emailQuery, setEmailQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<{ user_id: string; email: string | null; full_name: string | null } | null>(null);
  const [role, setRole] = useState<string>("dept_moderator");
  const [uni, setUni] = useState<string | null>(null);
  const [dept, setDept] = useState<string | null>(null);

  const uniQ = useUniversities();
  const deptQ = useQuery({
    queryKey: ["dept-scoped", uni], enabled: !!uni,
    queryFn: async () => (await supabase.from("departments").select("id, name").eq("university_id", uni!).order("name")).data ?? [],
  });
  const searchQ = useQuery({
    queryKey: ["profile-search", emailQuery], enabled: emailQuery.length > 1,
    queryFn: async () => {
      const like = `%${emailQuery}%`;
      const { data } = await supabase.from("profiles").select("user_id, email, full_name").or(`email.ilike.${like},full_name.ilike.${like}`).limit(10);
      return data ?? [];
    },
  });
  const listQ = useQuery({
    queryKey: ["all-role-assignments"],
    queryFn: async () => {
      const [{ data: assigns }, { data: profs }] = await Promise.all([
        supabase.from("role_assignments").select("id, user_id, role, university_id, department_id, created_at").order("created_at", { ascending: false }),
        supabase.from("profiles").select("user_id, email, full_name"),
      ]);
      const profMap = new Map((profs ?? []).map((p) => [p.user_id, p]));
      return (assigns ?? []).map((a) => ({ ...a, profile: profMap.get(a.user_id) }));
    },
  });

  const grant = useMutation({
    mutationFn: async () => {
      if (!selectedUser) throw new Error("Pick a user first");
      if (role === "dept_moderator" && (!uni || !dept)) throw new Error("Department moderator needs a university and department");
      if (role === "university_admin" && !uni) throw new Error("University admin needs a university");
      const payload = {
        user_id: selectedUser.user_id,
        role: role as "admin" | "content_contributor" | "dept_moderator" | "student" | "university_admin",
        university_id: uni,
        department_id: role === "dept_moderator" ? dept : null,
      };
      const { error } = await supabase.from("role_assignments").insert(payload);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Role granted");
      setSelectedUser(null); setEmailQuery(""); setUni(null); setDept(null);
      qc.invalidateQueries({ queryKey: ["all-role-assignments"] });
    },
    onError: (e) => toast.error((e as Error).message),
  });
  const revoke = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("role_assignments").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Revoked"); qc.invalidateQueries({ queryKey: ["all-role-assignments"] }); },
  });

  const uniMap = new Map((uniQ.data ?? []).map((u) => [u.id, u.name]));
  const roleOpts = [
    { value: "dept_moderator", label: "Department Moderator" },
    { value: "university_admin", label: "University Admin" },
    { value: "content_contributor", label: "Content Contributor" },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><UserPlus className="h-4 w-4 text-primary" />Grant a role</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Find user by email or name</Label>
            <Input value={emailQuery} onChange={(e) => setEmailQuery(e.target.value)} placeholder="user@example.com or name" />
            {emailQuery.length > 1 && !selectedUser && (
              <div className="mt-1 rounded-md border border-border divide-y divide-border max-h-40 overflow-y-auto">
                {searchQ.isLoading && <div className="p-2 text-xs text-muted-foreground">Searching…</div>}
                {searchQ.data?.length === 0 && <div className="p-2 text-xs text-muted-foreground">No matches.</div>}
                {searchQ.data?.map((u) => (
                  <button key={u.user_id} type="button"
                    onClick={() => { setSelectedUser(u); setEmailQuery(u.email ?? u.full_name ?? ""); }}
                    className="w-full text-left p-2 text-sm hover:bg-accent">
                    <div className="font-medium">{u.full_name ?? u.email}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </button>
                ))}
              </div>
            )}
            {selectedUser && (
              <div className="mt-2 p-2 rounded-md border border-primary/40 bg-primary/5 flex items-center justify-between">
                <div className="text-sm"><span className="font-semibold">{selectedUser.full_name ?? selectedUser.email}</span> selected</div>
                <button type="button" className="text-xs text-muted-foreground hover:text-foreground" onClick={() => { setSelectedUser(null); setEmailQuery(""); }}>Change</button>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-2">
            <div><Label>Role</Label>
              <SearchableSelect options={roleOpts} value={role} onChange={(v) => { setRole(v); if (v !== "dept_moderator") setDept(null); }} />
            </div>
            <div><Label>University</Label>
              <SearchableSelect options={(uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name }))} value={uni}
                onChange={(v) => { setUni(v); setDept(null); }} placeholder="Choose university" />
            </div>
            <div><Label>Department {role === "dept_moderator" ? "" : "(N/A)"}</Label>
              <SearchableSelect options={(deptQ.data ?? []).map((d) => ({ value: d.id, label: d.name }))} value={dept}
                onChange={setDept} placeholder="Choose department" disabled={role !== "dept_moderator" || !uni} />
            </div>
          </div>

          <div className={`rounded-xl border p-4 text-xs ${ROLE_INFO[role]?.color}`}>
            <div className="font-display font-semibold text-sm flex items-center gap-1.5 mb-2">
              <Info className="h-3.5 w-3.5" />{ROLE_INFO[role]?.title} — permissions
            </div>
            <ul className="list-disc pl-4 space-y-1">
              {ROLE_INFO[role]?.perms.map((perm) => <li key={perm}>{perm}</li>)}
            </ul>
          </div>

          <Button onClick={() => grant.mutate()} disabled={!selectedUser || grant.isPending}>
            {grant.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Grant {ROLE_INFO[role]?.title} to {selectedUser ? (selectedUser.full_name ?? selectedUser.email) : "…"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-display text-base">Current role assignments</CardTitle></CardHeader>
        <CardContent>
          {listQ.data?.length === 0 ? (
            <div className="text-sm text-muted-foreground">No assignments yet.</div>
          ) : (
            <ul className="divide-y divide-border">
              {listQ.data?.map((a) => (
                <li key={a.id} className="py-3 flex items-center gap-3">
                  <div className={`text-[10px] px-2 py-0.5 rounded-full uppercase border ${ROLE_INFO[a.role]?.color ?? ROLE_INFO.student.color}`}>
                    {ROLE_INFO[a.role]?.title ?? a.role}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold truncate">{a.profile?.full_name ?? a.profile?.email ?? a.user_id}</div>
                    <div className="text-xs text-muted-foreground">
                      {a.university_id ? uniMap.get(a.university_id) : "All universities"}
                      {a.department_id ? ` · dept-scoped` : ""}
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => revoke.mutate(a.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ============ University Links (with edit) ============
function UniversityLinksSection() {
  const qc = useQueryClient();
  const [uni, setUni] = useState<string | null>(null);
  const [institutionType, setInstitutionType] =useState<"university" | "college">("university");
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", url: "", category: "resources", description: "" });
  const [editing, setEditing] = useState<{ id: string; title: string; url: string; category: string; description: string | null } | null>(null);
  const uniQ = useUniversities();
  const collegeQ = useQuery({
    queryKey: ["admin-colleges", uni],
    enabled: !!uni,
    queryFn: async () =>
      (
        await supabase
          .from("colleges")
          .select("id,name")
          .eq("university_id", uni!)
          .order("name")
      ).data ?? [],
  });
  const q = useQuery({
    queryKey: ["admin-links", institutionType, uni, collegeId],

    enabled:
      institutionType === "university"
        ? !!uni
        : !!collegeId,

    queryFn: async () => {
      let query = supabase
        .from("university_links")
        .select("*");

      if (institutionType === "college") {
        query = query.eq("college_id", collegeId!);
      } else {
        query = query.eq("university_id", uni!);
      }

      const { data, error } = await query.order("category");

      if (error) throw error;

      return data ?? [];
    },
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("university_links")
        .insert({
          university_id:
            institutionType === "university"
              ? uni
              : null,

          college_id:
            institutionType === "college"
              ? collegeId
              : null,

          title: form.title,
          url: form.url,
          category: form.category,
          description: form.description || null,
        });
      if (error) throw error;
    },
    onSuccess: () => { setForm({ title: "", url: "", category: "resources", description: "" }); toast.success("Link added"); qc.invalidateQueries({ queryKey: ["admin-links"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const upd = useMutation({
    mutationFn: async () => { if (!editing) return; const { error } = await supabase.from("university_links").update({ title: editing.title, url: editing.url, category: editing.category, description: editing.description }).eq("id", editing.id); if (error) throw error; },
    onSuccess: () => { setEditing(null); toast.success("Updated"); qc.invalidateQueries({ queryKey: ["admin-links"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("university_links").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-links"] }),
  });

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><LinkIcon className="h-4 w-4 text-primary" />  Institution Links</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-3 gap-2">

          <div>
            <Label>Institution Type</Label>
            <SearchableSelect
              value={institutionType}
              onChange={(v) => {
                setInstitutionType(v as "university" | "college");
                setCollegeId(null);
              }}
              options={[
                {
                  value: "university",
                  label: "University",
                },
                {
                  value: "college",
                  label: "College",
                },
              ]}
            />
          </div>

          <div>
            <Label>University</Label>
            <SearchableSelect
              options={(uniQ.data ?? []).map((u) => ({
                value: u.id,
                label: u.name,
              }))}
              value={uni}
              onChange={(v) => {
                setUni(v);
                setCollegeId(null);
              }}
              placeholder="Choose university"
            />
          </div>

          {institutionType === "college" && (
            <div>
              <Label>College</Label>
              <SearchableSelect
                options={(collegeQ.data ?? []).map((c) => ({
                  value: c.id,
                  label: c.name,
                }))}
                value={collegeId}
                onChange={setCollegeId}
                placeholder="Choose college"
              />
            </div>
          )}

        </div>
        {uni && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              <Input placeholder="URL (https://…)" value={form.url} onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))} />
              <Input placeholder="Category (resources, portals, exams…)" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
              <Input placeholder="Description (optional)" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <Button onClick={() => add.mutate()} disabled={!form.title || !form.url}><Plus className="h-4 w-4 mr-1" />Add link</Button>

            <ul className="divide-y divide-border rounded-lg border border-border">
              {q.data?.map((l) => (
                <li key={l.id} className="p-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-display font-semibold truncate">{l.title}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      <span className="uppercase mr-2">{l.category}</span>
                      <a href={l.url} target="_blank" rel="noreferrer" className="text-primary hover:underline">{l.url}</a>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ id: l.id, title: l.title, url: l.url, category: l.category, description: l.description })}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(l.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent><DialogHeader><DialogTitle>Edit link</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-3">
              <div><Label>Title</Label><Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div><Label>URL</Label><Input value={editing.url} onChange={(e) => setEditing({ ...editing, url: e.target.value })} /></div>
              <div><Label>Category</Label><Input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></div>
              <div><Label>Description</Label><Input value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
              <Button onClick={() => upd.mutate()} className="w-full">Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

// ============ Moderation (admin sees content across all tables) ============
function ModerationSection() {
  const qc = useQueryClient();
  const [tbl, setTbl] = useState<"notes" | "pyqs" | "exam_routines" | "marketplace_items" | "lost_found">("notes");

  const q = useQuery({
    queryKey: ["mod", tbl],
    queryFn: async () => {
      const cols = tbl === "notes" || tbl === "pyqs"
        ? "id, title, uploader_id, created_at"
        : tbl === "exam_routines" ? "id, title, uploader_id, created_at"
        : tbl === "marketplace_items" ? "id, title, seller_id, created_at"
        : "id, title, reporter_id, type, created_at";
      const { data, error } = await supabase.from(tbl).select(cols).order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from(tbl).delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["mod", tbl] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  const tabs: Array<{ key: typeof tbl; label: string }> = [
    { key: "notes", label: "Notes" }, { key: "pyqs", label: "PYQs" }, { key: "exam_routines", label: "Exam Routines" },
    { key: "marketplace_items", label: "Marketplace" }, { key: "lost_found", label: "Lost & Found" },
  ];

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><Sliders className="h-4 w-4 text-primary" />Content moderation</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <Button key={t.key} size="sm" variant={tbl === t.key ? "default" : "outline"} onClick={() => setTbl(t.key)}>{t.label}</Button>
          ))}
        </div>
        {q.isLoading ? <div className="text-sm text-muted-foreground">Loading…</div> : (
          <ul className="divide-y divide-border rounded-lg border border-border max-h-[500px] overflow-y-auto">
            {q.data?.map((r: any) => (
              <li key={r.id} className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display font-semibold truncate">{r.title}</div>
                  <div className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</div>
                </div>
                <Button size="sm" variant="ghost" className="text-destructive" onClick={() => { if (confirm("Delete this item?")) del.mutate(r.id); }}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </li>
            ))}
            {q.data?.length === 0 && <li className="p-4 text-sm text-muted-foreground">Nothing to moderate.</li>}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
