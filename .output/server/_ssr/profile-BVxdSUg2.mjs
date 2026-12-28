import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { B as MapPin, Bt as Camera, Dt as ClipboardList, I as Moon, W as LoaderCircle, _ as Store, g as Sun, rn as ArrowRight } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as AvatarImage, n as Avatar, r as AvatarFallback, t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { n as businessDb } from "./business-hub-CE8kpRcN.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-BVxdSUg2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { data } = useProfile();
	const qc = useQueryClient();
	const fileRef = (0, import_react.useRef)(null);
	const [form, setForm] = (0, import_react.useState)({
		full_name: "",
		roll_number: "",
		bio: "",
		phone: "",
		semester_id: ""
	});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [dark, setDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (data?.profile) setForm({
			full_name: data.profile.full_name ?? "",
			roll_number: data.profile.roll_number ?? "",
			bio: data.profile.bio ?? "",
			phone: data.profile.phone ?? "",
			semester_id: data.profile.semester_id ?? ""
		});
	}, [data?.profile]);
	(0, import_react.useEffect)(() => {
		const has = typeof document !== "undefined" && document.documentElement.classList.contains("dark");
		setDark(has);
	}, []);
	const semQ = useQuery({
		queryKey: ["profile-semesters", data?.profile?.department_id],
		enabled: !!data?.profile?.department_id,
		queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", data.profile.department_id).order("number")).data ?? []
	});
	const clubApplicationsQuery = useQuery({
		queryKey: ["profile-club-applications", data?.profile?.user_id],
		enabled: !!data?.profile?.user_id,
		queryFn: async () => {
			const userId = data?.profile?.user_id;
			if (!userId) return {
				applications: [],
				count: 0
			};
			const { count, data: applications, error } = await supabase.from("club_verification_submissions").select("id, status, updated_at", { count: "exact" }).eq("applicant_id", userId).order("updated_at", { ascending: false }).limit(5);
			if (error) throw error;
			return {
				applications: applications ?? [],
				count: count ?? applications?.length ?? 0
			};
		}
	});
	const myBusinessQuery = useQuery({
		queryKey: ["profile-business", data?.profile?.user_id],
		enabled: !!data?.profile?.user_id,
		queryFn: async () => {
			const userId = data?.profile?.user_id;
			if (!userId) return null;
			const { data: business, error } = await businessDb.from("businesses").select("id,name,status").eq("owner_id", userId).maybeSingle();
			if (error) throw error;
			return business;
		}
	});
	function toggleTheme() {
		const next = !dark;
		setDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	}
	async function uploadAvatar(file) {
		if (!data?.profile) return;
		setBusy(true);
		try {
			const ext = file.name.split(".").pop();
			const path = `${data.profile.user_id}/avatar-${Date.now()}.${ext}`;
			const up = await supabase.storage.from("university-assets").upload(path, file, { upsert: true });
			if (up.error) throw up.error;
			const signed = await supabase.storage.from("university-assets").createSignedUrl(path, 3600 * 24 * 365 * 5);
			if (signed.error) throw signed.error;
			const { error } = await supabase.from("profiles").update({ avatar_url: signed.data.signedUrl }).eq("user_id", data.profile.user_id);
			if (error) throw error;
			qc.invalidateQueries({ queryKey: ["profile"] });
			toast.success("Avatar updated");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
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
				semester_id: form.semester_id || null
			}).eq("user_id", data.profile.user_id);
			if (error) throw error;
			qc.invalidateQueries({ queryKey: ["profile"] });
			toast.success("Profile saved");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	const initials = (form.full_name || data?.profile?.email || "?").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Profile",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl p-4 sm:p-6 md:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-[320px_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex flex-col items-center overflow-hidden rounded-3xl bg-slate-900 p-5 text-center text-white shadow-lg sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,theme(colors.blue.500),transparent_60%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
											className: "h-28 w-28 border-4 border-slate-800",
											children: [data?.profile?.avatar_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: data.profile.avatar_url }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
												className: "bg-slate-800 text-white text-2xl font-display",
												children: initials
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => fileRef.current?.click(),
											className: "absolute bottom-1 right-1 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition",
											"aria-label": "Change avatar",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: fileRef,
											type: "file",
											accept: "image/*",
											className: "hidden",
											onChange: (e) => e.target.files?.[0] && uploadAvatar(e.target.files[0])
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-5 font-display text-xl font-semibold",
									children: form.full_name || "Your name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-slate-400 mt-1",
									children: data?.profile?.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 inline-flex items-center gap-1 text-xs text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }), data?.university?.name]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 text-xs text-slate-500",
									children: [data?.department?.name, data?.semester?.number ? ` · Sem ${data.semester.number}` : ""]
								}),
								form.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 text-sm text-slate-300 italic",
									children: [
										"\"",
										form.bio,
										"\""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 pt-6 border-t border-slate-800 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: toggleTheme,
										className: "bg-slate-800 border-slate-700 text-white hover:bg-slate-700 w-full",
										children: [dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 mr-2" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4 mr-2" }), dark ? "Light mode" : "Dark mode"]
									})
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 rounded-3xl border border-border bg-card p-4 sm:p-6 md:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl font-semibold",
								children: "Edit profile"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-1",
								children: "Only your name, roll number and bio are visible to others."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 grid gap-4 md:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "md:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: form.full_name,
											onChange: (e) => setForm((f) => ({
												...f,
												full_name: e.target.value
											}))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Roll number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.roll_number,
										onChange: (e) => setForm((f) => ({
											...f,
											roll_number: e.target.value
										})),
										placeholder: "e.g. DUIET/2024/1234"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.phone,
										onChange: (e) => setForm((f) => ({
											...f,
											phone: e.target.value
										}))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Semester" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.semester_id || void 0,
										onValueChange: (v) => setForm((f) => ({
											...f,
											semester_id: v
										})),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select semester" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: semQ.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: s.id,
											children: ["Semester ", s.number]
										}, s.id)) })]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: data?.profile?.email ?? "",
										disabled: true
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "md:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											rows: 3,
											value: form.bio,
											onChange: (e) => setForm((f) => ({
												...f,
												bio: e.target.value
											})),
											placeholder: "Tell us about yourself"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: save,
									disabled: busy,
									children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Save changes"]
								})
							})
						]
					})]
				}),
				(clubApplicationsQuery.isError || (clubApplicationsQuery.data?.count ?? 0) > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-6 rounded-2xl border bg-card p-4 shadow-sm sm:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-semibold",
									children: "My Club Applications"
								}), clubApplicationsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 break-words text-sm text-destructive",
									children: ["Couldn't load application status: ", clubApplicationsQuery.error.message]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										clubApplicationsQuery.data?.count,
										" application(s)",
										clubApplicationsQuery.data?.applications[0] && ` · Latest status: ${clubApplicationsQuery.data.applications[0].status.replaceAll("_", " ")}`
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "w-full shrink-0 sm:w-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/clubs/my-applications",
								children: ["View applications ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
							})
						})]
					})
				}),
				(myBusinessQuery.isError || !!myBusinessQuery.data) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-6 rounded-2xl border bg-card p-4 shadow-sm sm:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-semibold",
									children: "My Business"
								}), myBusinessQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 break-words text-sm text-destructive",
									children: ["Couldn't load your business: ", myBusinessQuery.error.message]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [myBusinessQuery.data?.name, myBusinessQuery.data?.status && ` · Status: ${myBusinessQuery.data.status.replaceAll("_", " ")}`]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "w-full shrink-0 sm:w-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/business-hub/seller",
								children: ["Manage business ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
							})
						})]
					})
				})
			]
		})
	});
}
//#endregion
export { ProfilePage as component };
