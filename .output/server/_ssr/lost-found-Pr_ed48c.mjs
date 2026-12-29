import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, E as Search, Nt as CircleCheck, W as LoaderCircle, p as Trash2 } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./tabs-CA_Ke5Cp.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
import { t as SignedImage } from "./signed-image-C7rpKRh5.mjs";
import { t as ImageUploader } from "./image-uploader-R7Qy9Tci.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lost-found-Pr_ed48c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LostFoundPage() {
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("all");
	const q = useQuery({
		queryKey: ["lost-found"],
		queryFn: async () => {
			const { data, error } = await supabase.from("lost_found").select("id, reporter_id, type, title, description, location, contact, status, image_url, created_at").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("lost_found").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Removed");
			qc.invalidateQueries({ queryKey: ["lost-found"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const resolve = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("lost_found").update({ status: "resolved" }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Marked resolved");
			qc.invalidateQueries({ queryKey: ["lost-found"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const filtered = q.data?.filter((r) => tab === "all" || r.type === tab) ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Lost & Found",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-6 md:p-8 max-w-5xl mx-auto space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-semibold",
						children: "Lost & Found"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Report lost items or list what you've found."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: setOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), " Report"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display",
							children: "New report"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewReportForm, { onDone: () => {
							setOpen(false);
							qc.invalidateQueries({ queryKey: ["lost-found"] });
						} })] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: tab,
					onValueChange: (v) => setTab(v),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "all",
							children: "All"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "lost",
							children: "Lost"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "found",
							children: "Found"
						})
					] })
				}),
				q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading…"]
				}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-10 text-center text-muted-foreground",
					children: "Nothing here yet."
				}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: filtered.map((n) => {
						const mine = n.reporter_id === p?.profile?.user_id;
						const isLost = n.type === "lost";
						const done = n.status === "resolved";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: done ? "opacity-60" : "",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "p-4 flex items-start gap-3",
								children: [n.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
									bucket: "lost-found-images",
									path: n.image_url,
									className: "h-20 w-20 rounded-lg object-cover shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${isLost ? "bg-rose-500/10 text-rose-600" : "bg-emerald-500/10 text-emerald-600"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] px-2 py-0.5 rounded-full uppercase font-semibold ${isLost ? "bg-rose-500/10 text-rose-600" : "bg-emerald-500/10 text-emerald-600"}`,
												children: n.type
											}), done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] px-2 py-0.5 rounded-full bg-secondary",
												children: "resolved"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display font-semibold mt-1",
											children: n.title
										}),
										n.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-1 line-clamp-2",
											children: n.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground mt-1",
											children: [
												n.location && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["📍 ", n.location] }),
												" ",
												n.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-2",
													children: ["📞 ", n.contact]
												})
											]
										}),
										mine && !done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => resolve.mutate(n.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 mr-1" }), "Resolved"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "ghost",
												onClick: () => del.mutate(n.id),
												className: "text-destructive",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
											})]
										})
									]
								})]
							})
						}, n.id);
					})
				})
			]
		})
	});
}
function NewReportForm({ onDone }) {
	const { data: p } = useProfile();
	const [state, setState] = (0, import_react.useState)({
		type: "lost",
		title: "",
		description: "",
		location: "",
		contact: ""
	});
	const [images, setImages] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		if (!p?.profile) return;
		setBusy(true);
		try {
			const { error } = await supabase.from("lost_found").insert({
				reporter_id: p.profile.user_id,
				university_id: p.profile.university_id,
				type: state.type,
				title: state.title,
				description: state.description || null,
				location: state.location || null,
				contact: state.contact || null,
				image_url: images[0] ?? null
			});
			if (error) throw error;
			toast.success("Reported");
			onDone();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: state.type,
				onValueChange: (v) => setState((s) => ({
					...s,
					type: v
				})),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "lost",
					children: "Lost — I lost this"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "found",
					children: "Found — I found this"
				})] })]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: state.title,
				onChange: (e) => setState((s) => ({
					...s,
					title: e.target.value
				})),
				required: true
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: state.description,
				onChange: (e) => setState((s) => ({
					...s,
					description: e.target.value
				})),
				rows: 3
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Location" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: state.location,
					onChange: (e) => setState((s) => ({
						...s,
						location: e.target.value
					}))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: state.contact,
					onChange: (e) => setState((s) => ({
						...s,
						contact: e.target.value
					}))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Photo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUploader, {
				bucket: "lost-found-images",
				userId: p?.profile?.user_id ?? "",
				value: images,
				onChange: setImages,
				max: 1
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy,
				className: "w-full",
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Submit"]
			})
		]
	});
}
//#endregion
export { LostFoundPage as component };
