import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, Ht as CalendarDays, It as ChevronRight, Lt as ChevronLeft, W as LoaderCircle, l as Upload, p as Trash2, t as X, ut as FileText, wt as Clock } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, u as DialogDescription, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exam-routine-CY3Wby8V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HUES = [
	{
		chip: "bg-blue-500/10 border-blue-500 text-blue-800 dark:bg-blue-400/15 dark:border-blue-400 dark:text-blue-200",
		dot: "bg-blue-500"
	},
	{
		chip: "bg-emerald-500/10 border-emerald-500 text-emerald-800 dark:bg-emerald-400/15 dark:border-emerald-400 dark:text-emerald-200",
		dot: "bg-emerald-500"
	},
	{
		chip: "bg-amber-500/10 border-amber-500 text-amber-800 dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-200",
		dot: "bg-amber-500"
	},
	{
		chip: "bg-violet-500/10 border-violet-500 text-violet-800 dark:bg-violet-400/15 dark:border-violet-400 dark:text-violet-200",
		dot: "bg-violet-500"
	},
	{
		chip: "bg-rose-500/10 border-rose-500 text-rose-800 dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-200",
		dot: "bg-rose-500"
	},
	{
		chip: "bg-cyan-500/10 border-cyan-500 text-cyan-800 dark:bg-cyan-400/15 dark:border-cyan-400 dark:text-cyan-200",
		dot: "bg-cyan-500"
	}
];
var hueOf = (subject) => HUES[[...subject.toLowerCase().trim()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) % HUES.length];
function ExamRoutinePage() {
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [deptId, setDeptId] = (0, import_react.useState)(void 0);
	const [weekStart, setWeekStart] = (0, import_react.useState)(() => startOfWeek(/* @__PURE__ */ new Date()));
	const [selDay, setSelDay] = (0, import_react.useState)(() => toIso(/* @__PURE__ */ new Date()));
	const deptsQ = useQuery({
		queryKey: [
			"depts",
			p?.profile?.college_id,
			p?.profile?.university_id
		],
		enabled: !!p?.profile,
		queryFn: async () => {
			let query = supabase.from("departments").select("id, name");
			if (p?.profile?.college_id) query = query.eq("college_id", p.profile.college_id);
			else query = query.eq("university_id", p.profile.university_id);
			const { data } = await query.order("name");
			return data ?? [];
		}
	});
	const currentDept = p?.isAdmin ? deptId ?? p?.profile?.department_id ?? void 0 : p?.profile?.department_id ?? void 0;
	const listQ = useQuery({
		queryKey: [
			"exam-routines",
			currentDept,
			p?.profile?.college_id,
			p?.profile?.university_id
		],
		enabled: !!currentDept,
		queryFn: async () => {
			let query = supabase.from("exam_routines").select("id, title, start_date, end_date, department_id, uploader_id, college_id, university_id, payload, document_path, document_name").eq("department_id", currentDept);
			if (p?.profile?.college_id) query = query.eq("college_id", p.profile.college_id);
			else query = query.is("college_id", null).eq("university_id", p.profile.university_id);
			const { data, error } = await query.order("start_date", { ascending: true });
			if (error) throw error;
			return data ?? [];
		}
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const doc = listQ.data?.find((r) => r.id === id)?.document_path;
			const { error } = await supabase.from("exam_routines").delete().eq("id", id);
			if (error) throw error;
			if (doc) await supabase.storage.from("exam-docs").remove([doc]);
		},
		onSuccess: () => {
			toast.success("Deleted");
			qc.invalidateQueries({ queryKey: ["exam-routines"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const allExams = (0, import_react.useMemo)(() => {
		const exams = [];
		(listQ.data ?? []).forEach((r) => {
			(r.payload ?? []).forEach((row) => exams.push({
				...row,
				routineId: r.id,
				routineTitle: r.title
			}));
		});
		return exams;
	}, [listQ.data]);
	const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
	const weekKeys = days.map(toIso);
	const weekExams = allExams.filter((e) => weekKeys.includes(e.date));
	const hStart = Math.min(8, ...allExams.map((e) => parseHour(e.time)));
	const hEnd = Math.max(17, ...allExams.map((e) => parseHour(e.time)));
	const hours = Array.from({ length: hEnd - hStart + 1 }, (_, i) => hStart + i);
	const nextExam = (0, import_react.useMemo)(() => {
		const now = toIso(/* @__PURE__ */ new Date()) + " " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5);
		return [...allExams].filter((e) => `${e.date} ${e.time}` >= now).sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];
	}, [allExams]);
	function jumpTo(dateIso) {
		const d = fromIso(dateIso);
		setWeekStart(startOfWeek(d));
		setSelDay(dateIso);
	}
	function shiftWeek(n) {
		const w = addDays(weekStart, n * 7);
		setWeekStart(w);
		setSelDay(toIso(w));
	}
	const dayExams = allExams.filter((e) => e.date === selDay).sort((a, b) => a.time.localeCompare(b.time));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Exam Routine",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl sm:text-3xl font-bold tracking-tight",
					children: "Exam Schedule"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: p?.isAdmin ? "Weekly view — pick a department in your institution." : "Weekly view — exam schedule for your department."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full sm:w-auto items-center gap-2",
					children: [p?.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: currentDept,
						onValueChange: setDeptId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "flex-1 sm:w-64 h-10 rounded-xl bg-card font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Department" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: deptsQ.data?.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: d.id,
							children: d.name
						}, d.id)) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: setOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "h-10 rounded-xl px-4 font-semibold shadow-md shadow-primary/25 max-sm:fixed max-sm:bottom-5 max-sm:right-4 max-sm:z-30 max-sm:h-12 max-sm:rounded-full max-sm:px-5 max-sm:shadow-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), "Add routine"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "sm:max-w-2xl rounded-2xl p-0 gap-0 max-h-[92dvh] flex flex-col overflow-hidden max-sm:top-auto max-sm:bottom-0 max-sm:translate-y-0 max-sm:max-w-none max-sm:w-full max-sm:rounded-b-none max-sm:data-[state=open]:slide-in-from-bottom",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
								className: "px-5 pt-5 pb-2 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "font-display text-xl",
									children: "New exam routine"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Fill this in once — we'll put every exam on your calendar." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddRoutineForm, { onDone: (first) => {
								setOpen(false);
								qc.invalidateQueries({ queryKey: ["exam-routines"] });
								if (first) jumpTo(first);
							} })]
						})]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[1fr_340px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "rounded-2xl shadow-sm overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 p-4 border-b border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-lg font-bold",
									children: fmtMonth(weekStart)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [
										fmtDate(days[0]),
										" — ",
										fmtDate(days[6]),
										" · ",
										weekExams.length,
										" exam",
										weekExams.length === 1 ? "" : "s"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											className: "h-9 w-9 rounded-xl",
											onClick: () => shiftWeek(-1),
											"aria-label": "Previous week",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											className: "rounded-xl font-semibold",
											onClick: () => jumpTo(toIso(/* @__PURE__ */ new Date())),
											children: "Today"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											className: "h-9 w-9 rounded-xl",
											onClick: () => shiftWeek(1),
											"aria-label": "Next week",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-7 gap-1 p-3 border-b border-border",
									children: days.map((d) => {
										const k = toIso(d);
										const n = allExams.filter((e) => e.date === k).length;
										const sel = k === selDay;
										const today = isSameDay(d, /* @__PURE__ */ new Date());
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setSelDay(k),
											className: `flex flex-col items-center gap-0.5 rounded-xl py-2 transition-colors ${sel ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-semibold uppercase tracking-wide",
													children: fmtDay(d).slice(0, 1)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-display text-base font-bold ${sel ? "" : today ? "text-primary" : "text-foreground"}`,
													children: d.getDate()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-1.5 gap-0.5",
													children: Array.from({ length: Math.min(n, 3) }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `h-1.5 w-1.5 rounded-full ${sel ? "bg-primary-foreground" : "bg-primary"}` }, i))
												})
											]
										}, k);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display font-semibold",
										children: fromIso(selDay).toLocaleDateString(void 0, {
											weekday: "long",
											day: "numeric",
											month: "long"
										})
									}), dayExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground",
										children: "No exams on this day 🎉"
									}) : dayExams.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 shrink-0 pt-3 text-xs font-semibold text-muted-foreground",
											children: fmt12(e.time)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `flex-1 rounded-xl border-l-4 px-3 py-2.5 ${hueOf(e.subject).chip}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold",
												children: e.subject
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs opacity-75",
												children: e.routineTitle
											})]
										})]
									}, i))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden md:grid grid-cols-[56px_repeat(7,1fr)] text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-b border-border" }),
									days.map((d) => {
										const today = isSameDay(d, /* @__PURE__ */ new Date());
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `text-center py-2.5 border-b border-l border-border ${today ? "bg-primary/5" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "uppercase tracking-wider text-[11px] font-semibold text-muted-foreground",
												children: fmtDay(d)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `mx-auto mt-0.5 grid h-8 w-8 place-items-center rounded-full font-display text-base font-bold ${today ? "bg-primary text-primary-foreground" : "text-foreground"}`,
												children: d.getDate()
											})]
										}, d.toISOString());
									}),
									hours.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-right pr-2 pt-1.5 text-[11px] font-medium text-muted-foreground border-t border-border/60",
										children: fmtHour(h)
									}), days.map((d) => {
										const key = toIso(d);
										const exams = allExams.filter((e) => e.date === key && parseHour(e.time) === h);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `min-h-16 border-t border-l border-border/60 relative p-1 space-y-1 ${isSameDay(d, /* @__PURE__ */ new Date()) ? "bg-primary/5" : ""}`,
											children: exams.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												title: `${e.subject} · ${fmt12(e.time)}`,
												className: `rounded-lg border-l-4 px-2 py-1.5 text-[11px] leading-tight transition-transform hover:scale-[1.03] hover:shadow-md ${hueOf(e.subject).chip}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-semibold line-clamp-2",
													children: e.subject
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "opacity-75 mt-0.5",
													children: fmt12(e.time)
												})]
											}, i))
										}, key + "-" + h);
									})] }, h))
								]
							}),
							weekExams.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden md:block border-t border-border py-4 text-center text-sm text-muted-foreground",
								children: [
									"No exams this week — use ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Add routine"
									}),
									" and they'll appear here."
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl p-5 text-primary-foreground bg-gradient-to-br from-primary to-primary/70 shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-widest opacity-80",
							children: "Next exam"
						}), nextExam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xl font-bold mt-1",
								children: nextExam.subject
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm opacity-90 flex items-center gap-1.5 mt-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
									fromIso(nextExam.date).toLocaleDateString(void 0, {
										weekday: "long",
										day: "numeric",
										month: "short"
									}),
									" · ",
									fmt12(nextExam.time)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block mt-3 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold",
								children: daysFromNow(nextExam.date)
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-sm opacity-90",
							children: "Nothing scheduled yet."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "rounded-2xl shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display font-bold mb-3 flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-primary" }),
									"Termtest schedule",
									(listQ.data?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-auto text-xs font-medium text-muted-foreground",
										children: listQ.data.length
									})
								]
							}), listQ.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive",
								children: ["Couldn't load routines: ", listQ.error.message]
							}) : listQ.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-muted-foreground flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), "Loading…"]
							}) : (listQ.data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground",
								children: [
									"No routines yet.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Tap “Add routine” to create one."
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-3",
								children: listQ.data?.map((r) => {
									const canEdit = r.department_id === p?.profile?.department_id || p?.isAdmin;
									const rows = (r.payload ?? []).slice().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
									const from = r.start_date ?? rows[0]?.date;
									const to = r.end_date ?? rows[rows.length - 1]?.date;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-xl border border-border bg-muted/40 p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "min-w-0 flex-1 text-left",
													onClick: () => from && jumpTo(from),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-display text-sm font-bold truncate",
														children: r.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[11px] text-muted-foreground",
														children: [
															from ?? "—",
															" → ",
															to ?? "—",
															" · ",
															rows.length,
															" exam",
															rows.length === 1 ? "" : "s"
														]
													})]
												}), canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													className: "h-7 w-7 text-destructive hover:bg-destructive/10",
													onClick: () => del.mutate(r.id),
													"aria-label": "Delete routine",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
												})]
											}),
											r.document_path && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/15",
												onClick: async () => {
													const { data, error } = await supabase.storage.from("exam-docs").createSignedUrl(r.document_path, 60);
													if (error) return toast.error(error.message);
													window.open(data.signedUrl, "_blank");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: r.document_name ?? "Routine document"
												})]
											}),
											rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2.5 space-y-1.5",
												children: rows.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 rounded-lg bg-card px-2.5 py-1.5 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `h-2 w-2 rounded-full shrink-0 ${hueOf(e.subject).dot}` }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "flex-1 truncate font-medium",
															children: e.subject
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-muted-foreground whitespace-nowrap",
															children: [
																fmtDate(fromIso(e.date)),
																" · ",
																fmt12(e.time)
															]
														})
													]
												}, i))
											})
										]
									}, r.id);
								})
							})]
						})
					})]
				})]
			})]
		})
	});
}
var QUICK_TITLES = [
	"Term Test",
	"Midterm",
	"Final Exam",
	"Class Test"
];
function AddRoutineForm({ onDone }) {
	const { data: p } = useProfile();
	const [title, setTitle] = (0, import_react.useState)("");
	const [start, setStart] = (0, import_react.useState)("");
	const [end, setEnd] = (0, import_react.useState)("");
	const [rows, setRows] = (0, import_react.useState)([{
		subject: "",
		date: toIso(addDays(/* @__PURE__ */ new Date(), 1)),
		time: "10:00"
	}]);
	const [file, setFile] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const filled = rows.filter((r) => r.subject || r.date);
	const valid = title.trim().length > 0 && filled.length > 0 && filled.every((r) => r.subject.trim() && r.date && r.time);
	const dates = filled.map((r) => r.date).filter(Boolean).sort();
	const setRow = (i, patch) => setRows((r) => r.map((x, j) => j === i ? {
		...x,
		...patch
	} : x));
	const addRow = () => setRows((r) => {
		const last = r[r.length - 1];
		return [...r, {
			subject: "",
			date: last?.date ? toIso(addDays(fromIso(last.date), 1)) : "",
			time: last?.time || "10:00"
		}];
	});
	async function submit(e) {
		e.preventDefault();
		if (!p?.profile || !valid) return;
		setBusy(true);
		try {
			const payload = rows.filter((r) => r.subject);
			let document_path = null;
			if (file) {
				const ext = file.name.split(".").pop();
				document_path = `${p.profile.user_id}/${crypto.randomUUID()}.${ext}`;
				const { error: upErr } = await supabase.storage.from("exam-docs").upload(document_path, file);
				if (upErr) throw upErr;
			}
			const { error } = await supabase.from("exam_routines").insert({
				uploader_id: p.profile.user_id,
				university_id: p.profile.university_id,
				college_id: p.profile.college_id,
				department_id: p.profile.department_id,
				semester_id: p.profile.semester_id,
				title,
				start_date: start || dates[0] || null,
				end_date: end || dates[dates.length - 1] || null,
				payload,
				document_path,
				document_name: file?.name ?? null
			});
			if (error) throw error;
			toast.success("Saved — exams added to your calendar");
			onDone(dates[0]);
		} catch (err) {
			toast.error(err.message);
		} finally {
			setBusy(false);
		}
	}
	const Step = ({ n, children, hint }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 mb-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[11px] font-bold text-primary",
				children: n
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "font-semibold",
				children
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-auto text-xs text-muted-foreground",
				children: hint
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "flex min-h-0 flex-1 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-5 overflow-y-auto px-5 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						n: 1,
						children: "What is this routine called?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						required: true,
						autoFocus: true,
						placeholder: "Mid-sem exams",
						className: "h-11 rounded-xl bg-muted/40"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: QUICK_TITLES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTitle(t),
							className: `rounded-full border px-3 py-1 text-xs font-medium transition-colors ${title === t ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`,
							children: t
						}, t))
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						n: 2,
						hint: "subject · date · time",
						children: "Add your exams"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/40 p-3 sm:grid-cols-[1fr_150px_110px_auto] sm:items-center sm:border-0 sm:bg-transparent sm:p-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "col-span-2 sm:col-span-1 h-10 rounded-lg bg-card pr-10 sm:pr-3",
									placeholder: "Subject",
									value: row.subject,
									autoFocus: i > 0,
									onChange: (e) => setRow(i, { subject: e.target.value }),
									onKeyDown: (e) => {
										if (e.key === "Enter") {
											e.preventDefault();
											if (i === rows.length - 1 && row.subject.trim()) addRow();
										}
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10 rounded-lg bg-card",
									type: "date",
									value: row.date,
									onChange: (e) => setRow(i, { date: e.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10 rounded-lg bg-card",
									type: "time",
									value: row.time,
									onChange: (e) => setRow(i, { time: e.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "icon",
									variant: "ghost",
									className: "absolute right-2 top-2 h-9 w-9 text-muted-foreground hover:text-destructive sm:static",
									"aria-label": "Remove exam",
									onClick: () => setRows((r) => r.length > 1 ? r.filter((_, j) => j !== i) : [{
										subject: "",
										date: "",
										time: "10:00"
									}]),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})
							]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: addRow,
						className: "mt-2.5 w-full rounded-xl border-dashed text-primary hover:bg-primary/5 hover:text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), "Add another exam"]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
					n: 3,
					hint: "optional",
					children: "Routine document"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 p-3 transition-colors hover:border-primary hover:bg-primary/5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "block truncate text-sm",
								children: file ? file.name : "Upload PDF or image"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
								className: "text-muted-foreground",
								children: file ? `${(file.size / 1024).toFixed(0)} KB · tap to replace` : "Max 10 MB"
							})]
						}),
						file && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "icon",
							variant: "ghost",
							className: "h-8 w-8 text-muted-foreground hover:text-destructive",
							"aria-label": "Remove file",
							onClick: (e) => {
								e.preventDefault();
								setFile(null);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							hidden: true,
							accept: ".pdf,image/*",
							onChange: (e) => {
								const f = e.target.files?.[0] ?? null;
								e.target.value = "";
								if (f && f.size > 10 * 1024 * 1024) return toast.error("File must be under 10 MB");
								setFile(f);
							}
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						n: 4,
						hint: "optional",
						children: "Routine period"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs text-muted-foreground",
							children: "Start"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-10 rounded-lg bg-muted/40",
							type: "date",
							value: start,
							onChange: (e) => setStart(e.target.value)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs text-muted-foreground",
							children: "End"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-10 rounded-lg bg-muted/40",
							type: "date",
							value: end,
							onChange: (e) => setEnd(e.target.value)
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-muted-foreground",
						children: "Leave empty and we'll use your first and last exam dates."
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 border-t border-border bg-card px-5 py-3.5 max-sm:pb-[max(0.875rem,env(safe-area-inset-bottom))]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden min-w-0 flex-1 text-sm text-muted-foreground sm:block",
				children: dates.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
						className: "text-foreground",
						children: [
							filled.length,
							" exam",
							filled.length > 1 ? "s" : ""
						]
					}),
					" · ",
					fmtDate(fromIso(dates[0])),
					dates.length > 1 && dates[0] !== dates[dates.length - 1] ? ` → ${fmtDate(fromIso(dates[dates.length - 1]))}` : ""
				] }) : "Add at least one exam"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy || !valid,
				className: "h-11 rounded-xl px-6 font-semibold max-sm:flex-1",
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Save routine"]
			})]
		})]
	});
}
function startOfWeek(d) {
	const x = new Date(d);
	const day = x.getDay();
	const diff = (day === 0 ? -6 : 1) - day;
	x.setDate(x.getDate() + diff);
	x.setHours(0, 0, 0, 0);
	return x;
}
function addDays(d, n) {
	const x = new Date(d);
	x.setDate(x.getDate() + n);
	return x;
}
function isSameDay(a, b) {
	return a.toDateString() === b.toDateString();
}
function fmtDay(d) {
	return d.toLocaleDateString(void 0, { weekday: "short" });
}
function fmtDate(d) {
	return d.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	});
}
function fmtMonth(d) {
	return d.toLocaleDateString(void 0, {
		month: "long",
		year: "numeric"
	});
}
function toIso(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function fromIso(s) {
	const [y, m, d] = s.split("-").map(Number);
	return new Date(y, m - 1, d);
}
function parseHour(t) {
	const m = /(\d{1,2}):/.exec(t);
	return m ? parseInt(m[1], 10) : 9;
}
function fmtHour(h) {
	return `${h % 12 || 12} ${h >= 12 ? "PM" : "AM"}`;
}
function fmt12(t) {
	const m = /(\d{1,2}):(\d{2})/.exec(t);
	if (!m) return t;
	const h = parseInt(m[1], 10);
	return `${h % 12 || 12}:${m[2]} ${h >= 12 ? "PM" : "AM"}`;
}
function daysFromNow(dateIso) {
	const n = Math.round((fromIso(dateIso).getTime() - fromIso(toIso(/* @__PURE__ */ new Date())).getTime()) / 864e5);
	return n <= 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`;
}
//#endregion
export { ExamRoutinePage as component };
