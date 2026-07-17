import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Check } from "lucide-react";
import { toast } from "sonner";
import { useProfile } from "@/hooks/use-profile";

export const Route = createFileRoute("/_authenticated/onboarding")({
  component: Onboarding,
});

function Onboarding() {
  const { data: profileData, isLoading } = useProfile();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [departmentId, setDepartmentId] = useState<string | null>(null);
  const [semesterId, setSemesterId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profileData?.profile?.university_id && profileData?.profile?.department_id && profileData?.profile?.semester_id) {
      navigate({ to: "/dashboard", replace: true });
    }
  }, [profileData, navigate]);

  const step = universityId ? (departmentId ? 3 : 2) : 1;

  const universitiesQ = useQuery({
    queryKey: ["universities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("universities").select("id, name, description").order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const departmentsQ = useQuery({
    queryKey: ["departments", universityId],
    enabled: !!universityId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("departments")
        .select("id, name, code")
        .eq("university_id", universityId!)
        .order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const semestersQ = useQuery({
    queryKey: ["semesters", departmentId],
    enabled: !!departmentId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("semesters")
        .select("id, number")
        .eq("department_id", departmentId!)
        .order("number");
      if (error) throw error;
      return data ?? [];
    },
  });

  async function finish() {
    if (!universityId || !departmentId || !semesterId) return;
    setSaving(true);
    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) throw new Error("Not signed in");
      const { error } = await supabase
        .from("profiles")
        .update({
          university_id: universityId,
          department_id: departmentId,
          semester_id: semesterId,
        })
        .eq("user_id", user.user.id);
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

  const progress = useMemo(() => Math.round(((step - 1) / 3) * 100) + (semesterId ? 25 : 0), [step, semesterId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-8">
          <div className="text-xs text-muted-foreground">Step {step} of 3</div>
          <div className="mt-2 h-1 w-full rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Pick your university</CardTitle>
              <p className="text-sm text-muted-foreground">
                All your data will be scoped to this campus. You can't switch later without an admin.
              </p>
            </CardHeader>
            <CardContent className="grid gap-3">
              {universitiesQ.data?.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setUniversityId(u.id)}
                  className="text-left rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition"
                >
                  <div className="font-display font-semibold">{u.name}</div>
                  {u.description && <div className="mt-1 text-sm text-muted-foreground">{u.description}</div>}
                </button>
              ))}
              {universitiesQ.data?.length === 0 && (
                <p className="text-sm text-muted-foreground">No universities configured yet. Ask an admin.</p>
              )}
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Choose your department</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {departmentsQ.data?.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDepartmentId(d.id)}
                  className="text-left rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition"
                >
                  <div className="font-display font-semibold">{d.name}</div>
                  {d.code && <div className="mt-1 text-xs text-muted-foreground">{d.code}</div>}
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Which semester are you in?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-3">
                {semestersQ.data?.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSemesterId(s.id)}
                    className={`rounded-xl border p-4 font-display font-semibold text-lg transition ${
                      semesterId === s.id
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    {s.number}
                    {semesterId === s.id && <Check className="h-4 w-4 inline ml-1" />}
                  </button>
                ))}
              </div>
              <Button className="mt-6 w-full" disabled={!semesterId || saving} onClick={finish}>
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Finish setup
              </Button>
            </CardContent>
          </Card>
        )}

        {step > 1 && (
          <div className="mt-4 flex justify-between text-sm">
            <button
              className="text-muted-foreground hover:text-foreground"
              onClick={() => {
                if (step === 3) { setSemesterId(null); setDepartmentId(null); }
                else if (step === 2) setUniversityId(null);
              }}
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
