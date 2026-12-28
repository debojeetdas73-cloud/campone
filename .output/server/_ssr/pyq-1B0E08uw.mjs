import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as cn, t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, Ct as CloudUpload, E as Search, Gt as Building2, Nt as CircleCheck, U as Lock, W as LoaderCircle, Z as Info, bt as Download, ht as Eye, nn as ArrowUpDown, p as Trash2, ut as FileText } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pyq-1B0E08uw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TINTS = [
	{
		band: "bg-blue-100 dark:bg-blue-500/15",
		ink: "text-blue-700 dark:text-blue-300",
		bar: "bg-blue-500"
	},
	{
		band: "bg-violet-100 dark:bg-violet-500/15",
		ink: "text-violet-700 dark:text-violet-300",
		bar: "bg-violet-500"
	},
	{
		band: "bg-emerald-100 dark:bg-emerald-500/15",
		ink: "text-emerald-700 dark:text-emerald-300",
		bar: "bg-emerald-500"
	},
	{
		band: "bg-amber-100 dark:bg-amber-500/15",
		ink: "text-amber-800 dark:text-amber-300",
		bar: "bg-amber-500"
	},
	{
		band: "bg-rose-100 dark:bg-rose-500/15",
		ink: "text-rose-700 dark:text-rose-300",
		bar: "bg-rose-500"
	}
];
function tintFor(id) {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i)) % TINTS.length;
	return TINTS[h];
}
var EXAMS = [{
	v: "mid",
	label: "Mid Sem"
}, {
	v: "end",
	label: "End Sem"
}];
var examLabel = (v) => EXAMS.find((e) => e.v === v)?.label ?? "End Sem";
var profileName = (pr) => pr?.full_name ?? pr?.name ?? pr?.display_name ?? null;
function initials(name) {
	const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
	if (!parts.length) return "?";
	return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
function fmtSize(bytes) {
	if (!bytes) return null;
	return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
function timeAgo(iso) {
	if (!iso) return null;
	const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1e3);
	if (s < 3600) return `${Math.max(1, Math.floor(s / 60))} min ago`;
	if (s < 86400) return `${Math.floor(s / 3600)} hr ago`;
	const d = Math.floor(s / 86400);
	if (d < 7) return `${d} day${d === 1 ? "" : "s"} ago`;
	if (d < 30) return `${Math.floor(d / 7)} wk ago`;
	if (d < 365) return `${Math.floor(d / 30)} mo ago`;
	return `${Math.floor(d / 365)} yr ago`;
}
function PyqPage() {
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const myName = profileName(p?.profile);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [deptId, setDeptId] = (0, import_react.useState)(void 0);
	const [semId, setSemId] = (0, import_react.useState)(void 0);
	const [search, setSearch] = (0, import_react.useState)("");
	const [mine, setMine] = (0, import_react.useState)(false);
	const [sort, setSort] = (0, import_react.useState)("year_desc");
	const currentDept = deptId ?? p?.profile?.department_id ?? void 0;
	const deptsQ = useQuery({
		queryKey: [
			"depts",
			p?.profile?.college_id,
			p?.profile?.university_id
		],
		enabled: !!(p?.profile?.college_id || p?.profile?.university_id),
		queryFn: async () => {
			let query = supabase.from("departments").select("id, name").order("name");
			if (p?.profile?.college_id) query = query.eq("college_id", p.profile.college_id);
			else query = query.eq("university_id", p.profile.university_id);
			const { data, error } = await query;
			if (error) throw error;
			return data ?? [];
		}
	});
	const semsQ = useQuery({
		queryKey: ["sems", currentDept],
		enabled: !!currentDept,
		queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", currentDept).order("number")).data ?? []
	});
	const listQ = useQuery({
		queryKey: [
			"pyqs",
			currentDept,
			semId,
			p?.profile?.college_id,
			p?.profile?.university_id
		],
		enabled: !!currentDept,
		queryFn: async () => {
			let q = supabase.from("pyqs").select("id, year, subject_id, uploader_id, pdf_url, department_id, semester_id, exam_type, file_size, uploader_name, created_at").eq("department_id", currentDept);
			if (p?.profile?.college_id) q = q.eq("college_id", p.profile.college_id);
			else q = q.eq("university_id", p.profile.university_id).is("college_id", null);
			if (semId) q = q.eq("semester_id", semId);
			q = q.order("year", { ascending: false });
			const { data, error } = await q;
			if (error) throw error;
			return data ?? [];
		}
	});
	const subjectsQ = useQuery({
		queryKey: ["subjects-map", currentDept],
		enabled: !!currentDept,
		queryFn: async () => (await supabase.from("subjects").select("id, name").eq("department_id", currentDept)).data ?? []
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("pyqs").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Deleted");
			qc.invalidateQueries({ queryKey: ["pyqs"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const subjById = new Map(subjectsQ.data?.map((s) => [s.id, s]) ?? []);
	const semById = new Map(semsQ.data?.map((s) => [s.id, s]) ?? []);
	const subjName = (id) => subjById.get(id)?.name ?? "";
	const filtered = (listQ.data ?? []).filter((n) => subjName(n.subject_id).toLowerCase().includes(search.toLowerCase())).filter((n) => !mine || n.uploader_id === p?.profile?.user_id).sort((a, b) => {
		switch (sort) {
			case "year_asc": return a.year - b.year;
			case "recent": return new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
			case "subject": return subjName(a.subject_id).localeCompare(subjName(b.subject_id));
			default: return b.year - a.year;
		}
	});
	const deptName = deptsQ.data?.find((d) => d.id === currentDept)?.name;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "PYQ",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl sm:text-3xl font-bold tracking-tight",
						children: "Previous Year Questions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1.5",
						children: "Browse any department. Only your uploads can be edited."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: setOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "rounded-xl font-semibold shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), " Upload paper"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "sm:max-w-lg rounded-2xl max-h-[92vh] overflow-y-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "font-display text-xl font-bold",
								children: "Upload a paper"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Help your batchmates prepare. It takes under a minute."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadPyqForm, { onDone: () => {
								setOpen(false);
								qc.invalidateQueries({ queryKey: ["pyqs"] });
							} })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-3 sm:p-4 shadow-sm space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex w-full lg:w-auto rounded-xl bg-muted p-1",
									role: "group",
									"aria-label": "Show",
									children: [false, true].map((isMine) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMine(isMine),
										className: cn("flex-1 lg:flex-none h-9 px-4 rounded-lg text-sm font-semibold transition", mine === isMine ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"),
										children: isMine ? "My uploads" : "All papers"
									}, String(isMine)))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative lg:w-72",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "Search subject…",
										value: search,
										onChange: (e) => setSearch(e.target.value),
										className: "h-11 rounded-xl pl-9"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: sort,
									onValueChange: (v) => setSort(v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
										className: "h-11 rounded-xl lg:w-52 font-medium",
										"aria-label": "Sort papers",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "h-4 w-4 mr-2 text-muted-foreground shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "year_desc",
											children: "Year: newest first"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "year_asc",
											children: "Year: oldest first"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "recent",
											children: "Recently uploaded"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "subject",
											children: "Subject A–Z"
										})
									] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: currentDept,
								onValueChange: (v) => {
									setDeptId(v);
									setSemId(void 0);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
									className: "h-11 rounded-xl lg:w-72 font-medium shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4 mr-2 text-muted-foreground shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Department" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: deptsQ.data?.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: d.id,
									children: d.name
								}, d.id)) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									active: !semId,
									onClick: () => setSemId(void 0),
									children: "All"
								}), semsQ.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									active: semId === s.id,
									onClick: () => setSemId(s.id),
									children: ["Sem ", s.number]
								}, s.id))]
							})]
						})
					]
				}),
				listQ.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-72 rounded-2xl border bg-card animate-pulse" }, i))
				}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border-2 border-dashed bg-card px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-28 w-40 mb-2",
							"aria-hidden": true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/2 h-24 w-20 -ml-10 -translate-x-9 -rotate-12 rounded-xl border bg-blue-100 dark:bg-blue-500/15" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/2 h-24 w-20 -ml-10 translate-x-9 rotate-12 rounded-xl border bg-emerald-100 dark:bg-emerald-500/15" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-0 left-1/2 h-24 w-20 -ml-10 rounded-xl border bg-card shadow-sm p-3 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-3/5 rounded bg-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 rounded bg-muted" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 rounded bg-muted" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-4/5 rounded bg-muted" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold",
							children: search ? "No papers match your search" : mine ? "You haven't uploaded any papers here" : "No papers yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground max-w-sm",
							children: search ? "Try a different subject name or clear the search." : mine ? "Papers you upload will show up here, and you can delete them anytime." : "Be the first to share one. A single past paper can save your whole department hours of guessing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-center gap-2 mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "rounded-xl font-semibold",
								onClick: () => setOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), "Upload the first paper"]
							}), (semId || search || mine) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "rounded-xl",
								onClick: () => {
									setSemId(void 0);
									setSearch("");
									setMine(false);
								},
								children: "Clear filters"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Showing ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-foreground",
							children: [
								filtered.length,
								" paper",
								filtered.length === 1 ? "" : "s"
							]
						}),
						deptName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", deptName] }) : null,
						mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: " · uploaded by you" }) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((n) => {
						const isMine = n.uploader_id === p?.profile?.user_id;
						const t = tintFor(n.subject_id);
						const sem = semById.get(n.semester_id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "group rounded-2xl border bg-card shadow-sm overflow-hidden flex flex-col transition hover:shadow-md hover:-translate-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("relative h-32 flex items-end justify-center overflow-hidden", t.band),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("absolute left-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-bold", t.ink),
										children: n.year
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted-foreground",
										children: examLabel(n.exam_type)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "-mb-4 h-28 w-24 -rotate-3 rounded-t-lg border bg-card p-3 shadow-lg space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("h-2 w-3/5 rounded", t.bar) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 rounded bg-muted" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 rounded bg-muted" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-4/5 rounded bg-muted" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 rounded bg-muted" })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 flex flex-col gap-3 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display font-bold text-base leading-snug",
											children: subjById.get(n.subject_id)?.name ?? "Subject"
										}), isMine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap",
											children: "Your upload"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground font-medium",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Year ", n.year] }),
											sem && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": true,
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Sem ", sem.number] })] }),
											fmtSize(n.file_size) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": true,
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtSize(n.file_size) })] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-7 w-7 shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center text-[11px] font-bold",
											children: initials(isMine ? myName : n.uploader_name)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
												className: "text-foreground font-semibold",
												children: isMine ? "You" : n.uploader_name || "Student"
											}), timeAgo(n.created_at) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", timeAgo(n.created_at)] }) : null]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-auto flex items-center gap-2 pt-1",
										children: [
											n.pdf_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												variant: "secondary",
												className: "flex-1 h-10 rounded-xl font-semibold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: n.pdf_url,
													target: "_blank",
													rel: "noopener noreferrer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4 mr-1.5" }), "View"]
												})
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex-1 h-10 rounded-xl bg-muted text-muted-foreground text-sm font-medium flex items-center justify-center",
												children: "No file"
											}),
											n.pdf_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												variant: "outline",
												size: "icon",
												className: "h-10 w-10 rounded-xl",
												"aria-label": "Download",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: n.pdf_url,
													download: true,
													target: "_blank",
													rel: "noopener noreferrer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" })
												})
											}),
											isMine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "icon",
												"aria-label": "Delete this paper",
												disabled: del.isPending,
												onClick: () => del.mutate(n.id),
												className: "h-10 w-10 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
											})
										]
									})
								]
							})]
						}, n.id);
					})
				})] })
			]
		})
	});
}
function Pill({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition", active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground hover:text-foreground hover:bg-muted"),
		children
	});
}
function UploadPyqForm({ onDone }) {
	const { data: p } = useProfile();
	const [subjectId, setSubjectId] = (0, import_react.useState)(null);
	const [year, setYear] = (0, import_react.useState)(String((/* @__PURE__ */ new Date()).getFullYear()));
	const [examType, setExamType] = (0, import_react.useState)("end");
	const [file, setFile] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const myDeptQ = useQuery({
		queryKey: ["my-dept", p?.profile?.department_id],
		enabled: !!p?.profile?.department_id,
		queryFn: async () => (await supabase.from("departments").select("name").eq("id", p.profile.department_id).maybeSingle()).data
	});
	const mySemQ = useQuery({
		queryKey: ["my-sem", p?.profile?.semester_id],
		enabled: !!p?.profile?.semester_id,
		queryFn: async () => (await supabase.from("semesters").select("number").eq("id", p.profile.semester_id).maybeSingle()).data
	});
	const subjectsQ = useQuery({
		queryKey: ["my-subjects", p?.profile?.semester_id],
		enabled: !!p?.profile?.semester_id,
		queryFn: async () => (await supabase.from("subjects").select("id, name").eq("semester_id", p.profile.semester_id).order("name")).data ?? []
	});
	async function submit(e) {
		e.preventDefault();
		if (!p?.profile || !subjectId) return;
		setBusy(true);
		try {
			let pdfUrl = null;
			if (file) {
				const path = `${p.profile.user_id}/${crypto.randomUUID()}-${file.name}`;
				const up = await supabase.storage.from("pyq-pdfs").upload(path, file);
				if (up.error) throw up.error;
				const signed = await supabase.storage.from("pyq-pdfs").createSignedUrl(path, 3600 * 24 * 365);
				if (signed.error) throw signed.error;
				pdfUrl = signed.data.signedUrl;
			}
			const { error } = await supabase.from("pyqs").insert({
				uploader_id: p.profile.user_id,
				university_id: p.profile.university_id,
				department_id: p.profile.department_id,
				college_id: p.profile.college_id,
				semester_id: p.profile.semester_id,
				subject_id: subjectId,
				year: parseInt(year, 10),
				pdf_url: pdfUrl,
				exam_type: examType,
				file_size: file?.size ?? null,
				uploader_name: profileName(p.profile)
			});
			if (error) throw error;
			toast.success("Uploaded");
			onDone();
		} catch (err) {
			toast.error(err.message);
		} finally {
			setBusy(false);
		}
	}
	const thisYear = (/* @__PURE__ */ new Date()).getFullYear();
	const quickYears = [
		thisYear,
		thisYear - 1,
		thisYear - 2,
		thisYear - 3
	];
	const sizeLabel = fmtSize(file?.size) ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepTitle, {
				n: 1,
				children: "Add the PDF"
			}), file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-2xl border border-emerald-500/60 bg-emerald-50 dark:bg-emerald-500/10 p-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-11 w-11 rounded-xl bg-card text-emerald-600 dark:text-emerald-400 grid place-items-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-bold truncate",
							children: file.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }),
								sizeLabel,
								" · ready to upload"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						className: "rounded-xl h-10",
						onClick: () => setFile(null),
						children: "Replace"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				onDragOver: (e) => {
					e.preventDefault();
					setDragging(true);
				},
				onDragLeave: () => setDragging(false),
				onDrop: (e) => {
					e.preventDefault();
					setDragging(false);
					const f = e.dataTransfer.files?.[0];
					if (f && f.type === "application/pdf") setFile(f);
					else toast.error("Please choose a PDF file");
				},
				className: cn("flex flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed bg-muted/40 px-4 py-8 text-center cursor-pointer transition hover:bg-muted/70", dragging && "border-primary bg-primary/5"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-12 w-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-sm font-bold",
						children: ["Drag your PDF here or ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary underline underline-offset-4",
							children: "browse"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: "PDF only"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "application/pdf",
						className: "sr-only",
						onChange: (e) => setFile(e.target.files?.[0] ?? null)
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepTitle, {
				n: 2,
				children: "Tell us about it"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-muted-foreground",
								children: "Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-11 rounded-xl border bg-muted/60 px-3 flex items-center gap-2 text-sm font-medium text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: myDeptQ.data?.name ?? "—"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-muted-foreground",
								children: "Semester"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-11 rounded-xl border bg-muted/60 px-3 flex items-center gap-2 text-sm font-medium text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mySemQ.data ? `Sem ${mySemQ.data.number}` : "—" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-muted-foreground",
							children: "Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: subjectId ?? void 0,
							onValueChange: setSubjectId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-11 rounded-xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose subject" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: subjectsQ.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s.id,
								children: s.name
							}, s.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-muted-foreground",
							children: "Exam"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex rounded-xl bg-muted p-1",
							role: "group",
							"aria-label": "Exam type",
							children: EXAMS.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setExamType(e.v),
								className: cn("flex-1 h-9 rounded-lg text-sm font-semibold transition", examType === e.v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"),
								children: e.label
							}, e.v))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-muted-foreground",
							children: "Year"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [quickYears.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								active: year === String(y),
								onClick: () => setYear(String(y)),
								children: y
							}, y)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: year,
								onChange: (e) => setYear(e.target.value),
								required: true,
								className: "h-10 w-24 rounded-xl",
								"aria-label": "Year"
							})]
						})]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2.5 rounded-xl bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 shrink-0 mt-0.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your name is shown on this paper. Only you can delete it later." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy || !subjectId,
				className: "w-full h-12 rounded-xl text-base font-semibold",
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-4 w-4 mr-2" }), "Upload"]
			})
		]
	});
}
function StepTitle({ n, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2.5 mb-3 text-sm font-bold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "h-6 w-6 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs",
			children: n
		}), children]
	});
}
//#endregion
export { PyqPage as component };
