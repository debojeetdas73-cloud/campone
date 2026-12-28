import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Check, Circle, Eye, EyeOff, GraduationCap, Loader2 } from "lucide-react";

const search = z.object({ mode: z.enum(["signin", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — CampOne" }, { name: "description", content: "Sign in or create your CampOne account." }] }),
  validateSearch: search,
  component: AuthPage,
});

/* ---------- Student ID card theme (scoped to .idt so nothing else in the app is touched) ---------- */
const idCardCss = `
.idt{
  --ink:#0f172a; --muted:#64748b; --line:#dbe3f0; --field:#f6f8fc; --blue:#2f6bff; --indigo:#4f46e5; --ok:#15803d;
  color:#fff;
  background:
    radial-gradient(800px 500px at 85% 0,rgba(59,91,219,.35),transparent 60%),
    linear-gradient(165deg,#0b1437,#14286b 60%,#1d3d9c);
}

/* left side */
.idt .idt-logo-box{background:#fff;color:var(--blue);box-shadow:0 8px 20px rgba(0,0,0,.25)}
.idt .idt-lead{color:#c3d0f5}
.idt .idt-hl{color:#8fb0ff}

/* lanyard + clip */
.idt .idt-strap{
  position:absolute;top:0;left:50%;width:54px;margin-left:-27px;height:90px;
  background:repeating-linear-gradient(135deg,#ffcf3a 0 10px,#f5b800 10px 20px);
  box-shadow:inset 0 0 0 2px rgba(0,0,0,.12);
}
.idt .idt-clip{
  position:absolute;top:84px;left:50%;width:30px;height:34px;margin-left:-15px;border-radius:6px;z-index:2;
  background:linear-gradient(#e5e7eb,#9ca3af);box-shadow:0 3px 6px rgba(0,0,0,.35);
}

/* the ID card */
.idt .idt-card{
  position:relative;margin-top:108px;width:100%;max-width:448px;background:#fff;color:var(--ink);
  border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,20,.5);
  transform-origin:50% -60px;animation:idt-swing 1.8s ease-out;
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
.idt .idt-body{padding:22px 22px 12px}
.idt .idt-bar{
  height:44px;margin:6px 22px 20px;border-radius:3px;opacity:.85;
  background:repeating-linear-gradient(90deg,#0f172a 0 2px,transparent 2px 5px,#0f172a 5px 6px,transparent 6px 10px,#0f172a 10px 13px,transparent 13px 15px);
}
.idt .idt-muted{color:var(--muted)}

/* tabs */
.idt .idt-card [role=tablist]{background:#eaf0fb!important;border-radius:12px;padding:4px;height:auto}
.idt .idt-card [role=tab]{font-weight:700;color:var(--muted)!important;border-radius:9px;padding-top:9px;padding-bottom:9px;box-shadow:none!important}
.idt .idt-card [role=tab][data-state=active]{background:#fff!important;color:var(--ink)!important;box-shadow:0 4px 12px rgba(15,23,42,.12)!important}

/* labels + inputs */
.idt .idt-card label{display:block;font-weight:700;font-size:13px;color:var(--ink);margin-bottom:6px}
.idt .idt-card input{
  height:48px;border-radius:12px!important;border:1.5px solid var(--line)!important;background:var(--field)!important;
  color:var(--ink);font-size:16px;box-shadow:none!important;
}
.idt .idt-card input::placeholder{color:#a3afc0}
.idt .idt-card input:focus-visible{
  outline:none!important;border-color:var(--blue)!important;background:#fff!important;
  box-shadow:0 0 0 4px rgba(47,107,255,.18)!important;
}

/* password requirements */
.idt .idt-req{color:var(--muted)}
.idt .idt-req.met{color:var(--ok);font-weight:700}

/* button */
.idt .idt-btn{
  height:50px;font-weight:800;font-size:16px;border-radius:12px!important;color:#fff!important;
  background:linear-gradient(135deg,var(--blue),var(--indigo))!important;
  box-shadow:0 10px 22px rgba(47,107,255,.35);transition:transform .15s,box-shadow .15s;
}
.idt .idt-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 28px rgba(47,107,255,.45)}
.idt .idt-btn:active:not(:disabled){transform:translateY(0) scale(.99)}
.idt .idt-btn:disabled{opacity:.7}

.idt .idt-back{color:#c3d0f5;font-weight:600}
.idt .idt-back:hover{color:#fff}

@media (max-width:767px){
  .idt .idt-strap{height:70px}
  .idt .idt-clip{top:64px}
  .idt .idt-card{margin-top:88px}
  .idt .idt-body{padding:20px 16px 8px}
}
@media (prefers-reduced-motion:reduce){
  .idt .idt-card,.idt .idt-holo{animation:none}
}
`;

function AuthPage() {
  const navigate = useNavigate();
  const { mode } = Route.useSearch();
  const [tab, setTab] = useState<"signin" | "signup">(mode ?? "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);

  const passwordRequirements = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "One uppercase letter", met: /[A-Z]/.test(password) },
    { label: "One lowercase letter", met: /[a-z]/.test(password) },
    { label: "One number", met: /[0-9]/.test(password) },
    { label: "One special character", met: /[^A-Za-z0-9]/.test(password) },
  ];
  const isPasswordStrong = passwordRequirements.every((requirement) => requirement.met);

  useEffect(() => { supabase.auth.getUser().then(({ data }) => { if (data.user) navigate({ to: "/dashboard", replace: true }); }); }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (tab === "signup" && !isPasswordStrong) {
      toast.error("Please meet all password requirements.");
      return;
    }
    if (tab === "signup" && password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      if (tab === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/onboarding`,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        const { data: sess } = await supabase.auth.getSession();
        if (sess.session) {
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

  return (
    <div className="idt min-h-screen grid md:grid-cols-2">
      <style>{idCardCss}</style>

      {/* left — hidden on mobile, same as before */}
      <div className="hidden md:flex flex-col justify-between p-10 lg:px-14">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="idt-logo-box inline-flex h-8 w-8 items-center justify-center rounded-lg"><GraduationCap className="h-4 w-4" /></span>CampOne
        </Link>
        <div>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight max-w-md">
            One quiet place for your <span className="idt-hl">entire semester.</span>
          </h2>
          <p className="idt-lead mt-4 max-w-md text-lg">Notes, PYQs, routines & CGPA — scoped to your campus.</p>
        </div>
        <div className="text-sm text-white/70">© {new Date().getFullYear()} CampOne</div>
      </div>

      {/* right — the form, as a student ID hanging from a lanyard */}
      <div className="relative flex flex-col items-center px-4 pb-10 md:px-6">
        <div className="idt-strap" aria-hidden="true" />
        <div className="idt-clip" aria-hidden="true" />

        <div className="idt-card">
          <div className="idt-slot" aria-hidden="true" />
          <div className="idt-head"><span>CAMPONE</span><span>STUDENT ID</span></div>
          <div className="idt-holo" aria-hidden="true" />

          <div className="idt-body">
            <h1 className="font-display text-2xl font-semibold">Welcome to CampOne</h1>
            <p className="idt-muted mt-1 text-sm">Use your college email for the best experience.</p>

            <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="mt-6">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="signin">Sign in</TabsTrigger>
                <TabsTrigger value="signup">Create account</TabsTrigger>
              </TabsList>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <TabsContent value="signup" className="space-y-4 mt-0">
                  <div><Label htmlFor="name">Full name</Label><Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></div>
                </TabsContent>
                <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={tab === "signup" ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      aria-describedby={tab === "signup" ? "password-requirements" : undefined}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      title={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-500 hover:text-slate-900"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {tab === "signup" && (
                    <ul id="password-requirements" className="mt-2 grid grid-cols-1 gap-1 text-xs sm:grid-cols-2">
                      {passwordRequirements.map(({ label, met }) => (
                        <li key={label} className={`idt-req ${met ? "met" : ""}`}>
                          {met ? <Check className="mr-1 inline h-3 w-3" aria-hidden="true" /> : <Circle className="mr-1 inline h-3 w-3" aria-hidden="true" />}
                          {label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {tab === "signup" && (
                  <div>
                    <Label htmlFor="confirm-password">Confirm password</Label>
                    <Input
                      id="confirm-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      aria-invalid={confirmPassword.length > 0 && password !== confirmPassword}
                    />
                    {confirmPassword.length > 0 && password !== confirmPassword && (
                      <p className="mt-1 text-xs font-semibold text-destructive" role="alert">Passwords do not match.</p>
                    )}
                  </div>
                )}
                <Button type="submit" disabled={busy} className="idt-btn w-full">
                  {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{tab === "signup" ? "Create account" : "Sign in"}
                </Button>
                {tab === "signup" && (
                  <p className="idt-muted text-xs text-center">You'll pick your university, college, department & semester right after this.</p>
                )}
              </form>
            </Tabs>
          </div>

          <div className="idt-bar" aria-hidden="true" />
        </div>

        <div className="mt-6 text-center text-sm"><Link to="/" className="idt-back">← Back to home</Link></div>
      </div>
    </div>
  );
}