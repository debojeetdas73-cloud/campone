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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Plus, Shield, Trash2, UserPlus, Link as LinkIcon, Info } from "lucide-react";
import { toast } from "sonner";

const ROLE_INFO: Record<string, { title: string; perms: string[]; color: string }> = {
  admin: {
    title: "Site Admin",
    color: "bg-rose-500/10 text-rose-600 border-rose-500/40",
    perms: ["Manage every university, department & subject", "Edit/delete any content", "Assign any role"],
  },
  university_admin: {
    title: "University Admin",
    color: "bg-blue-500/10 text-blue-600 border-blue-500/40",
    perms: ["Manage all content in the university", "Add/edit university links", "Moderate every department"],
  },
  dept_moderator: {
    title: "Department Moderator",
    color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/40",
    perms: ["Edit & delete notes/PYQs/routines in their department", "Feature content"],
  },
  content_contributor: {
    title: "Content Contributor",
    color: "bg-amber-500/10 text-amber-600 border-amber-500/40",
    perms: ["Trusted uploader — appears in leaderboards", "No moderation power"],
  },
  student: {
    title: "Student",
    color: "bg-slate-500/10 text-slate-600 border-slate-500/40",
    perms: ["Default — view content & manage own uploads"],
  },
};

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
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h1 className="font-display text-2xl font-semibold">Admin panel</h1>
        </div>

        <Tabs defaultValue="metadata">
          <TabsList>
            <TabsTrigger value="metadata">Metadata</TabsTrigger>
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="links">Uni Links</TabsTrigger>
          </TabsList>
          <TabsContent value="metadata" className="space-y-4 mt-4">
            <UniversitiesSection />
            <DepartmentsSection />
            <SemestersSection />
            <SubjectsSection />
          </TabsContent>
          <TabsContent value="roles" className="mt-4">
            <RolesSection />
          </TabsContent>
          <TabsContent value="links" className="mt-4">
            <UniversityLinksSection />
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function UniversitiesSection() {
  const qc = useQueryClient();
  const [name, setName] = useState(""); const [slug, setSlug] = useState("");
  const q = useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("*").order("name")).data ?? [] });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("universities").insert({ name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") }); if (error) throw error; },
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
          {q.data?.map((u) => (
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
  const [name, setName] = useState(""); const [code, setCode] = useState("");
  const uniQ = useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [] });
  const q = useQuery({
    queryKey: ["admin-departments", universityId], enabled: !!universityId,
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
          <SelectContent>{uniQ.data?.map((u) => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
        </Select>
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
  const depQ = useQuery({ queryKey: ["all-departments"], queryFn: async () => (await supabase.from("departments").select("id, name").order("name")).data ?? [] });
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
          <SelectContent>{depQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
        </Select>
        {departmentId && (
          <>
            <div className="flex gap-2">
              <Input placeholder="Number" type="number" value={number} onChange={(e) => setNumber(e.target.value)} />
              <Button onClick={() => add.mutate()} disabled={!number}><Plus className="h-4 w-4 mr-1" />Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {q.data?.map((s) => <span key={s.id} className="px-3 py-1 rounded-full bg-secondary text-sm">Sem {s.number}</span>)}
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
  const [name, setName] = useState(""); const [code, setCode] = useState("");
  const depQ = useQuery({ queryKey: ["all-departments"], queryFn: async () => (await supabase.from("departments").select("id, name").order("name")).data ?? [] });
  const semQ = useQuery({
    queryKey: ["admin-semesters", departmentId], enabled: !!departmentId,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId!).order("number")).data ?? [],
  });
  const q = useQuery({
    queryKey: ["admin-subjects", semesterId], enabled: !!semesterId,
    queryFn: async () => (await supabase.from("subjects").select("*").eq("semester_id", semesterId!).order("name")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => { const { error } = await supabase.from("subjects").insert({ department_id: departmentId!, semester_id: semesterId!, name, code }); if (error) throw error; },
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
            <SelectContent>{depQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={semesterId ?? undefined} onValueChange={setSemesterId} disabled={!departmentId}>
            <SelectTrigger><SelectValue placeholder="Semester" /></SelectTrigger>
            <SelectContent>{semQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>Sem {s.number}</SelectItem>)}</SelectContent>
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
              {q.data?.map((s) => (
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

function RolesSection() {
  const qc = useQueryClient();
  const [emailQuery, setEmailQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<{ user_id: string; email: string | null; full_name: string | null } | null>(null);
  const [role, setRole] = useState<string>("dept_moderator");
  const [uni, setUni] = useState<string | undefined>(undefined);
  const [dept, setDept] = useState<string | undefined>(undefined);

  const uniQ = useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [] });
  const deptQ = useQuery({
    queryKey: ["admin-departments", uni], enabled: !!uni,
    queryFn: async () => (await supabase.from("departments").select("id, name").eq("university_id", uni!).order("name")).data ?? [],
  });
  const searchQ = useQuery({
    queryKey: ["profile-search", emailQuery], enabled: emailQuery.length > 1,
    queryFn: async () => (await supabase.from("profiles").select("user_id, email, full_name").ilike("email", `%${emailQuery}%`).limit(10)).data ?? [],
  });
  const listQ = useQuery({
    queryKey: ["all-role-assignments"],
    queryFn: async () => {
      const [{ data: assigns }, { data: profs }] = await Promise.all([
        supabase.from("role_assignments").select("id, user_id, role, university_id, department_id, created_at"),
        supabase.from("profiles").select("user_id, email, full_name"),
      ]);
      const profMap = new Map((profs ?? []).map((p) => [p.user_id, p]));
      return (assigns ?? []).map((a) => ({ ...a, profile: profMap.get(a.user_id) }));
    },
  });

  const grant = useMutation({
    mutationFn: async () => {
      if (!selectedUser) throw new Error("Pick a user");
      const { error } = await supabase.from("role_assignments").insert({
        user_id: selectedUser.user_id, role: role as "admin" | "content_contributor" | "dept_moderator" | "student" | "university_admin",
        university_id: uni ?? null, department_id: dept ?? null,
      });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Role granted"); setSelectedUser(null); qc.invalidateQueries({ queryKey: ["all-role-assignments"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const revoke = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("role_assignments").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["all-role-assignments"] }),
  });

  const uniMap = new Map(uniQ.data?.map((u) => [u.id, u.name]) ?? []);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><UserPlus className="h-4 w-4 text-primary" />Grant a role</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Find user by email</Label>
            <Input value={emailQuery} onChange={(e) => setEmailQuery(e.target.value)} placeholder="user@example.com" />
            {emailQuery.length > 1 && (
              <div className="mt-1 rounded-md border border-border divide-y divide-border max-h-40 overflow-y-auto">
                {searchQ.data?.length === 0 && <div className="p-2 text-xs text-muted-foreground">No matches</div>}
                {searchQ.data?.map((u) => (
                  <button key={u.user_id} type="button"
                    onClick={() => { setSelectedUser(u); setEmailQuery(u.email ?? ""); }}
                    className={`w-full text-left p-2 text-sm hover:bg-accent ${selectedUser?.user_id === u.user_id ? "bg-accent" : ""}`}>
                    <div className="font-medium">{u.full_name ?? u.email}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="dept_moderator">Department Moderator</SelectItem>
                  <SelectItem value="university_admin">University Admin</SelectItem>
                  <SelectItem value="content_contributor">Content Contributor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>University</Label>
              <Select value={uni} onValueChange={(v) => { setUni(v); setDept(undefined); }}>
                <SelectTrigger><SelectValue placeholder="Scope" /></SelectTrigger>
                <SelectContent>{uniQ.data?.map((u) => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Department</Label>
              <Select value={dept} onValueChange={setDept} disabled={role !== "dept_moderator" || !uni}>
                <SelectTrigger><SelectValue placeholder={role === "dept_moderator" ? "Required" : "N/A"} /></SelectTrigger>
                <SelectContent>{deptQ.data?.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
              </Select>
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
            Grant to {selectedUser ? (selectedUser.full_name ?? selectedUser.email) : "…"}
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

function UniversityLinksSection() {
  const qc = useQueryClient();
  const [uni, setUni] = useState<string | undefined>(undefined);
  const [form, setForm] = useState({ title: "", url: "", category: "resources", description: "" });
  const uniQ = useQuery({ queryKey: ["admin-universities"], queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [] });
  const q = useQuery({
    queryKey: ["admin-links", uni], enabled: !!uni,
    queryFn: async () => (await supabase.from("university_links").select("*").eq("university_id", uni!).order("category")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("university_links").insert({
        university_id: uni!, title: form.title, url: form.url, category: form.category, description: form.description || null,
      });
      if (error) throw error;
    },
    onSuccess: () => { setForm({ title: "", url: "", category: "resources", description: "" }); toast.success("Link added"); qc.invalidateQueries({ queryKey: ["admin-links"] }); },
    onError: (e) => toast.error((e as Error).message),
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("university_links").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-links"] }),
  });

  return (
    <Card>
      <CardHeader><CardTitle className="font-display text-base flex items-center gap-2"><LinkIcon className="h-4 w-4 text-primary" />University links</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <Select value={uni} onValueChange={setUni}>
          <SelectTrigger><SelectValue placeholder="Choose university" /></SelectTrigger>
          <SelectContent>{uniQ.data?.map((u) => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
        </Select>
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
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(l.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}
