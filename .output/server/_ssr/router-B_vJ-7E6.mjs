import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$34 } from "../_clubId-Dlku1D6z.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$35 } from "../_slug-DDOrk0-r.mjs";
import { t as Route$36 } from "./apply-CVOwvmk6.mjs";
import { t as Route$37 } from "./auth-Cs1CCoEA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B_vJ-7E6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-COkjCwPv.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$33 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "CampOne — Your university, all in one place" },
			{
				name: "description",
				content: "CampOne is the centralized platform for university students: notes, PYQs, exam routines, CGPA calculator and more, isolated per university."
			},
			{
				property: "og:title",
				content: "CampOne — Your university, all in one place"
			},
			{
				property: "og:description",
				content: "Notes, PYQs, exam routines and CGPA calculator for every department and semester — scoped strictly to your university."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$33.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})]
	});
}
var $$splitComponentImporter$32 = () => import("./routes-EN4vPZEd.mjs");
var Route$32 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "CampOne — Your university, all in one place" }, {
		name: "description",
		content: "Notes, PYQs, exam routines, CGPA calculator and more — scoped strictly to your university, department and semester."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./route-Di7iQBCH.mjs");
var Route$31 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./admin-old-C5P17YLq.mjs");
var Route$30 = createFileRoute("/_authenticated/admin-old")({
	head: () => ({ meta: [{ title: "Admin — CampOne" }, {
		name: "description",
		content: "Admin control panel."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./attendance-igwjbAAz.mjs");
var Route$29 = createFileRoute("/_authenticated/attendance")({
	head: () => ({ meta: [{ title: "Attendance — CampOne" }, {
		name: "description",
		content: "Track class attendance."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./books-D6AEy42a.mjs");
var Route$28 = createFileRoute("/_authenticated/books")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
var $$splitComponentImporter$27 = () => import("./cgpa-DodOUzrV.mjs");
var Route$27 = createFileRoute("/_authenticated/cgpa")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./dashboard-COzhLPtn.mjs");
var Route$26 = createFileRoute("/_authenticated/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./documents-BHqO_eo8.mjs");
var Route$25 = createFileRoute("/_authenticated/documents")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./downloads-CDaoFVR9.mjs");
var Route$24 = createFileRoute("/_authenticated/downloads")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var $$splitComponentImporter$23 = () => import("./events-z8tHPECk.mjs");
var Route$23 = createFileRoute("/_authenticated/events")({
	head: () => ({ meta: [{ title: "Events — CampOne" }, {
		name: "description",
		content: "Campus events."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./exam-routine-CY3Wby8V.mjs");
var Route$22 = createFileRoute("/_authenticated/exam-routine")({ component: lazyRouteComponent($$splitComponentImporter$22, "component") });
var $$splitComponentImporter$21 = () => import("./internships-CYxCchFt.mjs");
var Route$21 = createFileRoute("/_authenticated/internships")({ component: lazyRouteComponent($$splitComponentImporter$21, "component") });
var $$splitComponentImporter$20 = () => import("./lost-found-Pr_ed48c.mjs");
var Route$20 = createFileRoute("/_authenticated/lost-found")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("./marketplace-Dz8uFJxw.mjs");
var Route$19 = createFileRoute("/_authenticated/marketplace")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("./notes-CjApW_ey.mjs");
var Route$18 = createFileRoute("/_authenticated/notes")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./notice-board-1Pop5BfO.mjs");
var Route$17 = createFileRoute("/_authenticated/notice-board")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./onboarding-C3tQifYo.mjs");
var Route$16 = createFileRoute("/_authenticated/onboarding")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./profile-BVxdSUg2.mjs");
var Route$15 = createFileRoute("/_authenticated/profile")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./projects-BzgLcEmv.mjs");
var Route$14 = createFileRoute("/_authenticated/projects")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./pyq-1B0E08uw.mjs");
var Route$13 = createFileRoute("/_authenticated/pyq")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./university-links-DGZ0R2px.mjs");
var Route$12 = createFileRoute("/_authenticated/university-links")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./clubs-gUDXoC7w.mjs");
var Route$11 = createFileRoute("/clubs/")({
	ssr: false,
	head: () => ({ meta: [{ title: "Clubs & Communities — CampOne" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./my-applications-BMnpPegi.mjs");
var Route$10 = createFileRoute("/clubs/my-applications")({
	ssr: false,
	beforeLoad: async () => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./admin-CQ4izMwA.mjs");
var Route$9 = createFileRoute("/_authenticated/admin/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./club-verification-BNaF26Hq.mjs");
var Route$8 = createFileRoute("/_authenticated/admin/club-verification")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./business-hub-Dc3M72OY.mjs");
var Route$7 = createFileRoute("/_authenticated/business-hub/")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./seller-DB4PwyVI.mjs");
var Route$6 = createFileRoute("/_authenticated/business-hub/seller")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./CollegeSearch-CjEQUO6e.mjs");
var Route$5 = createFileRoute("/_authenticated/admin/components/colleges/CollegeSearch")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./CollegeStats-NapXrWEA.mjs");
var Route$4 = createFileRoute("/_authenticated/admin/components/colleges/CollegeStats")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./DeleteCollege-B5RmLst3.mjs");
var Route$3 = createFileRoute("/_authenticated/admin/components/colleges/DeleteCollege")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./DeleteDepartment-H53MAQ6-.mjs");
var Route$2 = createFileRoute("/_authenticated/admin/components/departments/DeleteDepartment")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./LogoUploader-DuPshDc0.mjs");
var Route$1 = createFileRoute("/_authenticated/admin/components/universities/LogoUploader")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./Universities-frMeBkQ_.mjs");
var Route = createFileRoute("/_authenticated/admin/components/universities/Universities")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$32.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$33
});
var AuthenticatedRouteRoute = Route$31.update({
	id: "/_authenticated",
	getParentRoute: () => Route$33
});
var AuthRoute = Route$37.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$33
});
var AuthenticatedAdminOldRoute = Route$30.update({
	id: "/admin-old",
	path: "/admin-old",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAttendanceRoute = Route$29.update({
	id: "/attendance",
	path: "/attendance",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedBooksRoute = Route$28.update({
	id: "/books",
	path: "/books",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCgpaRoute = Route$27.update({
	id: "/cgpa",
	path: "/cgpa",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDashboardRoute = Route$26.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDocumentsRoute = Route$25.update({
	id: "/documents",
	path: "/documents",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDownloadsRoute = Route$24.update({
	id: "/downloads",
	path: "/downloads",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedEventsRoute = Route$23.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedExamRoutineRoute = Route$22.update({
	id: "/exam-routine",
	path: "/exam-routine",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedInternshipsRoute = Route$21.update({
	id: "/internships",
	path: "/internships",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedLostFoundRoute = Route$20.update({
	id: "/lost-found",
	path: "/lost-found",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedMarketplaceRoute = Route$19.update({
	id: "/marketplace",
	path: "/marketplace",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotesRoute = Route$18.update({
	id: "/notes",
	path: "/notes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNoticeBoardRoute = Route$17.update({
	id: "/notice-board",
	path: "/notice-board",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedOnboardingRoute = Route$16.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedProfileRoute = Route$15.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedProjectsRoute = Route$14.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedPyqRoute = Route$13.update({
	id: "/pyq",
	path: "/pyq",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedUniversityLinksRoute = Route$12.update({
	id: "/university-links",
	path: "/university-links",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ClubsIndexRoute = Route$11.update({
	id: "/clubs/",
	path: "/clubs/",
	getParentRoute: () => Route$33
});
var ClubsClubIdRoute = Route$34.update({
	id: "/clubs/$clubId",
	path: "/clubs/$clubId",
	getParentRoute: () => Route$33
});
var ClubsApplyRoute = Route$36.update({
	id: "/clubs/apply",
	path: "/clubs/apply",
	getParentRoute: () => Route$33
});
var ClubsMyApplicationsRoute = Route$10.update({
	id: "/clubs/my-applications",
	path: "/clubs/my-applications",
	getParentRoute: () => Route$33
});
var AuthenticatedAdminIndexRoute = Route$9.update({
	id: "/admin/",
	path: "/admin/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminClubVerificationRoute = Route$8.update({
	id: "/admin/club-verification",
	path: "/admin/club-verification",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedBusinessHubIndexRoute = Route$7.update({
	id: "/business-hub/",
	path: "/business-hub/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAdminOldRoute,
	AuthenticatedAttendanceRoute,
	AuthenticatedBooksRoute,
	AuthenticatedCgpaRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedDocumentsRoute,
	AuthenticatedDownloadsRoute,
	AuthenticatedEventsRoute,
	AuthenticatedExamRoutineRoute,
	AuthenticatedInternshipsRoute,
	AuthenticatedLostFoundRoute,
	AuthenticatedMarketplaceRoute,
	AuthenticatedNotesRoute,
	AuthenticatedNoticeBoardRoute,
	AuthenticatedOnboardingRoute,
	AuthenticatedProfileRoute,
	AuthenticatedProjectsRoute,
	AuthenticatedPyqRoute,
	AuthenticatedUniversityLinksRoute,
	AuthenticatedAdminClubVerificationRoute,
	AuthenticatedBusinessHubSlugRoute: Route$35.update({
		id: "/business-hub/$slug",
		path: "/business-hub/$slug",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedBusinessHubSellerRoute: Route$6.update({
		id: "/business-hub/seller",
		path: "/business-hub/seller",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminIndexRoute,
	AuthenticatedBusinessHubIndexRoute,
	AuthenticatedAdminComponentsCollegesCollegeSearchRoute: Route$5.update({
		id: "/admin/components/colleges/CollegeSearch",
		path: "/admin/components/colleges/CollegeSearch",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminComponentsCollegesCollegeStatsRoute: Route$4.update({
		id: "/admin/components/colleges/CollegeStats",
		path: "/admin/components/colleges/CollegeStats",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminComponentsCollegesDeleteCollegeRoute: Route$3.update({
		id: "/admin/components/colleges/DeleteCollege",
		path: "/admin/components/colleges/DeleteCollege",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminComponentsDepartmentsDeleteDepartmentRoute: Route$2.update({
		id: "/admin/components/departments/DeleteDepartment",
		path: "/admin/components/departments/DeleteDepartment",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminComponentsUniversitiesLogoUploaderRoute: Route$1.update({
		id: "/admin/components/universities/LogoUploader",
		path: "/admin/components/universities/LogoUploader",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedAdminComponentsUniversitiesUniversitiesRoute: Route.update({
		id: "/admin/components/universities/Universities",
		path: "/admin/components/universities/Universities",
		getParentRoute: () => AuthenticatedRouteRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	ClubsClubIdRoute,
	ClubsApplyRoute,
	ClubsMyApplicationsRoute,
	ClubsIndexRoute
};
var routeTree = Route$33._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
