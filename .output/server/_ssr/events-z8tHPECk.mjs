import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as cn, t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, B as MapPin, Ht as CalendarDays, J as Lightbulb, M as Pencil, W as LoaderCircle, _t as ExternalLink, p as Trash2, q as Link2, v as Sparkles, wt as Clock } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, u as DialogDescription, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { n as SignedImage, t as ImageUploader } from "./image-uploader-R7Qy9Tci.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/events-z8tHPECk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	{
		name: "Fest",
		dot: "bg-red-500",
		tag: "bg-red-500/10 text-red-600 dark:text-red-300"
	},
	{
		name: "Workshop",
		dot: "bg-blue-500",
		tag: "bg-blue-500/10 text-blue-600 dark:text-blue-300"
	},
	{
		name: "Meet-up",
		dot: "bg-emerald-500",
		tag: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
	},
	{
		name: "Talk",
		dot: "bg-purple-500",
		tag: "bg-purple-500/10 text-purple-600 dark:text-purple-300"
	},
	{
		name: "Sports",
		dot: "bg-orange-500",
		tag: "bg-orange-500/10 text-orange-600 dark:text-orange-300"
	},
	{
		name: "Other",
		dot: "bg-slate-500",
		tag: "bg-slate-500/10 text-slate-600 dark:text-slate-300"
	}
];
function EventCard({ e, actions, preview }) {
	const d = e.starts_at ? new Date(e.starts_at) : null;
	const validDate = d && !isNaN(d.getTime()) ? d : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("group flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all", !preview && "hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/30"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-primary/80 to-primary/30",
			children: [e.poster_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
				bucket: "event-posters",
				path: e.poster_url,
				className: "h-full w-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-full w-full place-items-center text-primary-foreground/90",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
					className: "h-10 w-10",
					strokeWidth: 1.5
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute left-3 top-3 min-w-[46px] rounded-xl bg-background px-2.5 py-1.5 text-center leading-none shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[10px] font-bold uppercase tracking-wider text-destructive",
					children: validDate ? validDate.toLocaleString(void 0, { month: "short" }) : "Date"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-0.5 font-display text-lg font-bold text-foreground",
					children: validDate ? validDate.getDate() : "--"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-2 p-4",
			children: [
				e.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("self-start rounded-full px-2.5 py-0.5 text-[11px] font-bold", CATEGORIES.find((c) => c.name === e.category)?.tag),
					children: e.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: cn("font-display text-base font-semibold leading-snug line-clamp-2", !e.title && "text-muted-foreground"),
						children: e.title || "Your event name"
					}), actions]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 text-[13px] text-muted-foreground",
					children: [(validDate || preview) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 shrink-0" }), validDate ? validDate.toLocaleString(void 0, {
							weekday: "short",
							day: "numeric",
							month: "short",
							hour: "numeric",
							minute: "2-digit"
						}) : "Date & time"]
					}), (e.location || preview) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 shrink-0" }), e.location || "Location"]
					})]
				}),
				e.about && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground line-clamp-3",
					children: e.about
				}),
				(e.registration_url || e.event_url) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex flex-wrap gap-2 pt-2",
					children: [e.registration_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: e.registration_url,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90",
						children: ["Register ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
					}), e.event_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: e.event_url,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-8 items-center gap-1.5 rounded-full border bg-secondary px-3.5 text-xs font-semibold text-secondary-foreground transition hover:bg-secondary/70",
						children: ["Event link ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
					})]
				})
			]
		})]
	});
}
function EventsPage() {
	const { data: prof } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)(null);
	const listQ = useQuery({
		queryKey: ["events"],
		queryFn: async () => {
			const { data, error } = await supabase.from("events").select("*").order("starts_at", {
				ascending: true,
				nullsFirst: false
			});
			if (error) throw error;
			return data ?? [];
		}
	});
	(0, import_react.useEffect)(() => {
		const ch = supabase.channel("events-live").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "events"
		}, () => qc.invalidateQueries({ queryKey: ["events"] })).subscribe();
		return () => {
			supabase.removeChannel(ch);
		};
	}, [qc]);
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("events").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Event removed");
			qc.invalidateQueries({ queryKey: ["events"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const currentUserId = prof?.profile?.user_id;
	const isAdmin = prof?.isAdmin ?? false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Events",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 p-4 pb-28 sm:p-6 md:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight md:text-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 text-primary" }), "Events"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Everything happening across your campus."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open: open || !!editing,
						onOpenChange: (o) => {
							if (!o) {
								setOpen(false);
								setEditing(null);
							}
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => setOpen(true),
								className: "max-md:hidden rounded-xl shadow-md shadow-primary/25",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "New event"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: cn("flex max-h-[90vh] w-full max-w-4xl flex-col gap-0 overflow-hidden rounded-3xl p-0", "max-sm:bottom-0 max-sm:top-auto max-sm:left-0 max-sm:h-[94vh] max-sm:max-h-[94vh] max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-3xl"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
								className: "space-y-0.5 border-b px-5 py-4 text-left sm:px-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "font-display text-lg font-bold",
									children: editing ? "Edit event" : "Create event"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
									className: "max-sm:hidden",
									children: "Fill in the details — students will see it exactly like the preview."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventForm, {
								existing: editing,
								onDone: () => {
									setOpen(false);
									setEditing(null);
									qc.invalidateQueries({ queryKey: ["events"] });
								}
							}, editing?.id ?? "new")]
						})]
					})]
				}),
				!!listQ.data?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
					children: [{ name: "All" }, ...CATEGORIES].map((c) => {
						const active = c.name === "All" && !filter || filter === c.name;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(c.name === "All" ? null : c.name),
							"aria-pressed": active,
							className: cn("h-8 shrink-0 rounded-full border bg-card px-3.5 text-[13px] font-semibold text-muted-foreground transition hover:text-foreground", active && "border-foreground bg-foreground text-background hover:text-background"),
							children: c.name
						}, c.name);
					})
				}),
				listQ.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 p-8 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading…"]
				}) : listQ.data?.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed bg-card px-6 py-14 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-2 grid h-20 w-20 -rotate-6 place-items-center rounded-3xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-9 w-9" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "No events yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-xs text-sm text-muted-foreground",
							children: "Be the first to post one — a fest, workshop or meet-up. It takes under a minute."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "mt-3 rounded-xl",
							onClick: () => setOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Create the first event"]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: listQ.data?.filter((e) => !filter || e.category === filter).map((e) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, {
							e,
							actions: (isAdmin || currentUserId === e.created_by) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "-mr-1.5 -mt-1 flex shrink-0 gap-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "h-8 w-8",
									"aria-label": "Edit event",
									onClick: () => setEditing(e),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "h-8 w-8 text-destructive hover:text-destructive",
									"aria-label": "Delete event",
									onClick: () => del.mutate(e.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								})]
							})
						}, e.id);
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			onClick: () => setOpen(true),
			className: "fixed bottom-5 right-4 z-30 h-12 rounded-2xl px-5 font-semibold shadow-xl shadow-primary/30 md:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), "New event"]
		})]
	});
}
function Section({ n, title, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[11px] text-primary",
					children: n
				}),
				title,
				hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-medium normal-case tracking-normal",
					children: ["· ", hint]
				})
			]
		}), children]
	});
}
function FieldLabel({ htmlFor, children, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1.5 flex items-baseline justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor,
			className: "text-[13px] font-semibold",
			children
		}), right && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs tabular-nums text-muted-foreground",
			children: right
		})]
	});
}
function EventForm({ existing, onDone }) {
	const { data: prof } = useProfile();
	const [title, setTitle] = (0, import_react.useState)(existing?.title ?? "");
	const [about, setAbout] = (0, import_react.useState)(existing?.about ?? "");
	const [location, setLocation] = (0, import_react.useState)(existing?.location ?? "");
	const [startsAt, setStartsAt] = (0, import_react.useState)(existing?.starts_at ? existing.starts_at.slice(0, 16) : "");
	const [registrationUrl, setRegistrationUrl] = (0, import_react.useState)(existing?.registration_url ?? "");
	const [eventUrl, setEventUrl] = (0, import_react.useState)(existing?.event_url ?? "");
	const [poster, setPoster] = (0, import_react.useState)(existing?.poster_url ? [existing.poster_url] : []);
	const [category, setCategory] = (0, import_react.useState)(existing?.category ?? null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("form");
	const userId = prof?.profile?.user_id;
	async function submit() {
		if (!title.trim()) return toast.error("Title is required");
		if (!userId) return toast.error("Not signed in");
		setBusy(true);
		try {
			const payload = {
				title: title.trim(),
				about: about.trim() || null,
				location: location.trim() || null,
				starts_at: startsAt ? new Date(startsAt).toISOString() : null,
				registration_url: registrationUrl.trim() || null,
				event_url: eventUrl.trim() || null,
				poster_url: poster[0] ?? null,
				category
			};
			if (existing) {
				const { error } = await supabase.from("events").update(payload).eq("id", existing.id);
				if (error) throw error;
				toast.success("Event updated");
			} else {
				const { error } = await supabase.from("events").insert({
					...payload,
					created_by: userId,
					university_id: prof?.profile?.university_id ?? null,
					college_id: (prof?.profile)?.college_id ?? null,
					department_id: prof?.profile?.department_id ?? null
				});
				if (error) throw error;
				toast.success("Event posted");
			}
			onDone();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	const previewData = {
		title: title.trim(),
		about: about.trim() || null,
		location: location.trim() || null,
		starts_at: startsAt ? new Date(startsAt).toISOString() : null,
		registration_url: registrationUrl.trim() || null,
		event_url: eventUrl.trim() || null,
		poster_url: poster[0] ?? null,
		category
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-4 mt-3 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1 md:hidden",
			children: ["form", "preview"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setTab(t),
				className: cn("h-8 rounded-lg text-[13px] font-semibold text-muted-foreground transition", tab === t && "bg-background text-foreground shadow-sm"),
				children: t === "form" ? "Details" : "Preview"
			}, t))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-h-0 flex-1 md:grid-cols-[1.15fr_.85fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("space-y-6 overflow-y-auto px-5 py-5 sm:px-6", tab === "preview" && "max-md:hidden"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						n: 1,
						title: "The basics",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							htmlFor: "ev-title",
							right: `${title.length}/60`,
							children: "Event name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "ev-title",
							maxLength: 60,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Fest, workshop, meet-up…",
							className: "h-11 rounded-xl text-base md:text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							right: "Pick one",
							children: "Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": category === c.name,
								onClick: () => setCategory(category === c.name ? null : c.name),
								className: cn("inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-semibold text-muted-foreground transition hover:text-foreground", category === c.name && "border-primary bg-primary/10 text-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-2 w-2 rounded-full", c.dot) }), c.name]
							}, c.name))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						n: 2,
						title: "Poster & description",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								right: "Optional",
								children: "Poster"
							}),
							userId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUploader, {
								bucket: "event-posters",
								userId,
								value: poster,
								onChange: setPoster,
								max: 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: "A clear poster gets far more views. 16:9 images look best."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
							htmlFor: "ev-about",
							right: `${about.length}/300`,
							children: "About"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "ev-about",
							rows: 3,
							maxLength: 300,
							value: about,
							onChange: (e) => setAbout(e.target.value),
							placeholder: "What's happening? Who should come? What should they bring?",
							className: "rounded-xl text-base md:text-sm"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						n: 3,
						title: "When & where",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								htmlFor: "ev-start",
								children: "Starts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ev-start",
								type: "datetime-local",
								value: startsAt,
								onChange: (e) => setStartsAt(e.target.value),
								className: "h-11 rounded-xl text-base md:text-sm"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								htmlFor: "ev-loc",
								children: "Location"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "ev-loc",
									value: location,
									onChange: (e) => setLocation(e.target.value),
									placeholder: "Auditorium…",
									className: "h-11 rounded-xl pl-9 text-base md:text-sm"
								})]
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						n: 4,
						title: "Links",
						hint: "optional",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								htmlFor: "ev-reg",
								right: "Optional",
								children: "Registration link"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "ev-reg",
									inputMode: "url",
									value: registrationUrl,
									onChange: (e) => setRegistrationUrl(e.target.value),
									placeholder: "https://…",
									className: "h-11 rounded-xl pl-9 text-base md:text-sm"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: [
									"Adds a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Register" }),
									" button to your event."
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
								htmlFor: "ev-url",
								right: "Optional",
								children: "Event / app link"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "ev-url",
									inputMode: "url",
									value: eventUrl,
									onChange: (e) => setEventUrl(e.target.value),
									placeholder: "https://…",
									className: "h-11 rounded-xl pl-9 text-base md:text-sm"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: "Website, livestream or app for more info."
							})
						] })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("overflow-y-auto border-l bg-muted/40 p-5 sm:p-6", tab === "form" && "max-md:hidden"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" }), "Live preview"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, {
						e: previewData,
						preview: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-2 rounded-xl border bg-card p-3 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" }), "Events with a poster and a clear location get the most views. Add a registration link so students can sign up in one tap."]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 border-t bg-card px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden flex-1 text-xs text-muted-foreground sm:block",
				children: title.trim() ? "Looks good — ready to post." : "Add an event name to post."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "h-11 w-full rounded-xl font-semibold sm:w-auto sm:min-w-36",
				onClick: submit,
				disabled: busy || !title.trim(),
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), existing ? "Save changes" : "Post event"]
			})]
		})
	] });
}
//#endregion
export { EventsPage as component };
