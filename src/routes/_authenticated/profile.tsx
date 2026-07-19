import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Camera, Loader2, Moon, Sun, MapPin } from "lucide-react";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { data } = useProfile();
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    full_name: "", roll_number: "", bio: "", phone: "", semester_id: "",
  });
  const [busy, setBusy] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (data?.profile) {
      setForm({
        full_name: data.profile.full_name ?? "",
        roll_number: data.profile.roll_number ?? "",
        bio: data.profile.bio ?? "",
        phone: data.profile.phone ?? "",
        semester_id: data.profile.semester_id ?? "",
      });
    }
  }, [data?.profile]);

  useEffect(() => {
    const has = typeof document !== "undefined" && document.documentElement.classList.contains("dark");
    setDark(has);
  }, []);

  const semQ = useQuery({
    queryKey: ["profile-semesters", data?.profile?.department_id],
    enabled: !!data?.profile?.department_id,
    queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", data!.profile!.department_id!).order("number")).data ?? [],
  });

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  async function uploadAvatar(file: File) {
    if (!data?.profile) return;
    setBusy(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${data.profile.user_id}/avatar-${Date.now()}.${ext}`;
      const up = await supabase.storage.from("university-assets").upload(path, file, { upsert: true });
      if (up.error) throw up.error;
      const signed = await supabase.storage.from("university-assets").createSignedUrl(path, 60 * 60 * 24 * 365 * 5);
      if (signed.error) throw signed.error;
      const { error } = await supabase.from("profiles").update({ avatar_url: signed.data.signedUrl }).eq("user_id", data.profile.user_id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Avatar updated");
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  async function save() {
    if (!data?.profile) return;
    setBusy(true);
    try {
      const { error } = await supabase.from("profiles").update({
        full_name: form.full_name,
        roll_number: form.roll_number || null,
        bio: form.bio || null,
        phone: form.phone || null,
        semester_id: form.semester_id || null,
      }).eq("user_id", data.profile.user_id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Profile saved");
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  }

  const initials = (form.full_name || data?.profile?.email || "?").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();

  return (
    <AppShell title="Profile">
      <div className="p-6 md:p-10 max-w-5xl mx-auto">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Left avatar card */}
          <div className="rounded-3xl bg-slate-900 text-white p-8 flex flex-col items-center text-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,theme(colors.blue.500),transparent_60%)]" />
            <div className="relative">
              <div className="relative">
                <Avatar className="h-28 w-28 border-4 border-slate-800">
                  {data?.profile?.avatar_url && <AvatarImage src={data.profile.avatar_url} />}
                  <AvatarFallback className="bg-slate-800 text-white text-2xl font-display">{initials}</AvatarFallback>
                </Avatar>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="absolute bottom-1 right-1 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition"
                  aria-label="Change avatar"
                >
                  <Camera className="h-4 w-4" />
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && uploadAvatar(e.target.files[0])}
                />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold">{form.full_name || "Your name"}</h2>
              <div className="text-sm text-slate-400 mt-1">{data?.profile?.email}</div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3 w-3" />{data?.university?.name}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {data?.department?.name}{data?.semester?.number ? ` · Sem ${data.semester.number}` : ""}
              </div>
              {form.bio && <p className="mt-4 text-sm text-slate-300 italic">"{form.bio}"</p>}

              <div className="mt-6 pt-6 border-t border-slate-800 w-full">
                <Button variant="outline" onClick={toggleTheme} className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 w-full">
                  {dark ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
                  {dark ? "Light mode" : "Dark mode"}
                </Button>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="rounded-3xl border border-border bg-card p-8">
            <h1 className="font-display text-2xl font-semibold">Edit profile</h1>
            <p className="text-sm text-muted-foreground mt-1">Only your name, roll number and bio are visible to others.</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label>Full name</Label>
                <Input value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} />
              </div>
              <div>
                <Label>Roll number</Label>
                <Input value={form.roll_number} onChange={(e) => setForm((f) => ({ ...f, roll_number: e.target.value }))} placeholder="e.g. DUIET/2024/1234" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>
              <div>
                <Label>Semester</Label>
                <Select value={form.semester_id || undefined} onValueChange={(v) => setForm((f) => ({ ...f, semester_id: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select semester" /></SelectTrigger>
                  <SelectContent>
                    {semQ.data?.map((s) => <SelectItem key={s.id} value={s.id}>Semester {s.number}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Email</Label>
                <Input value={data?.profile?.email ?? ""} disabled />
              </div>
              <div className="md:col-span-2">
                <Label>Bio</Label>
                <Textarea rows={3} value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} placeholder="Tell us about yourself" />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={save} disabled={busy}>
                {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
