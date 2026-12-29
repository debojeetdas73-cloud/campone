import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { $ as Image, A as Plus, E as Search, W as LoaderCircle, _t as ExternalLink, ot as Github, p as Trash2 } from "../_libs/lucide-react.mjs";
import { c as Dialog, d as DialogFooter, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, u as DialogDescription, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects-BzgLcEmv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TINTS = [
	"bg-sky-500/15 text-sky-700 dark:text-sky-300",
	"bg-rose-500/15 text-rose-700 dark:text-rose-300",
	"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
	"bg-amber-500/20 text-amber-800 dark:text-amber-300",
	"bg-violet-500/15 text-violet-700 dark:text-violet-300",
	"bg-teal-500/15 text-teal-700 dark:text-teal-300"
];
var tintFor = (id) => {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
	return TINTS[h % TINTS.length];
};
var STRIPES = { backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, currentColor 9%, transparent) 14px 28px)" };
function ProjectsPage() {
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const q = useQuery({
		queryKey: ["projects"],
		queryFn: async () => {
			const { data, error } = await supabase.from("projects").select("id, owner_id, title, description, tech_stack, github_url, demo_url, cover_url, created_at").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("projects").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			setConfirm(null);
			toast.success("Deleted");
			qc.invalidateQueries({ queryKey: ["projects"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const filtered = q.data?.filter((r) => r.title.toLowerCase().includes(search.toLowerCase())) ?? [];
	const myId = p?.profile?.user_id;
	const mine = filtered.filter((r) => r.owner_id === myId);
	const others = filtered.filter((r) => r.owner_id !== myId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Projects",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 md:p-8 max-w-6xl mx-auto space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.05]",
							children: "Student Projects"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm md:text-base text-muted-foreground",
							children: "Discover and share what your peers are building."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: setOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "h-12 rounded-2xl px-6 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-5 w-5 mr-2" }), " New project"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display",
							children: "New project"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewProjectForm, { onDone: () => {
							setOpen(false);
							qc.invalidateQueries({ queryKey: ["projects"] });
						} })] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Search projects…",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						className: "h-12 rounded-2xl pl-12 bg-card"
					})]
				}),
				q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading…"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shelf, {
						title: "Your projects",
						note: "Only you can delete these",
						items: mine,
						isMine: () => true,
						onDelete: (proj) => setConfirm(proj),
						onAdd: () => setOpen(true)
					}), others.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shelf, {
						title: "From your peers",
						items: others,
						isMine: () => false,
						onDelete: (proj) => setConfirm(proj)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostShelf, { searching: search.trim().length > 0 })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!confirm,
			onOpenChange: (o) => {
				if (!o) setConfirm(null);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display",
				children: "Delete this project?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
				className: "text-foreground",
				children: confirm?.title
			}), " will be removed for everyone. This can't be undone."] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
				className: "gap-2 sm:gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "h-11 rounded-xl",
					onClick: () => setConfirm(null),
					children: "Keep it"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "destructive",
					className: "h-11 rounded-xl font-bold",
					disabled: del.isPending,
					onClick: () => confirm && del.mutate(confirm.id),
					children: [del.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Delete project"]
				})]
			})] })
		})]
	});
}
function Shelf({ title, note, items, isMine, onDelete, onAdd }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-extrabold tracking-tight",
				children: title
			}), note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground",
				children: note
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:px-0",
			children: [onAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddTile, { onClick: onAdd }), items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectTile, {
				n,
				mine: isMine(n),
				onDelete: () => onDelete(n)
			}, n.id))]
		})]
	});
}
function ProjectTile({ n, mine, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex w-[232px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground md:w-[256px]",
		children: [n.cover_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: n.cover_url,
			alt: "",
			className: "h-36 w-full object-cover"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex h-36 w-full flex-col items-center justify-center gap-1.5 text-xs font-bold ${tintFor(n.id)}`,
			style: STRIPES,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-6 w-6" }), "Project image"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-2 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-bold leading-tight line-clamp-2",
					children: n.title
				}),
				n.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground line-clamp-2",
					children: n.description
				}),
				n.tech_stack && n.tech_stack.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: n.tech_stack.slice(0, 3).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground",
						children: t
					}, t))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [n.github_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: n.github_url,
						target: "_blank",
						rel: "noreferrer",
						className: "flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 text-xs hover:bg-secondary/70",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "h-4 w-4 shrink-0 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1 leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "block font-bold",
									children: "GitHub"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-muted-foreground",
									children: n.github_url.replace(/^https?:\/\//, "")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5 text-muted-foreground" })
						]
					}), n.demo_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: n.demo_url,
						target: "_blank",
						rel: "noreferrer",
						className: "flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 text-xs hover:bg-secondary/70",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4 shrink-0 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1 leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "block font-bold",
									children: "Demo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-muted-foreground",
									children: n.demo_url.replace(/^https?:\/\//, "")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5 text-muted-foreground" })
						]
					})]
				}),
				mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: onDelete,
					"aria-label": "Delete project",
					className: "h-11 justify-start px-3 text-destructive hover:text-destructive",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-2" }), " Delete"]
				})
			]
		})]
	});
}
function AddTile({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "flex min-h-[300px] w-[232px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed bg-card/50 p-6 text-center transition-colors hover:bg-card md:w-[256px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-base font-bold",
				children: "Add your project"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "Cover image, links and details"
			})
		]
	});
}
function GhostShelf({ searching }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-extrabold tracking-tight",
				children: "From your peers"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 flex gap-4 overflow-hidden px-4 md:mx-0 md:px-0",
				"aria-hidden": "true",
				children: [
					0,
					1,
					2,
					3
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-[232px] shrink-0 overflow-hidden rounded-3xl border bg-card/60 opacity-70 md:w-[256px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-36 ${TINTS[i % TINTS.length]}`,
						style: STRIPES
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-4/5 rounded bg-secondary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-2/3 rounded bg-secondary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-11 w-full rounded-xl bg-secondary" })
						]
					})]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: searching ? "No projects match your search." : "No projects from peers yet. Yours could be the first."
			})
		]
	});
}
function NewProjectForm({ onDone }) {
	const { data: p } = useProfile();
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [tech, setTech] = (0, import_react.useState)("");
	const [github, setGithub] = (0, import_react.useState)("");
	const [demo, setDemo] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		if (!p?.profile) return;
		setBusy(true);
		try {
			const { error } = await supabase.from("projects").insert({
				owner_id: p.profile.user_id,
				university_id: p.profile.university_id,
				department_id: p.profile.department_id,
				title,
				description,
				tech_stack: tech.split(",").map((s) => s.trim()).filter(Boolean),
				github_url: github || null,
				demo_url: demo || null
			});
			if (error) throw error;
			toast.success("Project added");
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: title,
				onChange: (e) => setTitle(e.target.value),
				required: true
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: description,
				onChange: (e) => setDescription(e.target.value),
				rows: 3
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tech stack (comma separated)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: tech,
				onChange: (e) => setTech(e.target.value),
				placeholder: "React, Node, Postgres"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "GitHub" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: github,
					onChange: (e) => setGithub(e.target.value),
					placeholder: "https://github.com/..."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Demo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: demo,
					onChange: (e) => setDemo(e.target.value),
					placeholder: "https://..."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy,
				className: "h-12 w-full rounded-2xl font-bold",
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Save"]
			})
		]
	});
}
//#endregion
export { ProjectsPage as component };
