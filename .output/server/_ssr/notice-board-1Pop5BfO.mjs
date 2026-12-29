import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, E as Search, Ht as CalendarDays, M as Pencil, Ot as ClipboardCheck, W as LoaderCircle, Xt as Banknote, Yt as Bell, _t as ExternalLink, g as Sun, ht as Eye, it as GraduationCap, l as Upload, p as Trash2, q as Link2, r as Users, t as X, w as Share2, z as Megaphone, zt as Check } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notice-board-1Pop5BfO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"General",
	"Exam",
	"Class",
	"Fees",
	"Holiday"
];
function CategoryIcon({ category, className = "h-4 w-4" }) {
	switch (category) {
		case "Exam": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className });
		case "Class": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className });
		case "Fees": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className });
		case "Holiday": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className });
	}
}
function categoryClass(category) {
	switch (category) {
		case "Exam": return "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300";
		case "Class": return "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300";
		case "Fees": return "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300";
		case "Holiday": return "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
		default: return "bg-primary/10 text-primary";
	}
}
function categoryText(category) {
	switch (category) {
		case "Exam": return "text-rose-600 dark:text-rose-300";
		case "Class": return "text-violet-600 dark:text-violet-300";
		case "Fees": return "text-amber-700 dark:text-amber-300";
		case "Holiday": return "text-emerald-600 dark:text-emerald-300";
		default: return "text-primary";
	}
}
function fileInfo(url) {
	let name = "Attachment";
	let host = "";
	try {
		const parsed = new URL(url);
		host = parsed.hostname.replace(/^www\./, "");
		const last = parsed.pathname.split("/").filter(Boolean).pop();
		if (last) name = decodeURIComponent(last).replace(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-/i, "");
	} catch {}
	const match = name.match(/\.([a-z0-9]{2,5})$/i);
	return {
		name: match ? name : host || name,
		ext: match ? match[1].toUpperCase() : "LINK"
	};
}
function formatBytes(bytes) {
	if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function FileBadge({ ext, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold tracking-wide ${className}`,
		children: ext.slice(0, 4)
	});
}
function AttachmentTile({ url, category }) {
	const file = fileInfo(url);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: url,
		target: "_blank",
		rel: "noreferrer",
		className: "group/file flex items-center gap-3 rounded-2xl border bg-muted/40 p-2.5 transition hover:border-primary/40 hover:bg-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBadge, {
				ext: file.ext,
				className: categoryClass(category)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "truncate text-sm font-semibold",
					children: file.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: "Attached document"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex h-10 items-center gap-1.5 rounded-xl border bg-card px-3 text-xs font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), "View"]
			})
		]
	});
}
function StepLabel({ step, htmlFor, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-2.5 flex items-center gap-2.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-extrabold text-primary",
				children: step
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor,
				className: "text-sm font-bold",
				children
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-auto text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
function formatDate(date) {
	return new Date(date).toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function createWhatsAppMessage(notice) {
	const title = notice.title || "Your Notice Title";
	const description = notice.description || "Notice details will appear here.";
	return [
		"📢 *CampOne Official Notice*",
		"",
		`*${title}*`,
		"",
		description,
		"",
		`📌 Category: ${notice.category}`,
		`📅 Published: ${formatDate(notice.created_at)}`,
		notice.attachment_url ? `📎 Attachment: ${notice.attachment_url}` : "",
		"",
		"Please check CampOne for complete details.",
		"",
		"— Department Office",
		"🎓 CampOne"
	].filter(Boolean).join("\n");
}
function openWhatsApp(notice) {
	const message = createWhatsAppMessage(notice);
	const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
	if (!window.open(url, "_blank", "noopener,noreferrer")) window.location.href = url;
}
function NoticeBoard() {
	const { data: profileData, isLoading: profileLoading } = useProfile();
	const queryClient = useQueryClient();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("All");
	const [search, setSearch] = (0, import_react.useState)("");
	const [showForm, setShowForm] = (0, import_react.useState)(false);
	const [editingNotice, setEditingNotice] = (0, import_react.useState)(null);
	const [deleteNotice, setDeleteNotice] = (0, import_react.useState)(null);
	const userId = profileData?.profile?.user_id ?? null;
	const departmentId = profileData?.profile?.department_id ?? null;
	const departmentName = profileData?.department?.name ?? "Your Department";
	const canManageNotices = (0, import_react.useMemo)(() => {
		const allowedRoles = /* @__PURE__ */ new Set([
			"admin",
			"university_admin",
			"college_admin",
			"dept_moderator"
		]);
		return [...profileData?.roles ?? [], ...(profileData?.scopedRoles ?? []).map((item) => item.role)].map((role) => String(role).toLowerCase()).some((role) => allowedRoles.has(role));
	}, [profileData]);
	const noticesQuery = useQuery({
		queryKey: ["department-notices", departmentId],
		enabled: !!departmentId,
		queryFn: async () => {
			const { data, error } = await supabase.from("notices").select(`
          id,
          title,
          description,
          category,
          department_id,
          created_by,
          attachment_url,
          created_at,
          updated_at,
          is_active
        `).eq("department_id", departmentId).eq("is_active", true).order("created_at", { ascending: false });
			if (error) {
				console.error("Notice loading error:", error);
				throw error;
			}
			return data ?? [];
		}
	});
	const createNoticeMutation = useMutation({
		mutationFn: async (notice) => {
			if (!userId) throw new Error("User is not logged in.");
			if (!departmentId) throw new Error("Your profile does not have a department assigned.");
			const { error } = await supabase.from("notices").insert({
				title: notice.title,
				description: notice.description || null,
				category: notice.category,
				department_id: departmentId,
				created_by: userId,
				attachment_url: notice.attachment_url || null,
				is_active: true
			}).select("id").single();
			if (error) throw error;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["department-notices", departmentId] });
			setShowForm(false);
		}
	});
	const updateNoticeMutation = useMutation({
		mutationFn: async (notice) => {
			const { data, error } = await supabase.from("notices").update({
				title: notice.title,
				description: notice.description || null,
				category: notice.category,
				attachment_url: notice.attachment_url || null,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", notice.id).eq("department_id", departmentId).select("id").maybeSingle();
			if (error) throw error;
			if (!data) throw new Error("Notice was not updated. Check that the notice belongs to your department and that you have permission to edit it.");
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["department-notices", departmentId] });
			setEditingNotice(null);
			setShowForm(false);
		}
	});
	const deleteNoticeMutation = useMutation({
		mutationFn: async (id) => {
			const { data, error } = await supabase.from("notices").update({
				is_active: false,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", id).eq("department_id", departmentId).eq("is_active", true).select("id").maybeSingle();
			if (error) throw error;
			if (!data) throw new Error("Notice was not deleted. Check that it belongs to your department and that you have permission to delete it.");
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["department-notices", departmentId] });
			setDeleteNotice(null);
		}
	});
	const notices = noticesQuery.data ?? [];
	const filteredNotices = (0, import_react.useMemo)(() => {
		const query = search.trim().toLowerCase();
		return notices.filter((notice) => {
			const matchesCategory = activeCategory === "All" || notice.category === activeCategory;
			const matchesSearch = !query || notice.title.toLowerCase().includes(query) || (notice.description ?? "").toLowerCase().includes(query);
			return matchesCategory && matchesSearch;
		});
	}, [
		notices,
		activeCategory,
		search
	]);
	if (profileLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Notice Board",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-[60vh] items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }), "Loading Notice Board..."]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Notice Board",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl space-y-6 p-4 pb-28 sm:p-6 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex w-fit items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary" }), "YOUR DEPARTMENT"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl font-extrabold leading-none tracking-tight md:text-5xl",
								children: "Notice Board"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base",
								children: "Everything your department needs to know — official notices from the department office."
							})
						] }), canManageNotices && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setEditingNotice(null);
								setShowForm(true);
							},
							className: "hidden h-12 items-center justify-center gap-2.5 rounded-2xl bg-primary pl-3.5 pr-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 active:scale-[0.98] sm:inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-6 w-6 items-center justify-center rounded-full bg-white/20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
							}), "Add Notice"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "rounded-3xl border bg-card p-4 shadow-sm sm:p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate font-bold sm:text-[17px]",
										children: departmentName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-sm text-muted-foreground",
										children: "Notices are visible to students of this department."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), "Department Notices"]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: search,
							onChange: (event) => setSearch(event.target.value),
							placeholder: "Search notices by title or keyword...",
							className: "h-12 w-full rounded-2xl border bg-card pl-12 pr-4 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveCategory("All"),
							className: `h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition sm:h-10 ${activeCategory === "All" ? "border-primary bg-primary text-primary-foreground shadow-sm" : "bg-card hover:bg-muted"}`,
							children: "All"
						}), categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveCategory(category),
							className: `inline-flex h-11 shrink-0 items-center gap-2 rounded-full border pl-3.5 pr-4 text-sm font-semibold transition sm:h-10 ${activeCategory === category ? "border-primary bg-primary text-primary-foreground shadow-sm" : "bg-card hover:bg-muted"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: activeCategory === category ? "" : categoryText(category),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { category })
							}), category]
						}, category))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: "Latest Notices"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								filteredNotices.length,
								" notice",
								filteredNotices.length !== 1 ? "s" : ""
							]
						})]
					}),
					noticesQuery.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-h-[260px] items-center justify-center rounded-3xl border bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }), "Loading notices..."]
						})
					}),
					noticesQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300",
						children: ["Unable to load notices.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-xs",
							children: "Please check your Supabase connection and permissions."
						})]
					}),
					!noticesQuery.isLoading && !noticesQuery.isError && filteredNotices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-2 md:gap-5",
						children: filteredNotices.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col gap-4 rounded-3xl border bg-card p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md md:p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 text-xs font-bold ${categoryClass(notice.category)}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { category: notice.category }), notice.category]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), formatDate(notice.created_at)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl font-bold leading-snug tracking-tight",
										children: notice.title
									}), notice.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground",
										children: notice.description
									})]
								}),
								notice.attachment_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttachmentTile, {
									url: notice.attachment_url,
									category: notice.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openWhatsApp(notice),
										className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground sm:h-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }), "WhatsApp"]
									}), canManageNotices && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setEditingNotice(notice);
												setShowForm(true);
											},
											className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition hover:bg-muted sm:h-10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" }), "Edit"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDeleteNotice(notice),
											className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-50 px-3.5 text-sm font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25 sm:h-10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), "Delete"]
										})]
									})]
								})
							]
						}, notice.id))
					}),
					!noticesQuery.isLoading && !noticesQuery.isError && filteredNotices.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-h-[300px] flex-col items-center justify-center rounded-3xl border-2 border-dashed bg-card/50 p-8 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-7 w-7" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 font-display text-xl font-bold",
								children: "No notices found"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 max-w-md text-sm text-muted-foreground",
								children: search ? "No notices match your search." : "Your department has not published any notices yet."
							}),
							canManageNotices && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setEditingNotice(null);
									setShowForm(true);
								},
								className: "mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Add First Notice"]
							})
						]
					})
				]
			}),
			canManageNotices && !showForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					setEditingNotice(null);
					setShowForm(true);
				},
				className: "fixed bottom-5 right-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-primary pl-4 pr-5 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/30 transition active:scale-95 sm:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-5 w-5" }), "Add Notice"]
			}),
			showForm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticeForm, {
				notice: editingNotice,
				userId,
				isSaving: createNoticeMutation.isPending || updateNoticeMutation.isPending,
				error: createNoticeMutation.error || updateNoticeMutation.error,
				onClose: () => {
					setShowForm(false);
					setEditingNotice(null);
				},
				onSubmit: (form) => {
					if (editingNotice) updateNoticeMutation.mutate({
						id: editingNotice.id,
						...form
					});
					else createNoticeMutation.mutate(form);
				}
			}),
			deleteNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md space-y-5 rounded-3xl border bg-background p-6 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-6 w-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close",
								onClick: () => setDeleteNotice(null),
								className: "flex h-10 w-10 items-center justify-center rounded-full border text-muted-foreground transition hover:bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-extrabold tracking-tight",
								children: "Delete this notice?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground",
								children: "Are you sure you want to delete this notice? It will be removed for everyone in the department."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl border bg-muted/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold",
								children: deleteNotice.title
							}), deleteNotice.attachment_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBadge, {
									ext: fileInfo(deleteNotice.attachment_url).ext,
									className: `!h-9 !w-9 ${categoryClass(deleteNotice.category)}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate font-semibold",
										children: fileInfo(deleteNotice.attachment_url).name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-red-600 dark:text-red-300",
										children: "The attached document will no longer be shown"
									})]
								})]
							})]
						}),
						deleteNoticeMutation.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-500/10 dark:text-red-300",
							children: deleteNoticeMutation.error instanceof Error ? deleteNoticeMutation.error.message : "Unable to delete notice."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleteNotice(null),
								className: "h-12 flex-1 rounded-2xl border text-sm font-semibold transition hover:bg-muted",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: deleteNoticeMutation.isPending,
								onClick: () => deleteNoticeMutation.mutate(deleteNotice.id),
								className: "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-red-600 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50",
								children: [deleteNoticeMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), "Yes, delete"]
							})]
						})
					]
				})
			})
		]
	});
}
function NoticeForm({ notice, userId, isSaving, error, onClose, onSubmit }) {
	const [title, setTitle] = (0, import_react.useState)(notice?.title ?? "");
	const [description, setDescription] = (0, import_react.useState)(notice?.description ?? "");
	const [category, setCategory] = (0, import_react.useState)(notice?.category ?? "General");
	const [attachmentUrl, setAttachmentUrl] = (0, import_react.useState)(notice?.attachment_url ?? "");
	const [attachmentFile, setAttachmentFile] = (0, import_react.useState)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [uploadSuccess, setUploadSuccess] = (0, import_react.useState)(false);
	const canSubmit = title.trim().length > 0 && !isSaving && !uploading;
	const errorMessage = error instanceof Error ? error.message : error ? "Unable to save notice." : null;
	async function handleFileChange(event) {
		const file = event.target.files?.[0] ?? null;
		setAttachmentFile(file);
		setUploadError(null);
		setUploadSuccess(false);
		if (!file) return;
		if (file.size > 10 * 1024 * 1024) {
			setUploadError("File is too large. Please upload a file up to 10 MB.");
			setAttachmentFile(null);
			event.target.value = "";
			return;
		}
		if (!userId) {
			setUploadError("You are not logged in. Please sign in again and try uploading.");
			return;
		}
		setUploading(true);
		try {
			const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
			if (sessionError) throw sessionError;
			if (!sessionData.session?.user?.id) throw new Error("Your Supabase session has expired. Please sign in again.");
			const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
			const filePath = `${sessionData.session.user.id}/${crypto.randomUUID()}-${safeName}`;
			const { error: storageError } = await supabase.storage.from("department-notices").upload(filePath, file, {
				cacheControl: "3600",
				upsert: false,
				contentType: file.type || "application/octet-stream"
			});
			if (storageError) throw new Error(`Storage upload failed: ${storageError.message}`);
			const { data: publicUrlData } = supabase.storage.from("department-notices").getPublicUrl(filePath);
			const publicUrl = publicUrlData?.publicUrl;
			if (!publicUrl) throw new Error("The file uploaded, but Supabase did not return a file URL.");
			setAttachmentUrl(publicUrl);
			setUploadSuccess(true);
		} catch (uploadFailure) {
			console.error("Notice attachment upload failed:", uploadFailure);
			setUploadError(uploadFailure instanceof Error ? uploadFailure.message : "Unable to upload the attachment.");
			setAttachmentUrl(notice?.attachment_url ?? "");
			setAttachmentFile(null);
			event.target.value = "";
		} finally {
			setUploading(false);
		}
	}
	function handleSubmit(event) {
		event.preventDefault();
		if (!canSubmit) return;
		if (attachmentFile && !attachmentUrl) {
			setUploadError("Please wait for the file upload to finish before publishing.");
			return;
		}
		onSubmit({
			title: title.trim(),
			description: description.trim(),
			category,
			attachment_url: attachmentUrl.trim()
		});
	}
	const [inputKey, setInputKey] = (0, import_react.useState)(0);
	function clearAttachment() {
		setAttachmentFile(null);
		setAttachmentUrl("");
		setUploadSuccess(false);
		setUploadError(null);
		setInputKey((key) => key + 1);
	}
	const currentFile = attachmentUrl && !attachmentFile ? fileInfo(attachmentUrl) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border bg-background shadow-2xl sm:max-h-[calc(100vh-2rem)] sm:rounded-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4 px-5 pb-4 pt-5 sm:px-7 sm:pt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold uppercase tracking-[0.18em] text-primary",
						children: notice ? "Edit notice" : "New notice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1.5 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl",
						children: notice ? "Edit Notice" : "Create Notice"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-muted-foreground",
						children: "Share an update with your department. It takes less than a minute."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close",
					onClick: onClose,
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition hover:bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "flex min-h-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 flex-1 space-y-6 overflow-y-auto px-5 pb-6 pt-1 sm:px-7",
					children: [
						(errorMessage || uploadError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold",
								children: uploadError ? "Attachment error" : "Notice error"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1",
								children: uploadError ?? errorMessage
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
							step: 1,
							hint: "Helps students find it faster",
							children: "What is this notice about?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2.5 sm:grid-cols-5",
							children: categories.map((item) => {
								const selected = category === item;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCategory(item),
									"aria-pressed": selected,
									className: `relative flex flex-col items-center gap-2 rounded-2xl border-2 px-2 pb-3 pt-3.5 text-sm font-bold transition ${selected ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted"}`,
									children: [
										selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-1.5 top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-primary-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "h-3 w-3",
												strokeWidth: 3.5
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `flex h-10 w-10 items-center justify-center rounded-xl ${categoryClass(item)}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
												category: item,
												className: "h-5 w-5"
											})
										}),
										item
									]
								}, item);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
								step: 2,
								htmlFor: "notice-title",
								children: "Give it a clear title"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "notice-title",
								value: title,
								maxLength: 80,
								onChange: (event) => setTitle(event.target.value),
								placeholder: "e.g. Mid-semester exam routine",
								className: "h-12 w-full rounded-2xl border bg-background px-4 text-base font-medium outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex justify-between gap-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Short and specific works best." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [title.length, " / 80"] })]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
								step: 3,
								htmlFor: "notice-details",
								children: "Write the details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "notice-details",
								value: description,
								maxLength: 1e3,
								onChange: (event) => setDescription(event.target.value),
								placeholder: "Tell students what, when and where...",
								rows: 4,
								className: "w-full resize-none rounded-2xl border bg-background p-4 text-sm leading-relaxed outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex justify-between gap-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Include what, when and where." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [description.length, " / 1000"] })]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
							step: 4,
							hint: "Optional",
							children: "Attach a document"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `relative flex items-center gap-4 rounded-2xl border-2 border-dashed bg-muted/40 p-4 transition hover:border-primary/50 hover:bg-primary/5 ${uploading || isSaving ? "pointer-events-none opacity-60" : "cursor-pointer"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: ".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt",
											onChange: handleFileChange,
											disabled: uploading || isSaving,
											"aria-label": "Upload PDF or file",
											className: "absolute inset-0 h-full w-full cursor-pointer opacity-0"
										}, inputKey),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block text-sm font-semibold",
												children: [
													"Drag & drop a file here, or",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-primary underline",
														children: "browse"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block text-xs text-muted-foreground",
												children: "PDF, image, Word, Excel, PowerPoint or text · up to 10 MB"
											})]
										})
									]
								}),
								attachmentFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-2xl border bg-card p-2.5 pr-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBadge, {
											ext: attachmentFile.name.includes(".") ? attachmentFile.name.split(".").pop().toUpperCase() : "FILE",
											className: "bg-primary/10 text-primary"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate text-sm font-semibold",
															children: attachmentFile.name
														}),
														uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 shrink-0 animate-spin text-primary" }),
														!uploading && uploadSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																className: "h-3.5 w-3.5",
																strokeWidth: 3
															}), "Uploaded"]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-full rounded-full ${uploading ? "w-2/3 animate-pulse bg-primary" : uploadSuccess ? "w-full bg-emerald-500" : "w-0"}` })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 text-xs text-muted-foreground",
													children: uploading ? "Uploading attachment to CampOne storage..." : formatBytes(attachmentFile.size)
												})
											]
										}),
										!uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: clearAttachment,
											className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-red-50 px-3 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), "Remove"]
										})
									]
								}),
								!uploading && uploadSuccess && attachmentUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: attachmentUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), "Open uploaded file"]
								}),
								currentFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-2xl border bg-card p-2.5 pr-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBadge, {
											ext: currentFile.ext,
											className: "bg-primary/10 text-primary"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "truncate text-sm font-semibold",
												children: currentFile.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: attachmentUrl,
												target: "_blank",
												rel: "noreferrer",
												className: "inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" }), "View current attachment"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: clearAttachment,
											className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-red-50 px-3 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), "Remove"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "notice-attachment-url",
									className: "mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), "Or paste a link to a public document"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "notice-attachment-url",
									value: attachmentUrl,
									onChange: (event) => {
										setAttachmentUrl(event.target.value);
										setUploadSuccess(false);
									},
									placeholder: "https://...",
									className: "h-11 w-full rounded-xl border bg-background px-3.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
								})] })
							]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 border-t bg-muted/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }), "Visible to students of your department"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "h-12 flex-1 rounded-2xl border px-5 text-sm font-semibold transition hover:bg-muted sm:flex-none",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: !canSubmit,
							className: "inline-flex h-12 flex-[2] items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none",
							children: [isSaving || uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), uploading ? "Uploading..." : notice ? "Save Changes" : "Publish Notice"]
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
export { NoticeBoard as component };
