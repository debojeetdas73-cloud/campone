import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, Gt as Building2, K as Link, M as Pencil, S as Shield, W as LoaderCircle, Z as Info, b as SlidersVertical, p as Trash2, s as UserPlus } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, p as DialogTitle, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CA_Ke5Cp.mjs";
import { t as SearchableSelect } from "./searchable-select-36KctBlS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-old-C5P17YLq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLE_INFO = {
	admin: {
		title: "Site Admin",
		color: "bg-rose-500/10 text-rose-600 border-rose-500/40",
		perms: [
			"Manage every university, college, department & subject",
			"Edit/delete any content",
			"Assign any role"
		]
	},
	university_admin: {
		title: "University Admin",
		color: "bg-blue-500/10 text-blue-600 border-blue-500/40",
		perms: ["Manage all notes, PYQs, marketplace, lost & found, exam routines in the university", "Curate university links"]
	},
	dept_moderator: {
		title: "Department Moderator",
		color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/40",
		perms: ["Edit & delete notes/PYQs/routines in their department"]
	},
	content_contributor: {
		title: "Content Contributor",
		color: "bg-amber-500/10 text-amber-600 border-amber-500/40",
		perms: ["Trusted uploader — appears in leaderboards"]
	},
	student: {
		title: "Student",
		color: "bg-slate-500/10 text-slate-600 border-slate-500/40",
		perms: ["Default — view content & manage own uploads"]
	}
};
function AdminPage() {
	const { data, isLoading } = useProfile();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!isLoading && data && !data.isAdmin) navigate({
			to: "/dashboard",
			replace: true
		});
	}, [
		data,
		isLoading,
		navigate
	]);
	if (isLoading || !data?.isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Admin",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-muted-foreground",
			children: "Checking access…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Admin",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-6 md:p-8 max-w-6xl mx-auto space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold",
					children: "Admin panel"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "metadata",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "metadata",
							children: "Metadata"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "roles",
							children: "Roles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "links",
							children: "Institution Links"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "moderation",
							children: "Moderation"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "metadata",
						className: "space-y-4 mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversitiesSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegesSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentsSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SemestersSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectsSection, {})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "roles",
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RolesSection, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "links",
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversityLinksSection, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "moderation",
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModerationSection, {})
					})
				]
			})]
		})
	});
}
function useUniversities() {
	return useQuery({
		queryKey: ["admin-universities"],
		queryFn: async () => (await supabase.from("universities").select("id, name, slug, description").order("name")).data ?? []
	});
}
function UniversitiesSection() {
	const qc = useQueryClient();
	const [name, setName] = (0, import_react.useState)("");
	const [slug, setSlug] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const q = useUniversities();
	const add = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("universities").insert({
				name,
				slug: slug || name.toLowerCase().replace(/\s+/g, "-")
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setName("");
			setSlug("");
			toast.success("Added");
			qc.invalidateQueries({ queryKey: ["admin-universities"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const upd = useMutation({
		mutationFn: async () => {
			if (!editing) return;
			const { error } = await supabase.from("universities").update({
				name: editing.name,
				slug: editing.slug
			}).eq("id", editing.id);
			if (error) throw error;
		},
		onSuccess: () => {
			setEditing(null);
			toast.success("Updated");
			qc.invalidateQueries({ queryKey: ["admin-universities"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("universities").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-universities"] }),
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "font-display text-base flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4 text-primary" }), "Universities"]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Name",
						value: name,
						onChange: (e) => setName(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "slug (optional)",
						value: slug,
						onChange: (e) => setSlug(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => add.mutate(),
						disabled: !name,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border rounded-lg border border-border",
				children: q.data?.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "p-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-semibold",
						children: u.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: u.slug
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setEditing({
								id: u.id,
								name: u.name,
								slug: u.slug
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							className: "text-destructive",
							onClick: () => del.mutate(u.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					})]
				}, u.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!editing,
			onOpenChange: (o) => !o && setEditing(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit university" }) }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.name,
						onChange: (e) => setEditing({
							...editing,
							name: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Slug" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.slug,
						onChange: (e) => setEditing({
							...editing,
							slug: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => upd.mutate(),
						className: "w-full",
						children: [upd.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Save"]
					})
				]
			})] })
		})
	] });
}
function CollegesSection() {
	const qc = useQueryClient();
	const [scope, setScope] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [slug, setSlug] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [collegeType, setCollegeType] = (0, import_react.useState)("affiliated");
	const [shortName, setShortName] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [stateName, setStateName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const uniQ = useUniversities();
	const q = useQuery({
		queryKey: ["admin-colleges", scope],
		enabled: !!scope,
		queryFn: async () => {
			const query = supabase.from("colleges").select("id, name, slug, code, university_id, is_independent").order("name");
			const { data } = scope === "independent" ? await query.eq("is_independent", true) : await query.eq("university_id", scope);
			return data ?? [];
		}
	});
	const add = useMutation({
		mutationFn: async () => {
			const s = slug || name.toLowerCase().replace(/\s+/g, "-");
			const payload = {
				name,
				slug: s,
				code: code || null,
				college_type: collegeType,
				university_id: collegeType === "affiliated" ? scope : null,
				website: website || null,
				city: city || null,
				state: stateName || null,
				description: description || null,
				logo_url: null
			};
			const { error } = await supabase.from("colleges").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			setName("");
			setSlug("");
			setCode("");
			setWebsite("");
			setCity("");
			setStateName("");
			setDescription("");
			setCollegeType("affiliated");
			toast.success("College added");
			qc.invalidateQueries({ queryKey: ["admin-colleges"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const upd = useMutation({
		mutationFn: async () => {
			if (!editing) return;
			const { error } = await supabase.from("colleges").update({
				name: editing.name,
				slug: editing.slug,
				code: editing.code
			}).eq("id", editing.id);
			if (error) throw error;
		},
		onSuccess: () => {
			setEditing(null);
			toast.success("Updated");
			qc.invalidateQueries({ queryKey: ["admin-colleges"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("colleges").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-colleges"] }),
		onError: (e) => toast.error(e.message)
	});
	[...(uniQ.data ?? []).map((u) => ({
		value: u.id,
		label: u.name,
		hint: "Under this university"
	}))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-base",
			children: "Colleges"
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					value: collegeType,
					onChange: (v) => setCollegeType(v),
					options: [
						{
							value: "affiliated",
							label: "Affiliated College"
						},
						{
							value: "autonomous",
							label: "Autonomous College"
						},
						{
							value: "independent",
							label: "Independent Institution"
						}
					]
				})] }), collegeType === "affiliated" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Parent University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: (uniQ.data ?? []).map((u) => ({
						value: u.id,
						label: u.name
					})),
					value: scope,
					onChange: setScope,
					placeholder: "Choose university"
				})] })]
			}), scope && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-4 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "College name",
						value: name,
						onChange: (e) => setName(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Slug (optional)",
						value: slug,
						onChange: (e) => setSlug(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Code",
						value: code,
						onChange: (e) => setCode(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => add.mutate(),
						disabled: !name,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "divide-y divide-border rounded-lg border border-border",
				children: [q.data?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "p-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-semibold",
						children: c.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted-foreground",
						children: [
							c.code,
							" · ",
							c.is_independent ? "Independent" : "Under university"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setEditing({
								id: c.id,
								name: c.name,
								slug: c.slug,
								code: c.code,
								university_id: c.university_id
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							className: "text-destructive",
							onClick: () => del.mutate(c.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					})]
				}, c.id)), q.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "p-3 text-xs text-muted-foreground",
					children: "No colleges yet."
				})]
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!editing,
			onOpenChange: (o) => !o && setEditing(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit college" }) }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.name,
						onChange: (e) => setEditing({
							...editing,
							name: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Slug" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.slug,
						onChange: (e) => setEditing({
							...editing,
							slug: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Code" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.code ?? "",
						onChange: (e) => setEditing({
							...editing,
							code: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => upd.mutate(),
						className: "w-full",
						children: [upd.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Save"]
					})
				]
			})] })
		})
	] });
}
function useCollegesForUniversity(universityId) {
	return useQuery({
		queryKey: ["admin-colleges-for-uni", universityId],
		enabled: !!universityId,
		queryFn: async () => (await supabase.from("colleges").select("id, name").eq("university_id", universityId).order("name")).data ?? []
	});
}
function DepartmentsSection() {
	const qc = useQueryClient();
	const [universityId, setUniversityId] = (0, import_react.useState)(null);
	const [collegeId, setCollegeId] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const uniQ = useUniversities();
	const colQ = useCollegesForUniversity(universityId);
	const q = useQuery({
		queryKey: [
			"admin-departments",
			universityId,
			collegeId
		],
		enabled: !!universityId,
		queryFn: async () => {
			let query = supabase.from("departments").select("id, name, code, college_id").eq("university_id", universityId).order("name");
			if (collegeId) query = query.eq("college_id", collegeId);
			const { data } = await query;
			return data ?? [];
		}
	});
	const add = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("departments").insert({
				university_id: universityId,
				college_id: collegeId,
				name,
				code
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setName("");
			setCode("");
			toast.success("Added");
			qc.invalidateQueries({ queryKey: ["admin-departments"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const upd = useMutation({
		mutationFn: async () => {
			if (!editing) return;
			const { error } = await supabase.from("departments").update({
				name: editing.name,
				code: editing.code
			}).eq("id", editing.id);
			if (error) throw error;
		},
		onSuccess: () => {
			setEditing(null);
			qc.invalidateQueries({ queryKey: ["admin-departments"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("departments").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-departments"] })
	});
	const uniOpts = (uniQ.data ?? []).map((u) => ({
		value: u.id,
		label: u.name
	}));
	const colOpts = (colQ.data ?? []).map((c) => ({
		value: c.id,
		label: c.name
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-base",
			children: "Departments"
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: uniOpts,
					value: universityId,
					onChange: (v) => {
						setUniversityId(v);
						setCollegeId(null);
					},
					placeholder: "Choose university",
					searchPlaceholder: "Search universities…"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: colOpts,
					value: collegeId,
					onChange: setCollegeId,
					placeholder: universityId ? colQ.isLoading ? "Loading…" : "Choose college" : "Pick university first",
					searchPlaceholder: "Search colleges…",
					disabled: !universityId
				})] })]
			}), universityId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Department name",
						value: name,
						onChange: (e) => setName(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Code",
						value: code,
						onChange: (e) => setCode(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => add.mutate(),
						disabled: !name,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "divide-y divide-border rounded-lg border border-border",
				children: [q.data?.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "p-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-semibold",
						children: d.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: d.code
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setEditing({
								id: d.id,
								name: d.name,
								code: d.code
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							className: "text-destructive",
							onClick: () => del.mutate(d.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					})]
				}, d.id)), q.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "p-3 text-xs text-muted-foreground",
					children: "No departments yet in this scope."
				})]
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!editing,
			onOpenChange: (o) => !o && setEditing(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit department" }) }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.name,
						onChange: (e) => setEditing({
							...editing,
							name: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Code" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.code ?? "",
						onChange: (e) => setEditing({
							...editing,
							code: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => upd.mutate(),
						className: "w-full",
						children: "Save"
					})
				]
			})] })
		})
	] });
}
function SemestersSection() {
	const qc = useQueryClient();
	const [universityId, setUniversityId] = (0, import_react.useState)(null);
	const [collegeId, setCollegeId] = (0, import_react.useState)(null);
	const [departmentId, setDepartmentId] = (0, import_react.useState)(null);
	const [number, setNumber] = (0, import_react.useState)("");
	const uniQ = useUniversities();
	const colQ = useCollegesForUniversity(universityId);
	const depQ = useQuery({
		queryKey: [
			"dept-scoped",
			universityId,
			collegeId
		],
		enabled: !!universityId,
		queryFn: async () => {
			let query = supabase.from("departments").select("id, name").eq("university_id", universityId).order("name");
			if (collegeId) query = query.eq("college_id", collegeId);
			const { data } = await query;
			return data ?? [];
		}
	});
	const q = useQuery({
		queryKey: ["admin-semesters", departmentId],
		enabled: !!departmentId,
		queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId).order("number")).data ?? []
	});
	const add = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("semesters").insert({
				department_id: departmentId,
				number: parseInt(number, 10)
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setNumber("");
			qc.invalidateQueries({ queryKey: ["admin-semesters"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("semesters").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-semesters"] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
		className: "font-display text-base",
		children: "Semesters"
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid md:grid-cols-3 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: (uniQ.data ?? []).map((u) => ({
						value: u.id,
						label: u.name
					})),
					value: universityId,
					onChange: (v) => {
						setUniversityId(v);
						setCollegeId(null);
						setDepartmentId(null);
					},
					placeholder: "Choose university",
					searchPlaceholder: "Search…"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: (colQ.data ?? []).map((c) => ({
						value: c.id,
						label: c.name
					})),
					value: collegeId,
					onChange: (v) => {
						setCollegeId(v);
						setDepartmentId(null);
					},
					placeholder: universityId ? "Choose college" : "Pick university first",
					searchPlaceholder: "Search…",
					disabled: !universityId
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
					options: (depQ.data ?? []).map((d) => ({
						value: d.id,
						label: d.name
					})),
					value: departmentId,
					onChange: setDepartmentId,
					placeholder: !universityId ? "Pick university first" : "Choose department",
					searchPlaceholder: "Search…",
					disabled: !universityId
				})] })
			]
		}), departmentId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				placeholder: "Semester number",
				type: "number",
				value: number,
				onChange: (e) => setNumber(e.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => add.mutate(),
				disabled: !number,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [q.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "px-3 py-1 rounded-full bg-secondary text-sm inline-flex items-center gap-1.5",
				children: [
					"Sem ",
					s.number,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => del.mutate(s.id),
						className: "text-muted-foreground hover:text-destructive",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
					})
				]
			}, s.id)), q.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "No semesters yet."
			})]
		})] })]
	})] });
}
function SubjectsSection() {
	const qc = useQueryClient();
	const [universityId, setUniversityId] = (0, import_react.useState)(null);
	const [collegeId, setCollegeId] = (0, import_react.useState)(null);
	const [departmentId, setDepartmentId] = (0, import_react.useState)(null);
	const [semesterId, setSemesterId] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const uniQ = useUniversities();
	const colQ = useCollegesForUniversity(universityId);
	const depQ = useQuery({
		queryKey: [
			"dept-scoped",
			universityId,
			collegeId
		],
		enabled: !!universityId,
		queryFn: async () => {
			let query = supabase.from("departments").select("id, name").eq("university_id", universityId).order("name");
			if (collegeId) query = query.eq("college_id", collegeId);
			const { data } = await query;
			return data ?? [];
		}
	});
	const semQ = useQuery({
		queryKey: ["admin-semesters", departmentId],
		enabled: !!departmentId,
		queryFn: async () => (await supabase.from("semesters").select("id, number").eq("department_id", departmentId).order("number")).data ?? []
	});
	const q = useQuery({
		queryKey: ["admin-subjects", semesterId],
		enabled: !!semesterId,
		queryFn: async () => (await supabase.from("subjects").select("id, name, code").eq("semester_id", semesterId).order("name")).data ?? []
	});
	const add = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("subjects").insert({
				department_id: departmentId,
				semester_id: semesterId,
				name,
				code
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setName("");
			setCode("");
			qc.invalidateQueries({ queryKey: ["admin-subjects"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const upd = useMutation({
		mutationFn: async () => {
			if (!editing) return;
			const { error } = await supabase.from("subjects").update({
				name: editing.name,
				code: editing.code
			}).eq("id", editing.id);
			if (error) throw error;
		},
		onSuccess: () => {
			setEditing(null);
			qc.invalidateQueries({ queryKey: ["admin-subjects"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("subjects").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-subjects"] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-base",
			children: "Subjects"
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-4 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (uniQ.data ?? []).map((u) => ({
							value: u.id,
							label: u.name
						})),
						value: universityId,
						onChange: (v) => {
							setUniversityId(v);
							setCollegeId(null);
							setDepartmentId(null);
							setSemesterId(null);
						},
						placeholder: "Choose university",
						searchPlaceholder: "Search…"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (colQ.data ?? []).map((c) => ({
							value: c.id,
							label: c.name
						})),
						value: collegeId,
						onChange: (v) => {
							setCollegeId(v);
							setDepartmentId(null);
							setSemesterId(null);
						},
						placeholder: universityId ? "Choose college" : "Pick university first",
						searchPlaceholder: "Search…",
						disabled: !universityId
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (depQ.data ?? []).map((d) => ({
							value: d.id,
							label: d.name
						})),
						value: departmentId,
						onChange: (v) => {
							setDepartmentId(v);
							setSemesterId(null);
						},
						placeholder: !universityId ? "Pick university first" : "Choose department",
						searchPlaceholder: "Search…",
						disabled: !universityId
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Semester" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (semQ.data ?? []).map((s) => ({
							value: s.id,
							label: `Sem ${s.number}`
						})),
						value: semesterId,
						onChange: setSemesterId,
						placeholder: "Choose semester",
						disabled: !departmentId
					})] })
				]
			}), semesterId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Subject name",
						value: name,
						onChange: (e) => setName(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Code",
						value: code,
						onChange: (e) => setCode(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => add.mutate(),
						disabled: !name,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "divide-y divide-border rounded-lg border border-border",
				children: [q.data?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "p-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-semibold",
						children: s.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: s.code
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setEditing({
								id: s.id,
								name: s.name,
								code: s.code
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							className: "text-destructive",
							onClick: () => del.mutate(s.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					})]
				}, s.id)), q.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "p-3 text-xs text-muted-foreground",
					children: "No subjects yet."
				})]
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!editing,
			onOpenChange: (o) => !o && setEditing(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit subject" }) }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.name,
						onChange: (e) => setEditing({
							...editing,
							name: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Code" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.code ?? "",
						onChange: (e) => setEditing({
							...editing,
							code: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => upd.mutate(),
						className: "w-full",
						children: "Save"
					})
				]
			})] })
		})
	] });
}
function RolesSection() {
	const qc = useQueryClient();
	const [emailQuery, setEmailQuery] = (0, import_react.useState)("");
	const [selectedUser, setSelectedUser] = (0, import_react.useState)(null);
	const [role, setRole] = (0, import_react.useState)("dept_moderator");
	const [uni, setUni] = (0, import_react.useState)(null);
	const [dept, setDept] = (0, import_react.useState)(null);
	const uniQ = useUniversities();
	const deptQ = useQuery({
		queryKey: ["dept-scoped", uni],
		enabled: !!uni,
		queryFn: async () => (await supabase.from("departments").select("id, name").eq("university_id", uni).order("name")).data ?? []
	});
	const searchQ = useQuery({
		queryKey: ["profile-search", emailQuery],
		enabled: emailQuery.length > 1,
		queryFn: async () => {
			const like = `%${emailQuery}%`;
			const { data } = await supabase.from("profiles").select("user_id, email, full_name").or(`email.ilike.${like},full_name.ilike.${like}`).limit(10);
			return data ?? [];
		}
	});
	const listQ = useQuery({
		queryKey: ["all-role-assignments"],
		queryFn: async () => {
			const [{ data: assigns }, { data: profs }] = await Promise.all([supabase.from("role_assignments").select("id, user_id, role, university_id, department_id, created_at").order("created_at", { ascending: false }), supabase.from("profiles").select("user_id, email, full_name")]);
			const profMap = new Map((profs ?? []).map((p) => [p.user_id, p]));
			return (assigns ?? []).map((a) => ({
				...a,
				profile: profMap.get(a.user_id)
			}));
		}
	});
	const grant = useMutation({
		mutationFn: async () => {
			if (!selectedUser) throw new Error("Pick a user first");
			if (role === "dept_moderator" && (!uni || !dept)) throw new Error("Department moderator needs a university and department");
			if (role === "university_admin" && !uni) throw new Error("University admin needs a university");
			const payload = {
				user_id: selectedUser.user_id,
				role,
				university_id: uni,
				department_id: role === "dept_moderator" ? dept : null
			};
			const { error } = await supabase.from("role_assignments").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Role granted");
			setSelectedUser(null);
			setEmailQuery("");
			setUni(null);
			setDept(null);
			qc.invalidateQueries({ queryKey: ["all-role-assignments"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const revoke = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("role_assignments").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Revoked");
			qc.invalidateQueries({ queryKey: ["all-role-assignments"] });
		}
	});
	const uniMap = new Map((uniQ.data ?? []).map((u) => [u.id, u.name]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "font-display text-base flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-4 w-4 text-primary" }), "Grant a role"]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Find user by email or name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: emailQuery,
						onChange: (e) => setEmailQuery(e.target.value),
						placeholder: "user@example.com or name"
					}),
					emailQuery.length > 1 && !selectedUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 rounded-md border border-border divide-y divide-border max-h-40 overflow-y-auto",
						children: [
							searchQ.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2 text-xs text-muted-foreground",
								children: "Searching…"
							}),
							searchQ.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2 text-xs text-muted-foreground",
								children: "No matches."
							}),
							searchQ.data?.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSelectedUser(u);
									setEmailQuery(u.email ?? u.full_name ?? "");
								},
								className: "w-full text-left p-2 text-sm hover:bg-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-medium",
									children: u.full_name ?? u.email
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: u.email
								})]
							}, u.user_id))
						]
					}),
					selectedUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 p-2 rounded-md border border-primary/40 bg-primary/5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: selectedUser.full_name ?? selectedUser.email
							}), " selected"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-xs text-muted-foreground hover:text-foreground",
							onClick: () => {
								setSelectedUser(null);
								setEmailQuery("");
							},
							children: "Change"
						})]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Role" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
							options: [
								{
									value: "dept_moderator",
									label: "Department Moderator"
								},
								{
									value: "university_admin",
									label: "University Admin"
								},
								{
									value: "content_contributor",
									label: "Content Contributor"
								}
							],
							value: role,
							onChange: (v) => {
								setRole(v);
								if (v !== "dept_moderator") setDept(null);
							}
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
							options: (uniQ.data ?? []).map((u) => ({
								value: u.id,
								label: u.name
							})),
							value: uni,
							onChange: (v) => {
								setUni(v);
								setDept(null);
							},
							placeholder: "Choose university"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Department ", role === "dept_moderator" ? "" : "(N/A)"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
							options: (deptQ.data ?? []).map((d) => ({
								value: d.id,
								label: d.name
							})),
							value: dept,
							onChange: setDept,
							placeholder: "Choose department",
							disabled: role !== "dept_moderator" || !uni
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-xl border p-4 text-xs ${ROLE_INFO[role]?.color}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display font-semibold text-sm flex items-center gap-1.5 mb-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-3.5 w-3.5" }),
							ROLE_INFO[role]?.title,
							" — permissions"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "list-disc pl-4 space-y-1",
						children: ROLE_INFO[role]?.perms.map((perm) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: perm }, perm))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => grant.mutate(),
					disabled: !selectedUser || grant.isPending,
					children: [
						grant.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
						"Grant ",
						ROLE_INFO[role]?.title,
						" to ",
						selectedUser ? selectedUser.full_name ?? selectedUser.email : "…"
					]
				})
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-base",
			children: "Current role assignments"
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: listQ.data?.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm text-muted-foreground",
			children: "No assignments yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: listQ.data?.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "py-3 flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `text-[10px] px-2 py-0.5 rounded-full uppercase border ${ROLE_INFO[a.role]?.color ?? ROLE_INFO.student.color}`,
						children: ROLE_INFO[a.role]?.title ?? a.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display font-semibold truncate",
							children: a.profile?.full_name ?? a.profile?.email ?? a.user_id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [a.university_id ? uniMap.get(a.university_id) : "All universities", a.department_id ? ` · dept-scoped` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						className: "text-destructive",
						onClick: () => revoke.mutate(a.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
					})
				]
			}, a.id))
		}) })] })]
	});
}
function UniversityLinksSection() {
	const qc = useQueryClient();
	const [uni, setUni] = (0, import_react.useState)(null);
	const [institutionType, setInstitutionType] = (0, import_react.useState)("university");
	const [collegeId, setCollegeId] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		title: "",
		url: "",
		category: "resources",
		description: ""
	});
	const [editing, setEditing] = (0, import_react.useState)(null);
	const uniQ = useUniversities();
	const collegeQ = useQuery({
		queryKey: ["admin-colleges", uni],
		enabled: !!uni,
		queryFn: async () => (await supabase.from("colleges").select("id,name").eq("university_id", uni).order("name")).data ?? []
	});
	const q = useQuery({
		queryKey: [
			"admin-links",
			institutionType,
			uni,
			collegeId
		],
		enabled: institutionType === "university" ? !!uni : !!collegeId,
		queryFn: async () => {
			let query = supabase.from("university_links").select("*");
			if (institutionType === "college") query = query.eq("college_id", collegeId);
			else query = query.eq("university_id", uni);
			const { data, error } = await query.order("category");
			if (error) throw error;
			return data ?? [];
		}
	});
	const add = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("university_links").insert({
				university_id: institutionType === "university" ? uni : null,
				college_id: institutionType === "college" ? collegeId : null,
				title: form.title,
				url: form.url,
				category: form.category,
				description: form.description || null
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setForm({
				title: "",
				url: "",
				category: "resources",
				description: ""
			});
			toast.success("Link added");
			qc.invalidateQueries({ queryKey: ["admin-links"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const upd = useMutation({
		mutationFn: async () => {
			if (!editing) return;
			const { error } = await supabase.from("university_links").update({
				title: editing.title,
				url: editing.url,
				category: editing.category,
				description: editing.description
			}).eq("id", editing.id);
			if (error) throw error;
		},
		onSuccess: () => {
			setEditing(null);
			toast.success("Updated");
			qc.invalidateQueries({ queryKey: ["admin-links"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("university_links").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-links"] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "font-display text-base flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "h-4 w-4 text-primary" }), "  Institution Links"]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Institution Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						value: institutionType,
						onChange: (v) => {
							setInstitutionType(v);
							setCollegeId(null);
						},
						options: [{
							value: "university",
							label: "University"
						}, {
							value: "college",
							label: "College"
						}]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (uniQ.data ?? []).map((u) => ({
							value: u.id,
							label: u.name
						})),
						value: uni,
						onChange: (v) => {
							setUni(v);
							setCollegeId(null);
						},
						placeholder: "Choose university"
					})] }),
					institutionType === "college" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchableSelect, {
						options: (collegeQ.data ?? []).map((c) => ({
							value: c.id,
							label: c.name
						})),
						value: collegeId,
						onChange: setCollegeId,
						placeholder: "Choose college"
					})] })
				]
			}), uni && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Title",
							value: form.title,
							onChange: (e) => setForm((f) => ({
								...f,
								title: e.target.value
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "URL (https://…)",
							value: form.url,
							onChange: (e) => setForm((f) => ({
								...f,
								url: e.target.value
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Category (resources, portals, exams…)",
							value: form.category,
							onChange: (e) => setForm((f) => ({
								...f,
								category: e.target.value
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Description (optional)",
							value: form.description,
							onChange: (e) => setForm((f) => ({
								...f,
								description: e.target.value
							}))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => add.mutate(),
					disabled: !form.title || !form.url,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1" }), "Add link"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border rounded-lg border border-border",
					children: q.data?.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "p-3 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display font-semibold truncate",
								children: l.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-muted-foreground truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "uppercase mr-2",
									children: l.category
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: l.url,
									target: "_blank",
									rel: "noreferrer",
									className: "text-primary hover:underline",
									children: l.url
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => setEditing({
									id: l.id,
									title: l.title,
									url: l.url,
									category: l.category,
									description: l.description
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								className: "text-destructive",
								onClick: () => del.mutate(l.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
							})]
						})]
					}, l.id))
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!editing,
			onOpenChange: (o) => !o && setEditing(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit link" }) }), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.title,
						onChange: (e) => setEditing({
							...editing,
							title: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.url,
						onChange: (e) => setEditing({
							...editing,
							url: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.category,
						onChange: (e) => setEditing({
							...editing,
							category: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: editing.description ?? "",
						onChange: (e) => setEditing({
							...editing,
							description: e.target.value
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => upd.mutate(),
						className: "w-full",
						children: "Save"
					})
				]
			})] })
		})
	] });
}
function ModerationSection() {
	const qc = useQueryClient();
	const [tbl, setTbl] = (0, import_react.useState)("notes");
	const q = useQuery({
		queryKey: ["mod", tbl],
		queryFn: async () => {
			const cols = tbl === "notes" || tbl === "pyqs" ? "id, title, uploader_id, created_at" : tbl === "exam_routines" ? "id, title, uploader_id, created_at" : tbl === "marketplace_items" ? "id, title, seller_id, created_at" : "id, title, reporter_id, type, created_at";
			const { data, error } = await supabase.from(tbl).select(cols).order("created_at", { ascending: false }).limit(200);
			if (error) throw error;
			return data ?? [];
		}
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from(tbl).delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Deleted");
			qc.invalidateQueries({ queryKey: ["mod", tbl] });
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
		className: "font-display text-base flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "h-4 w-4 text-primary" }), "Content moderation"]
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1",
			children: [
				{
					key: "notes",
					label: "Notes"
				},
				{
					key: "pyqs",
					label: "PYQs"
				},
				{
					key: "exam_routines",
					label: "Exam Routines"
				},
				{
					key: "marketplace_items",
					label: "Marketplace"
				},
				{
					key: "lost_found",
					label: "Lost & Found"
				}
			].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: tbl === t.key ? "default" : "outline",
				onClick: () => setTbl(t.key),
				children: t.label
			}, t.key))
		}), q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm text-muted-foreground",
			children: "Loading…"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "divide-y divide-border rounded-lg border border-border max-h-[500px] overflow-y-auto",
			children: [q.data?.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "p-3 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-semibold truncate",
						children: r.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: new Date(r.created_at).toLocaleDateString()
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "ghost",
					className: "text-destructive",
					onClick: () => {
						if (confirm("Delete this item?")) del.mutate(r.id);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
				})]
			}, r.id)), q.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "p-4 text-sm text-muted-foreground",
				children: "Nothing to moderate."
			})]
		})]
	})] });
}
//#endregion
export { AdminPage as component };
