import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { W as LoaderCircle, gt as EyeOff, ht as Eye, it as GraduationCap, kt as Circle, zt as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CA_Ke5Cp.mjs";
import { t as Route } from "./auth-Cs1CCoEA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-CqLoaJsm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var idCardCss = `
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
	const [tab, setTab] = (0, import_react.useState)(mode ?? "signin");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const passwordRequirements = [
		{
			label: "At least 8 characters",
			met: password.length >= 8
		},
		{
			label: "One uppercase letter",
			met: /[A-Z]/.test(password)
		},
		{
			label: "One lowercase letter",
			met: /[a-z]/.test(password)
		},
		{
			label: "One number",
			met: /[0-9]/.test(password)
		},
		{
			label: "One special character",
			met: /[^A-Za-z0-9]/.test(password)
		}
	];
	const isPasswordStrong = passwordRequirements.every((requirement) => requirement.met);
	(0, import_react.useEffect)(() => {
		supabase.auth.getUser().then(({ data }) => {
			if (data.user) navigate({
				to: "/dashboard",
				replace: true
			});
		});
	}, [navigate]);
	async function submit(e) {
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
					email,
					password,
					options: {
						emailRedirectTo: `${window.location.origin}/onboarding`,
						data: { full_name: fullName }
					}
				});
				if (error) throw error;
				const { data: sess } = await supabase.auth.getSession();
				if (sess.session) navigate({ to: "/onboarding" });
				else toast.success("Account created. Check your email if confirmation is required.");
			} else {
				const { error } = await supabase.auth.signInWithPassword({
					email,
					password
				});
				if (error) throw error;
				toast.success("Welcome back.");
				navigate({ to: "/dashboard" });
			}
		} catch (err) {
			toast.error(err.message);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "idt min-h-screen grid md:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: idCardCss }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden md:flex flex-col justify-between p-10 lg:px-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2 font-display text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "idt-logo-box inline-flex h-8 w-8 items-center justify-center rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" })
						}), "CampOne"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight max-w-md",
						children: ["One quiet place for your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "idt-hl",
							children: "entire semester."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "idt-lead mt-4 max-w-md text-lg",
						children: "Notes, PYQs, routines & CGPA — scoped to your campus."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm text-white/70",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" CampOne"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-col items-center px-4 pb-10 md:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "idt-strap",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "idt-clip",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "idt-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "idt-slot",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "idt-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CAMPONE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "STUDENT ID" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "idt-holo",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "idt-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-2xl font-semibold",
										children: "Welcome to CampOne"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "idt-muted mt-1 text-sm",
										children: "Use your college email for the best experience."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
										value: tab,
										onValueChange: (v) => setTab(v),
										className: "mt-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
											className: "grid grid-cols-2 w-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
												value: "signin",
												children: "Sign in"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
												value: "signup",
												children: "Create account"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: submit,
											className: "mt-6 space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
													value: "signup",
													className: "space-y-4 mt-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "name",
														children: "Full name"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "name",
														value: fullName,
														onChange: (e) => setFullName(e.target.value),
														required: true
													})] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "email",
													children: "Email"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "email",
													type: "email",
													value: email,
													onChange: (e) => setEmail(e.target.value),
													required: true
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "password",
														children: "Password"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "password",
															type: showPassword ? "text" : "password",
															autoComplete: tab === "signup" ? "new-password" : "current-password",
															value: password,
															onChange: (e) => setPassword(e.target.value),
															required: true,
															"aria-describedby": tab === "signup" ? "password-requirements" : void 0,
															className: "pr-10"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setShowPassword((visible) => !visible),
															"aria-label": showPassword ? "Hide password" : "Show password",
															title: showPassword ? "Hide password" : "Show password",
															className: "absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-500 hover:text-slate-900",
															children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
														})]
													}),
													tab === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														id: "password-requirements",
														className: "mt-2 grid grid-cols-1 gap-1 text-xs sm:grid-cols-2",
														children: passwordRequirements.map(({ label, met }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: `idt-req ${met ? "met" : ""}`,
															children: [met ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																className: "mr-1 inline h-3 w-3",
																"aria-hidden": "true"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
																className: "mr-1 inline h-3 w-3",
																"aria-hidden": "true"
															}), label]
														}, label))
													})
												] }),
												tab === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "confirm-password",
														children: "Confirm password"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "confirm-password",
														type: showPassword ? "text" : "password",
														autoComplete: "new-password",
														value: confirmPassword,
														onChange: (e) => setConfirmPassword(e.target.value),
														required: true,
														"aria-invalid": confirmPassword.length > 0 && password !== confirmPassword
													}),
													confirmPassword.length > 0 && password !== confirmPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-xs font-semibold text-destructive",
														role: "alert",
														children: "Passwords do not match."
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "submit",
													disabled: busy,
													className: "idt-btn w-full",
													children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), tab === "signup" ? "Create account" : "Sign in"]
												}),
												tab === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "idt-muted text-xs text-center",
													children: "You'll pick your university, college, department & semester right after this."
												})
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "idt-bar",
								"aria-hidden": "true"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 text-center text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "idt-back",
							children: "← Back to home"
						})
					})
				]
			})
		]
	});
}
//#endregion
export { AuthPage as component };
