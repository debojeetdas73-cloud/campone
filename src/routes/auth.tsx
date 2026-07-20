import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SearchableSelect } from "@/components/searchable-select";
import { toast } from "sonner";
import { GraduationCap, Loader2 } from "lucide-react";

const search = z.object({ mode: z.enum(["signin", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — CampOne" }, { name: "description", content: "Sign in or create your CampOne account." }] }),
  validateSearch: search,
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { mode } = Route.useSearch();
  const [tab, setTab] = useState<"signin" | "signup">(mode ?? "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [collegeId, setCollegeId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { supabase.auth.getUser().then(({ data }) => { if (data.user) navigate({ to: "/dashboard", replace: true }); }); }, [navigate]);

  const uniQ = useQuery({
    queryKey: ["auth-universities"],
    queryFn: async () => (await supabase.from("universities").select("id, name").order("name")).data ?? [],
  });
  const collegeQ = useQuery({
    queryKey: ["auth-colleges", universityId],
    queryFn: async () => {
      const q = supabase.from("colleges").select("id, name, is_independent, university_id").order("name");
      const { data } = universityId === "__independent__"
        ? await q.eq("is_independent", true)
        : universityId ? await q.eq("university_id", universityId) : await q.limit(0);
      return data ?? [];
    },
    enabled: !!universityId,
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (tab === "signup") {
        if (!universityId) throw new Error("Pick your university or Independent college");
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/onboarding`,
            data: {
              full_name: fullName,
              pending_university_id: universityId === "__independent__" ? null : universityId,
              pending_college_id: collegeId,
            },
          },
        });
        if (error) throw error;
        // apply IDs to profile after session exists
        const { data: sess } = await supabase.auth.getSession();
        if (sess.session) {
          await supabase.from("profiles").update({
            university_id: universityId === "__independent__" ? null : universityId,
            college_id: collegeId,
          }).eq("user_id", sess.session.user.id);
          navigate({ to: "/onboarding" });
        } else {
          toast.success("Account created. Check your email if confirmation is required.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back.");
        navigate({ to: "/dashboard" });
      }
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  }

  const uniOptions = [
    ...(uniQ.data ?? []).map((u) => ({ value: u.id, label: u.name })),
    { value: "__independent__", label: "Independent college", hint: "Not affiliated with any university" },
  ];

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex flex-col justify-between bg-secondary/50 p-10">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><GraduationCap className="h-4 w-4" /></span>CampOne
        </Link>
        <div>
          <h2 className="font-display text-3xl font-semibold max-w-md">One quiet place for your entire semester.</h2>
          <p className="mt-4 text-muted-foreground max-w-md">Notes, PYQs, routines & CGPA — scoped to your campus.</p>
        </div>
        <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} CampOne</div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h1 className="font-display text-2xl font-semibold">Welcome to CampOne</h1>
          <p className="mt-1 text-sm text-muted-foreground">Use your college email for the best experience.</p>

          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="mt-6">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Create account</TabsTrigger>
            </TabsList>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <TabsContent value="signup" className="space-y-4 mt-0">
                <div><Label htmlFor="name">Full name</Label><Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></div>
                <div>
                  <Label>University</Label>
                  <SearchableSelect options={uniOptions} value={universityId} onChange={(v) => { setUniversityId(v); setCollegeId(null); }} placeholder="Choose university" searchPlaceholder="Search universities…" />
                </div>
                <div>
                  <Label>College {universityId === "__independent__" ? "" : "(optional)"}</Label>
                  <SearchableSelect
                    options={(collegeQ.data ?? []).map((c) => ({ value: c.id, label: c.name }))}
                    value={collegeId} onChange={setCollegeId}
                    placeholder={universityId ? "Choose college" : "Pick university first"}
                    disabled={!universityId}
                  />
                </div>
              </TabsContent>
              <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
              <div><Label htmlFor="password">Password</Label><Input id="password" type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
              <Button type="submit" disabled={busy} className="w-full">
                {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{tab === "signup" ? "Create account" : "Sign in"}
              </Button>
            </form>
          </Tabs>

          <div className="mt-6 text-center text-sm text-muted-foreground"><Link to="/" className="hover:text-foreground">← Back to home</Link></div>
        </div>
      </div>
    </div>
  );
}
