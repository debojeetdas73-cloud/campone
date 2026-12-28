import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { E as Search, Et as ClipboardPenLine, Ht as CalendarDays, J as Lightbulb, Jt as BookMarked, K as Link$1, Kt as Briefcase, Ot as ClipboardCheck, St as CreditCard, Ut as CalendarClock, W as LoaderCircle, Wt as Calculator, Y as Library, Zt as BadgeIndianRupee, _t as ExternalLink, at as Globe, bt as Download, dt as FilePenLine, i as UsersRound, it as GraduationCap, j as Phone, o as UserRound, qt as BookOpen, rt as Handshake, tn as ArrowUpRight, u as Trophy, ut as FileText, v as Sparkles, x as ShoppingBag, z as Megaphone } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-COzhLPtn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InstitutionLinkIcon({ icon }) {
	switch (icon) {
		case "Globe": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4" });
		case "Library": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "h-4 w-4" });
		case "GraduationCap": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" });
		case "Trophy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-4 w-4" });
		case "ClipboardCheck": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-4 w-4" });
		case "ClipboardPenLine": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPenLine, { className: "h-4 w-4" });
		case "UserRound": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-4 w-4" });
		case "UsersRound": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { className: "h-4 w-4" });
		case "Megaphone": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4" });
		case "BadgeIndianRupee": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeIndianRupee, { className: "h-4 w-4" });
		case "FilePenLine": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePenLine, { className: "h-4 w-4" });
		case "CreditCard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4" });
		case "CalendarClock": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-4 w-4" });
		case "BookMarked": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "h-4 w-4" });
		case "Handshake": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-4 w-4" });
		case "Phone": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, { className: "h-4 w-4" });
	}
}
function startOfToday() {
	const d = /* @__PURE__ */ new Date();
	d.setHours(0, 0, 0, 0);
	return d.getTime();
}
function daysUntil(date) {
	const today = /* @__PURE__ */ new Date();
	const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
	const examUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
	return Math.max(0, Math.round((examUtc - todayUtc) / 864e5));
}
function timeAgo(value) {
	if (!value) return "";
	const diff = Date.now() - new Date(value).getTime();
	const mins = Math.floor(diff / 6e4);
	if (mins < 1) return "Just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 24) return `${hrs}h ago`;
	const days = Math.floor(hrs / 24);
	if (days === 1) return "Yesterday";
	if (days < 30) return `${days} days ago`;
	return new Date(value).toLocaleDateString(void 0, {
		day: "numeric",
		month: "short"
	});
}
function pickText(row, keys) {
	for (const k of keys) {
		const v = row[k];
		if (typeof v === "string" && v.trim()) return v;
	}
	return "";
}
function Dashboard() {
	const { data, isLoading } = useProfile();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!isLoading && data && (!data.profile?.university_id || !data.profile?.department_id || !data.profile?.semester_id)) navigate({
			to: "/onboarding",
			replace: true
		});
	}, [
		data,
		isLoading,
		navigate
	]);
	const counts = useQuery({
		queryKey: [
			"dashboard-counts",
			data?.profile?.college_id,
			data?.profile?.university_id
		],
		enabled: !!data?.profile?.university_id,
		queryFn: async () => {
			const campusFilter = (query) => data?.profile?.college_id ? query.eq("college_id", data.profile.college_id) : query.eq("university_id", data.profile.university_id);
			const [notes, pyqs, routines, projects, internships, market, lostFound, downloads, events] = await Promise.all([
				campusFilter(supabase.from("notes").select("id", {
					count: "exact",
					head: true
				})),
				campusFilter(supabase.from("pyqs").select("id", {
					count: "exact",
					head: true
				})),
				campusFilter(supabase.from("exam_routines").select("id", {
					count: "exact",
					head: true
				})),
				supabase.from("projects").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("internships").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("marketplace_items").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("lost_found").select("id", {
					count: "exact",
					head: true
				}),
				campusFilter(supabase.from("downloads").select("id", {
					count: "exact",
					head: true
				})),
				supabase.from("events").select("id", {
					count: "exact",
					head: true
				})
			]);
			return {
				notes: notes.count ?? 0,
				pyqs: pyqs.count ?? 0,
				routines: routines.count ?? 0,
				projects: projects.count ?? 0,
				internships: internships.count ?? 0,
				marketplace: market.count ?? 0,
				lostFound: lostFound.count ?? 0,
				downloads: downloads.count ?? 0,
				events: events.count ?? 0
			};
		}
	});
	const linksQ = useQuery({
		queryKey: [
			"dashboard-links",
			data?.profile?.college_id,
			data?.profile?.university_id
		],
		enabled: !!data?.profile?.university_id,
		queryFn: async () => {
			const universityId = data.profile.university_id;
			const collegeId = data?.profile?.college_id;
			let query = supabase.from("university_links").select("id, title, url, category, icon, college_id, university_id").eq("university_id", universityId);
			if (collegeId) query = query.eq("college_id", collegeId);
			else query = query.is("college_id", null);
			const { data: links, error } = await query.order("category").limit(6);
			if (error) {
				console.error("Institution links error:", error);
				throw error;
			}
			return links ?? [];
		}
	});
	const extras = useQuery({
		queryKey: [
			"dashboard-extras",
			data?.profile?.college_id,
			data?.profile?.university_id,
			data?.profile?.department_id
		],
		enabled: !!data?.profile?.university_id && !!data?.profile?.department_id,
		queryFn: async () => {
			const db = supabase;
			const campus = (q) => data?.profile?.college_id ? q.eq("college_id", data.profile.college_id) : q.eq("university_id", data.profile.university_id);
			const routine = await campus(db.from("exam_routines").select("*").eq("department_id", data.profile.department_id).limit(100));
			const { data: noticeRows, error: noticesError } = await supabase.from("notices").select("id, title, category, created_at").eq("department_id", data.profile.department_id).eq("is_active", true).order("created_at", { ascending: false }).limit(3);
			if (noticesError) {
				console.error("Dashboard notice loading error:", noticesError);
				throw noticesError;
			}
			let nextExam = null;
			for (const row of routine.data ?? []) {
				const dateKey = Object.keys(row).find((k) => /date/i.test(k) && row[k]);
				if (!dateKey) continue;
				const dateValue = String(row[dateKey]);
				const date = /^\d{4}-\d{2}-\d{2}$/.test(dateValue) ? /* @__PURE__ */ new Date(`${dateValue}T00:00:00`) : new Date(dateValue);
				if (isNaN(date.getTime()) || date.getTime() < startOfToday()) continue;
				if (!nextExam || date < nextExam.date) nextExam = {
					date,
					title: pickText(row, [
						"subject",
						"course",
						"course_name",
						"paper",
						"title",
						"name"
					]) || "Exam"
				};
			}
			const notices = (noticeRows ?? []).map((notice) => ({
				id: notice.id,
				title: notice.title,
				source: notice.category,
				created_at: notice.created_at
			}));
			const [presentRes, absentRes] = await Promise.all([db.from("attendance_records").select("id", {
				count: "exact",
				head: true
			}).eq("status", "present"), db.from("attendance_records").select("id", {
				count: "exact",
				head: true
			}).eq("status", "absent")]);
			const present = presentRes.count ?? 0;
			const absent = absentRes.count ?? 0;
			const attendance = present + absent > 0 ? present / (present + absent) * 100 : null;
			let cgpa = null;
			try {
				if (typeof window !== "undefined") {
					const raw = window.localStorage.getItem("campone-cgpa");
					const sems = raw ? JSON.parse(raw) : [];
					let tp = 0;
					let tc = 0;
					for (const sem of sems) {
						const sg = parseFloat(sem.sgpa);
						const cr = parseFloat(sem.credits);
						if (isNaN(sg) || isNaN(cr) || !cr) continue;
						tp += sg * cr;
						tc += cr;
					}
					cgpa = tc ? +(tp / tc).toFixed(2) : null;
				}
			} catch {
				cgpa = null;
			}
			return {
				nextExam,
				notices,
				attendance,
				cgpa
			};
		}
	});
	if (isLoading || !data?.profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Dashboard",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-8 flex items-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading..."]
		})
	});
	const firstName = (data.profile.full_name ?? "").split(" ")[0] || "there";
	const isCollegeUser = !!data.profile.college_id;
	const nextExam = extras.data?.nextExam ?? null;
	const notices = extras.data?.notices ?? [];
	const attendancePct = extras.data?.attendance ?? null;
	const cgpaValue = extras.data?.cgpa ?? null;
	const daysLeft = nextExam ? daysUntil(nextExam.date) : null;
	const heroStats = [
		{
			label: "Attendance",
			value: attendancePct !== null ? `${Math.round(attendancePct)}%` : "-",
			pct: attendancePct,
			to: "/attendance"
		},
		{
			label: "CGPA",
			value: cgpaValue !== null ? cgpaValue.toFixed(2) : "-",
			pct: cgpaValue !== null ? cgpaValue / 10 * 100 : null,
			to: "/cgpa"
		},
		{
			label: "Next exam",
			value: daysLeft !== null ? `${daysLeft} d` : "-",
			pct: daysLeft !== null ? Math.max(8, 100 - Math.min(daysLeft, 30) / 30 * 100) : null,
			to: "/exam-routine"
		}
	];
	const cards = [
		{
			label: "Notes",
			icon: BookOpen,
			count: counts.data?.notes ?? 0,
			to: "/notes",
			tint: "bg-blue-500/10 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300"
		},
		{
			label: "PYQ",
			icon: FileText,
			count: counts.data?.pyqs ?? 0,
			to: "/pyq",
			tint: "bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300"
		},
		{
			label: "Exam Routine",
			icon: CalendarDays,
			count: counts.data?.routines ?? 0,
			to: "/exam-routine",
			tint: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300"
		},
		{
			label: "CGPA",
			icon: Calculator,
			count: 0,
			to: "/cgpa",
			tint: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300"
		},
		{
			label: "Events",
			icon: Sparkles,
			count: counts.data?.events ?? 0,
			to: "/events",
			tint: "bg-pink-500/10 text-pink-600 dark:bg-pink-400/15 dark:text-pink-300"
		},
		{
			label: "Projects",
			icon: Lightbulb,
			count: counts.data?.projects ?? 0,
			to: "/projects",
			tint: "bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-400/15 dark:text-fuchsia-300"
		},
		{
			label: "Internships",
			icon: Briefcase,
			count: counts.data?.internships ?? 0,
			to: "/internships",
			tint: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300"
		},
		{
			label: "Marketplace",
			icon: ShoppingBag,
			count: counts.data?.marketplace ?? 0,
			to: "/marketplace",
			tint: "bg-orange-500/10 text-orange-600 dark:bg-orange-400/15 dark:text-orange-300"
		},
		{
			label: "Lost & Found",
			icon: Search,
			count: counts.data?.lostFound ?? 0,
			to: "/lost-found",
			tint: "bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300"
		},
		{
			label: "Downloads",
			icon: Download,
			count: counts.data?.downloads ?? 0,
			to: "/downloads",
			tint: "bg-teal-500/10 text-teal-600 dark:bg-teal-400/15 dark:text-teal-300"
		},
		{
			label: isCollegeUser ? "College Links" : "Uni Links",
			icon: Link$1,
			count: linksQ.data?.length ?? 0,
			to: "/university-links",
			tint: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Dashboard",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 space-y-8 max-w-6xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-blue-600 via-blue-600 to-sky-400 text-white shadow-lg shadow-blue-600/20 dark:from-blue-950 dark:via-indigo-950 dark:to-slate-900 dark:shadow-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(135deg,white_0_1px,transparent_1px_14px)] [mask-image:linear-gradient(90deg,transparent_30%,black)]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl dark:bg-blue-500/20" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative grid gap-6 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-3.5 w-3.5" }), data.college?.name ?? data.university?.name]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight",
										children: [
											"Welcome, ",
											firstName,
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-white/80",
										children: [
											data.department?.name,
											" · ",
											"Semester",
											" ",
											data.semester?.number
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2 sm:gap-3",
								children: heroStats.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: st.to,
									className: "min-w-0 rounded-2xl border border-white/20 bg-white/15 p-3 sm:p-4 backdrop-blur transition hover:bg-white/25",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-white/80",
											children: st.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none",
											children: st.value
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-3 h-1.5 overflow-hidden rounded-full bg-white/25",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-white transition-all",
												style: { width: `${st.pct ?? 0}%` }
											})
										})
									]
								}, st.label))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 xl:grid-cols-[minmax(0,1fr)_21rem] xl:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold tracking-tight mb-4",
						children: "Your modules"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4",
						children: cards.map((card) => {
							const tone = card.tint.split(" ").filter((c) => c.includes("text-")).join(" ");
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: card.to,
								className: "group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-full min-h-[8.5rem] overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-5 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-current opacity-[0.08] transition duration-300 group-hover:scale-150 ${tone}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `relative h-11 w-11 rounded-2xl flex items-center justify-center ${card.tint}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mt-5 flex items-end justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-display text-3xl font-bold tracking-tight tabular-nums",
													children: card.count
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 text-sm font-medium leading-tight text-muted-foreground",
													children: card.label
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
											})]
										})
									]
								})
							}, card.label);
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "grid gap-4 md:grid-cols-2 xl:grid-cols-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/exam-routine",
							className: "group rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40 hover:shadow-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold tracking-tight",
									children: "Next exam"
								}), nextExam && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
									children: nextExam.date.toLocaleDateString(void 0, {
										day: "numeric",
										month: "short"
									})
								})]
							}), nextExam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-14 shrink-0 overflow-hidden rounded-2xl border border-border bg-muted text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-primary py-1 text-[10px] font-medium uppercase tracking-widest text-primary-foreground",
										children: nextExam.date.toLocaleDateString(void 0, { month: "short" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "py-2 font-display text-2xl font-bold leading-none",
										children: nextExam.date.getDate()
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "line-clamp-2 font-semibold",
										children: nextExam.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: daysLeft === 0 ? "Today" : daysLeft === 1 ? "Tomorrow" : `In ${daysLeft} days`
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-3 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-5 w-5" })
								}), "No upcoming exams in your routine."]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-card p-5 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold tracking-tight",
									children: "Notice board"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/notice-board",
									className: "text-sm font-semibold text-primary hover:underline",
									children: "See all"
								})]
							}), extras.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 text-sm text-destructive",
								children: "Could not load notices."
							}) : notices.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 divide-y divide-border",
								children: notices.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "py-3 first:pt-0 last:pb-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/notice-board",
										className: "flex min-w-0 items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "line-clamp-2 block font-semibold leading-snug",
												children: n.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: [n.source, timeAgo(n.created_at)].filter(Boolean).join(" · ")
											})]
										})]
									})
								}, n.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-3 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-5 w-5" })
								}), "No notices yet."]
							})]
						})]
					})]
				}),
				(linksQ.data?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold tracking-tight",
						children: isCollegeUser ? "Quick College Links" : "Quick University Links"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/university-links",
						className: "text-sm font-semibold text-primary hover:underline",
						children: "See all"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:grid-cols-2 lg:grid-cols-3",
					children: (linksQ.data ?? []).map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: link.url,
						target: "_blank",
						rel: "noreferrer",
						className: "group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 transition group-hover:bg-primary group-hover:text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstitutionLinkIcon, { icon: link.icon })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display font-semibold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "line-clamp-1",
									children: link.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-muted-foreground uppercase tracking-wider mt-0.5",
								children: link.category
							})]
						})]
					}, link.id))
				})] })
			]
		})
	});
}
//#endregion
export { Dashboard as component };
