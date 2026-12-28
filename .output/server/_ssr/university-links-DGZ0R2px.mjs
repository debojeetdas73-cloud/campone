import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { $ as Image, $t as Award, B as MapPin, C as ShieldCheck, Dt as ClipboardList, E as Search, F as Newspaper, G as ListChecks, Gt as Building2, Jt as BookMarked, K as Link, Kt as Briefcase, L as Monitor, P as NotebookPen, Q as IndianRupee, R as MessageCircle, St as CreditCard, T as Settings, V as Mail, Vt as Calendar, W as LoaderCircle, Y as Library, Z as Info, _t as ExternalLink, at as Globe, bt as Download, ct as FolderOpen, it as GraduationCap, j as Phone, jt as CircleQuestionMark, k as Presentation, n as Video, o as UserRound, pt as FileDown, qt as BookOpen, r as Users, tt as House, u as Trophy, ut as FileText, wt as Clock, xt as Database, y as Smartphone, z as Megaphone } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/university-links-DGZ0R2px.js
var import_jsx_runtime = require_jsx_runtime();
function getLinkIcon(icon) {
	switch ((icon ?? "").trim().toLowerCase().replace(/[\s_-]/g, "")) {
		case "globe":
		case "website":
		case "web":
		case "internet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4" });
		case "link":
		case "resources":
		case "resource":
		case "quicklink":
		case "quicklinks": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "h-4 w-4" });
		case "book":
		case "books":
		case "bookopen": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4" });
		case "bookmarked":
		case "bookmark": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "h-4 w-4" });
		case "library":
		case "librarybig": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "h-4 w-4" });
		case "file":
		case "filetext":
		case "document":
		case "documents":
		case "notes":
		case "note": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" });
		case "filedown":
		case "downloadfile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" });
		case "folder":
		case "folderopen": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "h-4 w-4" });
		case "notebook":
		case "notebookpen": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotebookPen, { className: "h-4 w-4" });
		case "clipboard":
		case "clipboardlist":
		case "question":
		case "questions":
		case "pyq":
		case "previousyearquestion":
		case "previousyearquestions": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-4 w-4" });
		case "listchecks":
		case "checklist": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-4 w-4" });
		case "calendar":
		case "events":
		case "event":
		case "exam":
		case "exams":
		case "routine":
		case "schedule": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" });
		case "clock":
		case "time": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" });
		case "graduation":
		case "graduationcap":
		case "education":
		case "academic":
		case "academics": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" });
		case "university":
		case "college":
		case "institution":
		case "building": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" });
		case "award":
		case "certificate":
		case "achievement": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4" });
		case "trophy":
		case "competition": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-4 w-4" });
		case "newspaper":
		case "news": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "h-4 w-4" });
		case "megaphone":
		case "announcement":
		case "announcements":
		case "notice":
		case "notices": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4" });
		case "users":
		case "students":
		case "community": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" });
		case "user":
		case "userround":
		case "profile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-4 w-4" });
		case "map":
		case "mappin":
		case "location":
		case "address": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" });
		case "phone":
		case "contact":
		case "contactus": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" });
		case "mail":
		case "email": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" });
		case "message":
		case "chat":
		case "whatsapp": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" });
		case "download":
		case "downloads": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" });
		case "video":
		case "videos":
		case "youtube": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-4 w-4" });
		case "image":
		case "images":
		case "photo":
		case "photos": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-4 w-4" });
		case "search":
		case "find": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" });
		case "settings":
		case "setting": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-4 w-4" });
		case "briefcase":
		case "job":
		case "jobs":
		case "career":
		case "careers":
		case "internship":
		case "internships": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "h-4 w-4" });
		case "creditcard":
		case "payment":
		case "payments":
		case "fees": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4" });
		case "rupee":
		case "indianrupee":
		case "money": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "h-4 w-4" });
		case "presentation":
		case "present": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "h-4 w-4" });
		case "monitor":
		case "portal":
		case "studentportal":
		case "online": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-4 w-4" });
		case "smartphone":
		case "mobile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4" });
		case "database":
		case "data": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-4 w-4" });
		case "shield":
		case "security":
		case "verified": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" });
		case "home": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "h-4 w-4" });
		case "info":
		case "information": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4" });
		case "help":
		case "faq": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4" });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "h-4 w-4" });
	}
}
function UniversityLinksPage() {
	const { data: p } = useProfile();
	const isCollegeUser = !!p?.profile?.college_id;
	const q = useQuery({
		queryKey: [
			"institution-links",
			p?.profile?.college_id,
			p?.profile?.university_id
		],
		enabled: !!p?.profile?.university_id,
		queryFn: async () => {
			const universityId = p.profile.university_id;
			const collegeId = p?.profile?.college_id;
			let query = supabase.from("university_links").select("id, title, url, category, description, icon, created_at, college_id, university_id").eq("university_id", universityId);
			if (collegeId) query = query.eq("college_id", collegeId);
			else query = query.is("college_id", null);
			const { data, error } = await query.order("category").order("title");
			if (error) {
				console.error("Institution links error:", error);
				throw error;
			}
			return data ?? [];
		}
	});
	const grouped = {};
	(q.data ?? []).forEach((link) => {
		const category = link.category ?? "Other";
		grouped[category] = [...grouped[category] ?? [], link];
	});
	const institutionName = isCollegeUser ? p?.college?.name : p?.university?.name;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: isCollegeUser ? "College Links" : "University Links",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-6 md:p-8 max-w-5xl mx-auto space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-2xl font-semibold",
				children: [institutionName, " — Quick Links"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: isCollegeUser ? "Official links curated by your college admin." : "Official links curated by your university admin."
			})] }), q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading…"]
			}) : (q.data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "p-10 text-center text-muted-foreground",
				children: "No links added yet. Admins can add them from the Admin panel."
			}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: Object.entries(grouped).map(([category, items]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm uppercase tracking-wider text-muted-foreground mb-3",
					children: category
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:grid-cols-2 lg:grid-cols-3",
					children: (items ?? []).map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.url ?? "#",
						target: "_blank",
						rel: "noreferrer",
						className: "group",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "hover:border-primary/40 hover:shadow-sm transition h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "p-4 flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0",
									children: getLinkIcon(link.icon)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display font-semibold flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "line-clamp-1",
											children: link.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" })]
									}), link.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5 line-clamp-2",
										children: link.description
									})]
								})]
							})
						})
					}, link.id))
				})] }, category))
			})]
		})
	});
}
//#endregion
export { UniversityLinksPage as component };
