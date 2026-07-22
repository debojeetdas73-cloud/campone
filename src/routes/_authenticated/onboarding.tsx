import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useProfile } from "@/hooks/use-profile";
import { SearchableSelect } from "@/components/searchable-select";

export const Route = createFileRoute("/_authenticated/onboarding")({
  component: Onboarding,
});

const INDEPENDENT = "__independent__";

function Onboarding() {
  const { data: profileData, isLoading } = useProfile();
  const navigate = useNavigate();
  const qc = useQueryClient();

  // universityId is either a real id, INDEPENDENT, or null
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [semesterId, setSemesterId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from existing profile (from signup selection) once
  useEffect(() => {
    if (hydrated || !profileData?.profile) return;
    const p = profileData.profile as { university_id: string | null; college_id?: string | null; department_id: string | null; semester_id: string | null };
    if (p.university_id) setUniversityId(p.university_id);
    else if (p.college_id) setUniversityId(INDEPENDENT);
    if (p.college_id) setCollegeId(p.college_id);
    if (p.department_id) setDepartmentId(p.department_id);
    if (p.semester_id) setSemesterId(p.semester_id);
    setHydrated(true);
  }, [profileData, hydrated]);

  // Note: no auto-redirect if profile already complete — user can re-scope. Dashboard handles the incomplete case.

  const universitiesQ = useQuery({
    queryKey: ["onb-universities"],
    queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [],
  });

  const collegesQ = useQuery({
    queryKey: ["onb-colleges", universityId],
    enabled: !!universityId,
    queryFn: async () => {
      const q = supabase.from("colleges").select("id, name, is_independent, university_id").order("name");
      const { data } = universityId === INDEPENDENT
        ? await q.eq("is_independent", true)
        : await q.eq("university_id", universityId!);
      return data ?? [];
    },
  });

  const departmentsQ = useQuery({
    queryKey: ["onb-departments", universityId, collegeId],
    enabled: !!universityId && (universityId === INDEPENDENT ? !!collegeId : true),
    queryFn: async () => {
      let q = supabase.from("departments").select("id, name, code").order("name");
      if (collegeId) q = q.eq("college_id", collegeId);
      else if (universityId && universityId !== INDEPENDENT) q = q.eq("university_id", universityId);
      const { data, error } = await q;
      if (error) throw error;
      return data ?? [];
    },
  });

  const semestersQ = useQuery({
    queryKey: ["onb-semesters", departmentId],
    enabled: !!departmentId,
    queryFn: async () => {
      const { data, error } = await supabase.from("semesters").select("id, number").eq("department_id", departmentId!).order("number");
      if (error) throw error;
      return data ?? [];
    },
  });

  const canFinish = !!departmentId && !!semesterId && !!universityId && (universityId !== INDEPENDENT || !!collegeId);

  async function finish() {
    if (!canFinish) return;
    setSaving(true);
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) throw new Error("Not signed in");
      const { error } = await supabase.from("profiles").update({
        university_id: universityId === INDEPENDENT ? null : universityId,
        college_id: collegeId,
        department_id: departmentId,
        semester_id: semesterId,
      }).eq("user_id", user.user.id);
      if (error) throw error;
      await qc.invalidateQueries();
      toast.success("Welcome to CampOne");
      navigate({ to: "/dashboard" });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const uniOptions = useMemo(() => [
    ...(universitiesQ.data ?? []).map((u) => ({ value: u.id, label: u.name })),
    { value: INDEPENDENT, label: "Independent college", hint: "Not affiliated with any university" },
  ], [universitiesQ.data]);

  const collegeOptions = useMemo(
    () => (collegesQ.data ?? []).map((c) => ({ value: c.id, label: c.name })),
    [collegesQ.data],
  );
  const deptOptions = useMemo(
    () => (departmentsQ.data ?? []).map((d) => ({ value: d.id, label: d.name, hint: d.code ?? undefined })),
    [departmentsQ.data],
  );

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }

  async function backToAuth() {
    await supabase.auth.signOut();
    qc.clear();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <button onClick={backToAuth} className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </button>
        <div className="mb-8">
          <h1 className="font-display text-2xl font-semibold">Set up your campus</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your data will be scoped to this selection. Ask an admin to change it later.</p>
        </div>

        <Card>
          <CardHeader><CardTitle className="font-display text-lg">Academic scope</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label>University</Label>
              <SearchableSelect
                options={uniOptions}
                value={universityId}
                onChange={(v) => { setUniversityId(v); setCollegeId(null); setDepartmentId(null); setSemesterId(null); }}
                placeholder="Choose university"
                searchPlaceholder="Search universities…"
              />
            </div>

            <div className="space-y-2">
              <Label>College {universityId === INDEPENDENT ? "" : "(optional)"}</Label>
              <SearchableSelect
                options={collegeOptions}
                value={collegeId}
                onChange={(v) => { setCollegeId(v); setDepartmentId(null); setSemesterId(null); }}
                placeholder={universityId ? (collegesQ.isLoading ? "Loading…" : "Choose college") : "Pick university first"}
                searchPlaceholder="Search colleges…"
                disabled={!universityId}
              />
            </div>

            <div className="space-y-2">
              <Label>Department</Label>
              <SearchableSelect
                options={deptOptions}
                value={departmentId}
                onChange={(v) => { setDepartmentId(v); setSemesterId(null); }}
                placeholder={
                  !universityId ? "Pick university first"
                  : (universityId === INDEPENDENT && !collegeId) ? "Pick college first"
                  : departmentsQ.isLoading ? "Loading…" : "Choose department"
                }
                searchPlaceholder="Search departments…"
                disabled={!universityId || (universityId === INDEPENDENT && !collegeId)}
              />
              {departmentId === null && departmentsQ.data?.length === 0 && (
                <p className="text-xs text-muted-foreground">No departments yet in this scope. Ask an admin.</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Semester</Label>
              <SearchableSelect
                options={(semestersQ.data ?? []).map((s) => ({ value: s.id, label: `Semester ${s.number}` }))}
                value={semesterId}
                onChange={setSemesterId}
                placeholder={!departmentId ? "Pick department first" : semestersQ.isLoading ? "Loading…" : "Choose semester"}
                searchPlaceholder="Search semesters…"
                disabled={!departmentId}
              />
            </div>

            <Button className="w-full" disabled={!canFinish || saving} onClick={finish}>
              {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Finish setup
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
