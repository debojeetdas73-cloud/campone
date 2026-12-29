import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, At as CircleX, M as Pencil, Mt as CircleMinus, Nt as CircleCheck, W as LoaderCircle, en as ArrowUp, m as Target, p as Trash2, qt as BookOpen, zt as Check } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, u as DialogDescription, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attendance-igwjbAAz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TONE = {
	ok: {
		chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
		ring: "text-emerald-500 dark:text-emerald-400",
		bar: "bg-emerald-500 dark:bg-emerald-400"
	},
	warn: {
		chip: "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300",
		ring: "text-amber-500 dark:text-amber-400",
		bar: "bg-amber-500 dark:bg-amber-400"
	},
	bad: {
		chip: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
		ring: "text-rose-500 dark:text-rose-400",
		bar: "bg-rose-500 dark:bg-rose-400"
	},
	idle: {
		chip: "bg-secondary text-muted-foreground",
		ring: "text-muted-foreground",
		bar: "bg-muted-foreground"
	}
};
var TILES = [
	"bg-indigo-100 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300",
	"bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300",
	"bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300",
	"bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-400/15 dark:text-fuchsia-300",
	"bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
	"bg-lime-100 text-lime-800 dark:bg-lime-400/15 dark:text-lime-300"
];
function tileFor(name) {
	let h = 0;
	for (const ch of name) h = h * 31 + ch.charCodeAt(0) >>> 0;
	return TILES[h % TILES.length];
}
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return (parts[0][0] + parts[1][0]).toUpperCase();
}
function Ring({ pct, size, stroke, className, trackClassName, children }) {
	const r = 50 - stroke / 2;
	const c = 2 * Math.PI * r;
	const dash = Math.max(0, Math.min(100, pct)) / 100 * c;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative shrink-0",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 100 100",
			width: size,
			height: size,
			className: "-rotate-90",
			fill: "none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r,
				stroke: "currentColor",
				strokeWidth: stroke,
				className: trackClassName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r,
				stroke: "currentColor",
				strokeWidth: stroke,
				strokeLinecap: "round",
				strokeDasharray: `${dash} ${c}`,
				className: `${className} transition-all duration-500`
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 flex items-center justify-center",
			children
		})]
	});
}
function AttendancePage() {
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const subjectsQ = useQuery({
		queryKey: ["att-subjects"],
		queryFn: async () => {
			const { data, error } = await supabase.from("attendance_subjects").select("id, name, code, target_percent").order("name");
			if (error) throw error;
			return data ?? [];
		}
	});
	const recordsQ = useQuery({
		queryKey: ["att-records"],
		queryFn: async () => {
			const { data, error } = await supabase.from("attendance_records").select("id, subject_id, date, status, note").order("date", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const delSubj = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("attendance_subjects").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Deleted");
			qc.invalidateQueries({ queryKey: ["att-subjects"] });
			qc.invalidateQueries({ queryKey: ["att-records"] });
		}
	});
	const overall = computeOverall(subjectsQ.data ?? [], recordsQ.data ?? []);
	const overallTone = overall.total === 0 ? "idle" : overall.pct >= overall.target ? "ok" : "bad";
	const diff = Math.abs(overall.pct - overall.target).toFixed(1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Attendance",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 max-w-6xl mx-auto space-y-6 md:space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl font-extrabold tracking-tight",
							children: "Attendance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Track classes per subject. No department — just add subjects and mark them."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: (o) => {
							setOpen(o);
							if (!o) setEditing(null);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "h-12 w-full sm:w-auto rounded-xl px-6 text-[15px] font-bold shadow-lg shadow-primary/25",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-[18px] w-[18px] mr-2",
									strokeWidth: 2.6
								}), "Add subject"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "gap-0 p-0 overflow-hidden rounded-3xl sm:max-w-md max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-w-full max-sm:w-full max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
								className: "flex-row items-center gap-4 space-y-0 border-b border-border p-6 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-6 w-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
										className: "font-display text-xl font-extrabold",
										children: editing ? "Edit subject" : "New subject"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
										className: "text-sm",
										children: editing ? "Update the name, code or target." : "Takes about 10 seconds. You can change it later."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectForm, {
								userId: p?.profile?.user_id ?? "",
								initial: editing,
								onDone: () => {
									setOpen(false);
									setEditing(null);
									qc.invalidateQueries({ queryKey: ["att-subjects"] });
								}
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "overflow-hidden rounded-3xl border-0 bg-indigo-900 text-white shadow-xl shadow-indigo-900/10 dark:border dark:border-indigo-400/20 dark:bg-indigo-950",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-5 lg:gap-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ring, {
								pct: overall.pct,
								size: 132,
								stroke: 11,
								className: "text-emerald-300",
								trackClassName: "text-white/15",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display text-3xl font-extrabold leading-none tracking-tight",
										children: [overall.pct.toFixed(1), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base",
											children: "%"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200",
										children: "Overall"
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-2 lg:max-w-xs",
								children: [
									overall.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${overallTone === "ok" ? "bg-emerald-400/20 text-emerald-200" : "bg-rose-400/20 text-rose-200"}`,
										children: [overallTone === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "h-3.5 w-3.5",
											strokeWidth: 3
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
											className: "h-3.5 w-3.5",
											strokeWidth: 3
										}), overallTone === "ok" ? `${diff}% above target` : `${diff}% below target`]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-xl font-extrabold leading-snug",
										children: overall.total === 0 ? "Mark a class to start" : overallTone === "ok" ? "You're on track" : "You're below your target"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-sm text-indigo-200",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-4 w-4" }),
											"Target: ",
											overall.target,
											"%"
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid flex-1 grid-cols-3 gap-3",
							children: [
								{
									n: overall.attended,
									l: "Attended"
								},
								{
									n: overall.missed,
									l: "Missed"
								},
								{
									n: overall.cancelled,
									l: "Cancelled"
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white/10 px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-2xl font-extrabold sm:text-3xl",
									children: s.n
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-indigo-200 sm:text-sm",
									children: s.l
								})]
							}, s.l))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-extrabold",
						children: "Your subjects"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted-foreground",
						children: [
							overall.attended,
							" / ",
							overall.total,
							" classes attended"
						]
					})]
				}),
				subjectsQ.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading…"]
				}) : subjectsQ.data?.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "rounded-3xl border-dashed",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "flex flex-col items-center gap-3 p-10 text-center text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-7 w-7" })
						}), "No subjects yet. Add one to start tracking."]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:gap-5 md:grid-cols-2",
					children: subjectsQ.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectCard, {
						subject: s,
						records: (recordsQ.data ?? []).filter((r) => r.subject_id === s.id),
						userId: p?.profile?.user_id ?? "",
						onEdit: () => {
							setEditing(s);
							setOpen(true);
						},
						onDelete: () => delSubj.mutate(s.id)
					}, s.id))
				})
			]
		})
	});
}
function computeOverall(subs, recs) {
	const held = recs.filter((r) => r.status !== "cancelled");
	const attended = held.filter((r) => r.status === "present").length;
	const total = held.length;
	return {
		attended,
		total,
		missed: total - attended,
		cancelled: recs.length - held.length,
		pct: total ? attended / total * 100 : 0,
		target: subs.length ? Math.round(subs.reduce((a, s) => a + s.target_percent, 0) / subs.length) : 75
	};
}
function SubjectCard({ subject, records, userId, onEdit, onDelete }) {
	const qc = useQueryClient();
	const held = records.filter((r) => r.status !== "cancelled");
	const attended = held.filter((r) => r.status === "present").length;
	const total = held.length;
	const pct = total ? attended / total * 100 : 0;
	const target = subject.target_percent;
	let advice = "";
	let tone = "idle";
	if (total === 0) advice = "Mark a class to start.";
	else if (pct >= target) {
		const canSkip = Math.floor((attended * 100 - target * total) / target);
		advice = canSkip > 0 ? `You can skip ${canSkip} more class${canSkip > 1 ? "es" : ""}.` : "Right on target.";
		tone = "ok";
	} else {
		const needed = Math.ceil((target * total - attended * 100) / (100 - target));
		advice = `Attend ${needed} more to reach ${target}%.`;
		tone = needed <= 2 ? "warn" : "bad";
	}
	const mark = useMutation({
		mutationFn: async (status) => {
			const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
			const { error } = await supabase.from("attendance_records").insert({
				subject_id: subject.id,
				user_id: userId,
				date: today,
				status
			});
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["att-records"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const delRec = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("attendance_records").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["att-records"] })
	});
	const t = TONE[tone];
	const recent = records.slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-3xl shadow-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-5 p-5 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold ${tileFor(subject.name)}`,
							children: initials(subject.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-display text-lg font-bold",
								children: subject.name
							}), subject.code && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: subject.code
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Edit subject",
								onClick: onEdit,
								className: "h-11 w-11 rounded-xl text-muted-foreground sm:h-9 sm:w-9",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Delete subject",
								onClick: onDelete,
								className: "h-11 w-11 rounded-xl text-destructive sm:h-9 sm:w-9",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ring, {
						pct,
						size: 76,
						stroke: 11,
						className: t.ring,
						trackClassName: "text-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-base font-extrabold",
							children: [pct.toFixed(0), "%"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									className: "font-display text-xl text-foreground",
									children: attended
								}),
								" of ",
								total,
								" classes attended"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${t.chip}`,
							children: [tone === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "h-3.5 w-3.5",
								strokeWidth: 3
							}) : tone === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
								className: "h-3.5 w-3.5",
								strokeWidth: 3
							}), advice]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-2.5 rounded-full bg-secondary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-full rounded-full transition-all ${t.bar}`,
							style: { width: `${Math.min(100, pct)}%` }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -top-1 h-[18px] w-0.5 rounded-full bg-foreground",
							style: { left: `${Math.min(100, target)}%` }
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted-foreground",
						children: [
							"Target ",
							target,
							"%"
						]
					})]
				}),
				recent.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
						children: "Recent classes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: recent.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							title: `${r.date} · ${r.status}`,
							className: `flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${r.status === "present" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" : r.status === "absent" ? "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300" : "border border-dashed border-border bg-secondary text-muted-foreground"}`,
							children: r.status === "present" ? "P" : r.status === "absent" ? "A" : "C"
						}, r.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
						children: "Mark today's class"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								disabled: mark.isPending,
								onClick: () => mark.mutate("present"),
								className: "h-12 rounded-xl bg-secondary/50 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mr-1.5 h-[18px] w-[18px] text-emerald-500" }), "Present"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								disabled: mark.isPending,
								onClick: () => mark.mutate("absent"),
								className: "h-12 rounded-xl bg-secondary/50 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "mr-1.5 h-[18px] w-[18px] text-rose-500" }), "Absent"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								disabled: mark.isPending,
								onClick: () => mark.mutate("cancelled"),
								className: "h-12 rounded-xl bg-secondary/50 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleMinus, { className: "mr-1.5 h-[18px] w-[18px] text-muted-foreground" }), "Cancel"]
							})
						]
					})]
				}),
				records.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "group text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "cursor-pointer text-xs font-semibold text-primary hover:underline",
						children: [
							"History (",
							records.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 max-h-48 divide-y divide-border overflow-y-auto rounded-2xl border border-border",
						children: records.slice(0, 30).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 p-2.5 pl-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs",
									children: r.date
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${r.status === "present" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" : r.status === "absent" ? "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300" : "bg-secondary text-muted-foreground"}`,
									children: r.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": "Delete record",
									className: "h-8 w-8 rounded-lg text-destructive",
									onClick: () => delRec.mutate(r.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								})
							]
						}, r.id))
					})]
				})
			]
		})
	});
}
var PRESETS = [
	60,
	65,
	70,
	75,
	80,
	85
];
function SubjectForm({ userId, initial, onDone }) {
	const [name, setName] = (0, import_react.useState)(initial?.name ?? "");
	const [code, setCode] = (0, import_react.useState)(initial?.code ?? "");
	const [target, setTarget] = (0, import_react.useState)(String(initial?.target_percent ?? 75));
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		if (!userId) return;
		setBusy(true);
		try {
			if (initial) {
				const { error } = await supabase.from("attendance_subjects").update({
					name,
					code: code || null,
					target_percent: parseInt(target, 10) || 75
				}).eq("id", initial.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("attendance_subjects").insert({
					user_id: userId,
					name,
					code: code || null,
					target_percent: parseInt(target, 10) || 75
				});
				if (error) throw error;
			}
			toast.success(initial ? "Updated" : "Added");
			onDone();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	const targetNum = parseInt(target, 10) || 75;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "subject-name",
						className: "font-bold",
						children: "Subject name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-bold text-muted-foreground",
						children: "Required"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "subject-name",
					className: "h-12 rounded-xl text-base",
					placeholder: "e.g. Data Structures",
					value: name,
					onChange: (e) => setName(e.target.value),
					required: true,
					autoFocus: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "subject-code",
							className: "font-bold",
							children: "Code"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-bold text-muted-foreground",
							children: "Optional"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "subject-code",
						className: "h-12 rounded-xl",
						placeholder: "CS201",
						value: code,
						onChange: (e) => setCode(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "subject-target",
						className: "font-bold",
						children: "Target %"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "subject-target",
						className: "h-12 rounded-xl",
						type: "number",
						min: 1,
						max: 100,
						value: target,
						onChange: (e) => setTarget(e.target.value)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold text-muted-foreground",
						children: "Quick pick"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-6 gap-1.5",
						children: PRESETS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTarget(String(v)),
							className: `h-11 rounded-xl border text-sm font-bold transition-colors ${targetNum === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/50 hover:bg-secondary"}`,
							children: v
						}, v))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: "Most colleges ask for 75%. We use this to tell you how many classes you can skip."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${tileFor(name || "Subject")}`,
						children: initials(name || "Subject")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-sm font-bold",
							children: name || "Your subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								code ? `${code} · ` : "",
								"Target ",
								targetNum,
								"%"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground",
						children: "Preview"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy || !name,
				className: "h-12 w-full rounded-xl text-[15px] font-bold shadow-lg shadow-primary/25",
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }), initial ? "Save changes" : "Add subject"]
			})
		]
	});
}
//#endregion
export { AttendancePage as component };
