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

/* ---------- Student ID card theme (scoped to .idt so nothing else in the app is touched) ---------- */
const idCardCss = `
.idt{
  --ink:#0f172a; --muted:#64748b; --line:#dbe3f0; --field:#f6f8fc; --blue:#2f6bff; --indigo:#4f46e5;
  color:#fff;
  background:
    radial-gradient(800px 500px at 85% 0,rgba(59,91,219,.35),transparent 60%),
    linear-gradient(165deg,#0b1437,#14286b 60%,#1d3d9c);
}
.idt .idt-back{color:#c3d0f5;font-weight:600}
.idt .idt-back:hover{color:#fff}
.idt .idt-lead{color:#c3d0f5}

/* lanyard + clip (strap fades out upward into the page) */
.idt .idt-hang{position:relative;padding-top:96px}
.idt .idt-strap{
  position:absolute;top:0;left:50%;width:54px;margin-left:-27px;height:92px;
  background:repeating-linear-gradient(135deg,#ffcf3a 0 10px,#f5b800 10px 20px);
  box-shadow:inset 0 0 0 2px rgba(0,0,0,.12);
  -webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);
}
.idt .idt-clip{
  position:absolute;top:76px;left:50%;width:30px;height:34px;margin-left:-15px;border-radius:6px;z-index:2;
  background:linear-gradient(#e5e7eb,#9ca3af);box-shadow:0 3px 6px rgba(0,0,0,.35);
}

/* the ID card (overrides shadcn Card) */
.idt .idt-card{
  position:relative;overflow:hidden;background:#fff!important;color:var(--ink)!important;
  border:0!important;border-radius:22px!important;box-shadow:0 40px 80px rgba(0,0,20,.5)!important;
  transform-origin:50% -70px;animation:idt-swing 1.8s ease-out;
}
@keyframes idt-swing{
  0%{transform:rotate(7deg)} 25%{transform:rotate(-5deg)} 50%{transform:rotate(3deg)} 75%{transform:rotate(-1.5deg)} 100%{transform:rotate(0)}
}
.idt .idt-slot{width:64px;height:10px;border-radius:6px;background:#0f1b4d;margin:12px auto 0;box-shadow:inset 0 2px 3px rgba(0,0,0,.5)}
.idt .idt-head{
  display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:12px 22px;color:#fff;
  font-weight:800;letter-spacing:.14em;font-size:12px;background:linear-gradient(135deg,var(--blue),var(--indigo));
}
.idt .idt-holo{
  height:6px;background:linear-gradient(90deg,#ff8fb1,#ffd93d,#7ce3b4,#6fb4ff,#c39bff,#ff8fb1);
  background-size:200% 100%;animation:idt-holo 5s linear infinite;
}
@keyframes idt-holo{to{background-position:200% 0}}
.idt .idt-bar{
  height:44px;margin:4px 24px 22px;border-radius:3px;opacity:.85;
  background:repeating-linear-gradient(90deg,#0f172a 0 2px,transparent 2px 5px,#0f172a 5px 6px,transparent 6px 10px,#0f172a 10px 13px,transparent 13px 15px);
}
.idt .idt-card .text-muted-foreground{color:var(--muted)!important}

/* labels + dropdown triggers */
.idt .idt-card label{display:block;font-weight:700;font-size:13px;color:var(--ink)}
.idt .idt-card button[role=combobox]{
  height:48px;border-radius:12px!important;border:1.5px solid var(--line)!important;background:var(--field)!important;
  color:var(--ink);font-size:15px;box-shadow:none!important;
}
.idt .idt-card button[role=combobox]:disabled{opacity:.55}
.idt .idt-card button[role=combobox]:focus-visible{
  outline:none!important;border-color:var(--blue)!important;background:#fff!important;box-shadow:0 0 0 4px rgba(47,107,255,.18)!important;
}

/* button */
.idt .idt-btn{
  height:50px;font-weight:800;font-size:16px;border-radius:12px!important;color:#fff!important;
  background:linear-gradient(135deg,var(--blue),var(--indigo))!important;
  box-shadow:0 10px 22px rgba(47,107,255,.35);transition:transform .15s,box-shadow .15s;
}
.idt .idt-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 28px rgba(47,107,255,.45)}
.idt .idt-btn:active:not(:disabled){transform:translateY(0) scale(.99)}
.idt .idt-btn:disabled{opacity:.55;box-shadow:none}

@media (max-width:480px){
  .idt .idt-hang{padding-top:84px}
  .idt .idt-strap{height:80px}
  .idt .idt-clip{top:64px}
}
@media (prefers-reduced-motion:reduce){
  .idt .idt-card,.idt .idt-holo{animation:none}
}
`;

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
    return (
      <div className="idt min-h-screen flex items-center justify-center">
        <style>{idCardCss}</style>
        <Loader2 className="h-6 w-6 animate-spin text-white/70" />
      </div>
    );
  }

  async function backToAuth() {
    await supabase.auth.signOut();
    qc.clear();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="idt min-h-screen">
      <style>{idCardCss}</style>

      <div className="mx-auto max-w-[480px] px-5 pt-8 pb-12">
        <button onClick={backToAuth} className="idt-back inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </button>
        <div className="mt-5">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Set up your campus</h1>
          <p className="idt-lead mt-1 text-sm">Your data will be scoped to this selection. Ask an admin to change it later.</p>
        </div>

        {/* the form, as a student ID hanging from a lanyard */}
        <div className="idt-hang">
          <div className="idt-strap" aria-hidden="true" />
          <div className="idt-clip" aria-hidden="true" />

          <Card className="idt-card">
            <div className="idt-slot" aria-hidden="true" />
            <div className="idt-head"><span>CAMPONE</span><span>STUDENT ID</span></div>
            <div className="idt-holo" aria-hidden="true" />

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

              <Button className="idt-btn w-full" disabled={!canFinish || saving} onClick={finish}>
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Finish setup
              </Button>
            </CardContent>

            <div className="idt-bar" aria-hidden="true" />
          </Card>
        </div>
      </div>
    </div>
  );
}