import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, Gt as Building2, M as Pencil, Qt as BadgeCheck, Tt as Clock3, kt as Circle, r as Users, zt as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Badge } from "./badge-B3f60TId.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-applications-BMnpPegi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyClubApplications() {
	const [selectedApplicationId, setSelectedApplicationId] = (0, import_react.useState)(null);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const applicationsQuery = useQuery({
		queryKey: ["my-club-applications"],
		queryFn: async () => {
			const { data: auth, error: authError } = await supabase.auth.getUser();
			if (authError) throw authError;
			if (!auth.user) return [];
			const { data, error } = await supabase.from("club_verification_submissions").select("id, club_id, applicant_id, status, submission_type, applicant_feedback, reviewed_at, created_at, updated_at").eq("applicant_id", auth.user.id).order("updated_at", { ascending: false });
			if (error) throw error;
			const submissions = data ?? [];
			const clubIds = [...new Set(submissions.map((item) => item.club_id))];
			const { data: clubs, error: clubsError } = clubIds.length ? await supabase.from("clubs").select("id, name, university_id, college_id, category, status").in("id", clubIds) : {
				data: [],
				error: null
			};
			if (clubsError) throw clubsError;
			const universityIds = [...new Set((clubs ?? []).flatMap((item) => item.university_id ? [item.university_id] : []))];
			const collegeIds = [...new Set((clubs ?? []).flatMap((item) => item.college_id ? [item.college_id] : []))];
			const [universities, colleges] = await Promise.all([universityIds.length ? supabase.from("universities").select("id, name").in("id", universityIds) : Promise.resolve({
				data: [],
				error: null
			}), collegeIds.length ? supabase.from("colleges").select("id, name").in("id", collegeIds) : Promise.resolve({
				data: [],
				error: null
			})]);
			if (universities.error) throw universities.error;
			if (colleges.error) throw colleges.error;
			const latestByClub = /* @__PURE__ */ new Map();
			const approvedByClub = /* @__PURE__ */ new Map();
			for (const submission of submissions) {
				if (!latestByClub.has(submission.club_id)) latestByClub.set(submission.club_id, submission);
				if (submission.status === "approved" && !approvedByClub.has(submission.club_id)) approvedByClub.set(submission.club_id, submission.id);
			}
			return [...latestByClub.values()].map((submission) => {
				const club = (clubs ?? []).find((item) => item.id === submission.club_id);
				const university = (universities.data ?? []).find((item) => item.id === club?.university_id);
				const college = (colleges.data ?? []).find((item) => item.id === club?.college_id);
				return {
					...submission,
					club: club ?? null,
					institutionName: [college?.name, university?.name].filter(Boolean).join(" · "),
					latestApprovedSubmissionId: approvedByClub.get(submission.club_id) ?? null
				};
			});
		}
	});
	(0, import_react.useEffect)(() => {
		if (applicationsQuery.isError) toast.error("Couldn't load your applications", { description: applicationsQuery.error.message });
	}, [applicationsQuery.isError, applicationsQuery.error]);
	const applications = (0, import_react.useMemo)(() => applicationsQuery.data ?? [], [applicationsQuery.data]);
	const visibleApplications = (0, import_react.useMemo)(() => {
		if (statusFilter === "approved") return applications.filter((application) => application.status === "approved");
		if (statusFilter === "review") return applications.filter((application) => [
			"pending",
			"under_review",
			"more_info"
		].includes(application.status));
		return applications;
	}, [applications, statusFilter]);
	const selectedApplication = visibleApplications.find((application) => application.id === selectedApplicationId) ?? visibleApplications[0] ?? null;
	(0, import_react.useEffect)(() => {
		if (selectedApplicationId && !visibleApplications.some((application) => application.id === selectedApplicationId)) setSelectedApplicationId(visibleApplications[0]?.id ?? null);
		else if (!selectedApplicationId && visibleApplications[0]) setSelectedApplicationId(visibleApplications[0].id);
	}, [selectedApplicationId, visibleApplications]);
	const approvedCount = applications.filter((application) => application.status === "approved").length;
	const reviewCount = applications.filter((application) => [
		"pending",
		"under_review",
		"more_info"
	].includes(application.status)).length;
	const filters = [
		{
			key: "all",
			label: "All",
			count: applications.length
		},
		{
			key: "review",
			label: "In review",
			count: reviewCount
		},
		{
			key: "approved",
			label: "Approved",
			count: approvedCount
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "My Club Applications",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col justify-between gap-5 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold tracking-[0.18em] text-primary",
						children: "ORGANIZER DASHBOARD"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "My applications"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Track verification progress and reviewer feedback for your clubs."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: filters.map((filter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setStatusFilter(filter.key),
						className: `rounded-full border px-3 py-1.5 text-xs font-semibold transition ${statusFilter === filter.key ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
						children: [
							filter.label,
							" · ",
							filter.count
						]
					}, filter.key))
				})]
			}), applicationsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 animate-pulse rounded-2xl border bg-card" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[32rem] animate-pulse rounded-2xl border bg-card" })]
			}) : applicationsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-destructive/30 bg-card p-6 text-sm text-destructive",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: applicationsQuery.error.message }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "mt-4",
					onClick: () => void applicationsQuery.refetch(),
					children: "Retry"
				})]
			}) : applications.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col gap-2",
						children: visibleApplications.map((application) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedApplicationId(application.id),
							className: `rounded-2xl border p-4 text-left transition ${selectedApplication?.id === application.id ? "border-primary bg-primary/[0.04] ring-1 ring-primary" : "bg-card hover:border-primary/40"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display font-semibold",
										children: application.club?.name ?? "Club application"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: application.status })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 truncate text-xs text-muted-foreground",
									children: application.institutionName || "Institution"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 h-1 rounded-full bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-full rounded-full ${application.status === "approved" ? "w-full bg-emerald-500" : application.status === "under_review" || application.status === "more_info" ? "w-2/3 bg-primary" : "w-1/3 bg-primary"}` })
								})
							]
						}, application.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "w-full border-dashed",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/clubs/apply",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Start a new application"]
						})
					})]
				}), selectedApplication ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationDetails, { application: selectedApplication }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border bg-card p-8 text-center text-sm text-muted-foreground",
					children: "No applications match this filter."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-dashed bg-card px-6 py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-5 font-display text-xl font-semibold",
						children: "No club applications yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
						children: "Submit a club for verification to follow its review progress and manage its public listing."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/clubs/apply",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " List your club"]
						})
					})
				]
			})]
		})
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: status === "approved" ? "default" : status === "rejected" || status === "suspended" ? "destructive" : "secondary",
		children: status.replaceAll("_", " ")
	});
}
function ApplicationDetails({ application }) {
	const referralsQuery = useQuery({
		queryKey: ["club-link-referrals", application.club_id],
		enabled: application.club?.status === "approved",
		queryFn: async () => {
			const { data, error } = await supabase.rpc("get_my_club_link_referrals", { _club_id: application.club_id });
			if (error) throw error;
			return data ?? [];
		}
	});
	const reviewComplete = application.status !== "pending";
	const approved = application.status === "approved";
	const submittedDate = new Date(application.created_at).toLocaleDateString();
	const reviewedDate = application.reviewed_at ? new Date(application.reviewed_at).toLocaleString() : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "min-w-0 rounded-3xl border bg-card p-5 shadow-sm sm:p-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold",
							children: application.club?.name ?? "Club application"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: application.status })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4 shrink-0" }),
							application.institutionName || "Institution",
							" · Submitted ",
							submittedDate
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [application.club?.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/clubs/${application.club_id}`,
							children: ["View club ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "ml-2 h-4 w-4" })]
						})
					}), application.club?.status === "approved" && application.latestApprovedSubmissionId && application.status !== "more_info" && !["pending", "under_review"].includes(application.status) && !(application.status === "more_info" && application.submission_type !== "edit") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/clubs/apply?submission=${application.status === "more_info" ? application.id : application.latestApprovedSubmissionId}&edit=true`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-2 h-4 w-4" }), application.status === "more_info" ? "Update requested edits" : "Edit listing"]
						})
					})]
				})]
			}),
			application.submission_type === "edit" && ["pending", "under_review"].includes(application.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground",
				children: "Your proposed listing changes are under review. The currently approved public listing remains visible until the edits are approved."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-7 space-y-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimelineItem, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }),
						title: "Application submitted",
						detail: submittedDate,
						complete: true,
						last: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimelineItem, {
						icon: reviewComplete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5" }),
						title: "Reviewed by verification team",
						detail: application.status === "pending" ? "Waiting for review" : application.status === "under_review" ? "Review in progress" : reviewedDate ?? "Review completed",
						complete: reviewComplete,
						last: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimelineItem, {
						icon: approved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5" }),
						title: approved ? "Club approved" : application.status === "rejected" ? "Application declined" : application.status === "suspended" ? "Club suspended" : application.status === "more_info" ? "More information requested" : "Decision pending",
						detail: approved ? reviewedDate ?? "Your club is live and visible to students." : application.status === "pending" || application.status === "under_review" ? "You'll be notified when there is an update." : reviewedDate ?? application.status.replaceAll("_", " "),
						complete: approved,
						last: true
					})
				]
			}),
			application.applicant_feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-2xl bg-muted/70 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
						children: "Reviewer feedback"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 whitespace-pre-wrap text-sm leading-6",
						children: application.applicant_feedback
					}),
					application.status === "more_info" && (application.submission_type === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/clubs/apply?submission=${application.id}&edit=true`,
							children: "Update proposed edits"
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/clubs/apply?submission=${application.id}`,
							children: "Edit and resubmit"
						})
					}))
				]
			}),
			application.club?.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 border-t pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: "Student link referrals"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "These students opted to share their link visits. A referral is not a confirmed external membership."
						})] })]
					}), !referralsQuery.isLoading && !referralsQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "secondary",
						children: [referralsQuery.data?.length ?? 0, " students"]
					})]
				}), referralsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-24 animate-pulse rounded-xl bg-muted" }) : referralsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-xl border border-destructive/30 p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-destructive",
						children: ["Couldn't load link referrals: ", referralsQuery.error.message]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						className: "mt-3",
						onClick: () => void referralsQuery.refetch(),
						children: "Retry"
					})]
				}) : referralsQuery.data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-x-auto rounded-xl border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[600px] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/60 text-xs text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Student"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "Link"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "College / University"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-medium",
									children: "First opened"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y",
							children: referralsQuery.data.map((referral) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 font-medium",
									children: referral.full_name || "CampOne student"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 capitalize",
									children: referral.platform
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: [referral.college_name, referral.university_name].filter(Boolean).join(" · ") || "Not specified"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: new Date(referral.first_clicked_at).toLocaleDateString()
								})
							] }, referral.club_link_id + referral.user_id))
						})]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 rounded-xl border border-dashed p-5 text-sm text-muted-foreground",
					children: "No opted-in link referrals yet."
				})]
			})
		]
	});
}
function TimelineItem({ icon, title, detail, complete, last }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex w-6 shrink-0 flex-col items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `grid h-6 w-6 place-items-center rounded-full ${complete ? "bg-primary text-primary-foreground" : "border border-muted-foreground/40 text-muted-foreground"}`,
				children: icon
			}), !last && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-h-7 w-px flex-1 bg-border" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs text-muted-foreground",
				children: detail
			})]
		})]
	});
}
//#endregion
export { MyClubApplications as component };
