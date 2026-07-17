import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Moon, Sun } from "lucide-react";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { data } = useProfile();
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );

  useEffect(() => { setName(data?.profile?.full_name ?? ""); }, [data?.profile?.full_name]);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") { document.documentElement.classList.add("dark"); setDark(true); }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  async function save() {
    if (!data?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("profiles").update({ full_name: name }).eq("user_id", data.profile.user_id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Saved");
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <AppShell title="Profile">
      <div className="p-6 md:p-8 max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader><CardTitle className="font-display">Your profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="n">Full name</Label>
              <Input id="n" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={data?.profile?.email ?? ""} disabled />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>University</Label>
                <Input value={data?.university?.name ?? "—"} disabled />
              </div>
              <div>
                <Label>Department</Label>
                <Input value={data?.department?.name ?? "—"} disabled />
              </div>
              <div>
                <Label>Semester</Label>
                <Input value={data?.semester?.number ? String(data.semester.number) : "—"} disabled />
              </div>
            </div>
            <Button onClick={save} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="font-display">Appearance</CardTitle></CardHeader>
          <CardContent>
            <Button variant="outline" onClick={toggleTheme}>
              {dark ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
              {dark ? "Switch to light" : "Switch to dark"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
