import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { Nt as CircleCheck, S as Shield, Tt as Clock3, d as TriangleAlert, mt as FileCheckCorner } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Badge } from "./badge-B3f60TId.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { t as dedupeClubLinks } from "./club-links-CBmpvQrE.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/club-verification-BNaF26Hq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var statusOptions = [
	"all",
	"pending",
	"under_review",
	"more_info",
	"approved",
	"rejected",
	"suspended"
];
var reviewReasonOptions = [
	{
		value: "incomplete",
		label: "Application information is incomplete"
	},
	{
		value: "evidence",
		label: "Verification evidence is missing or unclear"
	},
	{
		value: "institution",
		label: "Institution affiliation needs clarification"
	},
	{
		value: "club_details",
		label: "Club details need correction"
	},
	{
		value: "links",
		label: "A submitted link needs correction"
	},
	{
		value: "duplicate",
		label: "This club appears to be a duplicate"
	},
	{
		value: "other",
		label: "Other reason"
	}
];
function isAuthorizationError(error) {
	if (typeof error !== "object" || error === null) return false;
	const candidate = error;
	const message = typeof candidate.message === "string" ? candidate.message.toLowerCase() : "";
	return candidate.status === 401 || candidate.status === 403 || candidate.code === "42501" || message.includes("permission denied") || message.includes("not authorized");
}
function ClubVerificationAdmin() {
	const { data: userProfile, isLoading: profileLoading } = useProfile();
	const queryClient = useQueryClient();
	const [status, setStatus] = (0, import_react.useState)("pending");
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [reasonCategory, setReasonCategory] = (0, import_react.useState)("incomplete");
	const [reason, setReason] = (0, import_react.useState)("");
	const [internalNote, setInternalNote] = (0, import_react.useState)("");
	const [reportNotes, setReportNotes] = (0, import_react.useState)({});
	const reviewerRoles = [
		"admin",
		"university_admin",
		"college_admin",
		"dept_moderator"
	];
	const canReview = userProfile?.roles.some((role) => reviewerRoles.includes(role)) ?? false;
	const queueQuery = useQuery({
		queryKey: ["club-review-queue", status],
		enabled: canReview,
		queryFn: async () => {
			let request = supabase.from("club_verification_submissions").select("id, club_id, applicant_id, poster_path, event_photo_paths, college_id_path, applicant_notes, status, submission_type, proposed_changes, applicant_feedback, reviewer_id, reviewed_at, created_at, updated_at").order("created_at", { ascending: false }).range(0, 49);
			if (status !== "all") request = request.eq("status", status);
			const { data, error } = await request;
			if (error) throw error;
			const rows = data ?? [];
			const clubIds = [...new Set(rows.map((item) => item.club_id))];
			const { data: clubs, error: clubsError } = clubIds.length ? await supabase.from("clubs").select("id, name, description, category, university_id, college_id, organizer_name, organizer_role, public_contact_email, eligibility_type, eligibility_institution_ids, eligibility_details").in("id", clubIds) : {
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
			return rows.map((row) => {
				const club = (clubs ?? []).find((item) => item.id === row.club_id) ?? null;
				const university = (universities.data ?? []).find((item) => item.id === club?.university_id);
				const college = (colleges.data ?? []).find((item) => item.id === club?.college_id);
				return {
					...row,
					club,
					institutionName: [college?.name, university?.name].filter(Boolean).join(" · ")
				};
			});
		}
	});
	const countsQuery = useQuery({
		queryKey: ["club-review-counts"],
		enabled: canReview,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_verification_submissions").select("status");
			if (error) throw error;
			return (data ?? []).reduce((counts, row) => {
				counts[row.status] = (counts[row.status] ?? 0) + 1;
				return counts;
			}, {});
		}
	});
	const reportsQuery = useQuery({
		queryKey: ["club-review-reports"],
		enabled: canReview,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_reports").select("id, club_id, reporter_id, reason, description, status, created_at").in("status", ["open", "investigating"]).order("created_at", { ascending: false }).range(0, 49);
			if (error) throw error;
			const reports = data ?? [];
			const clubIds = [...new Set(reports.map((report) => report.club_id))];
			const { data: clubs, error: clubsError } = clubIds.length ? await supabase.from("clubs").select("id, name").in("id", clubIds) : {
				data: [],
				error: null
			};
			if (clubsError) throw clubsError;
			return reports.map((report) => ({
				...report,
				clubName: clubs?.find((club) => club.id === report.club_id)?.name ?? "Club"
			}));
		}
	});
	const current = (queueQuery.data ?? []).find((row) => row.id === selectedId) ?? null;
	const editProposal = current?.submission_type === "edit" ? readClubEditProposal(current.proposed_changes) : null;
	const reviewEligibilityInstitutionIds = current?.submission_type === "edit" ? editProposal?.eligibility_institution_ids ?? [] : current?.club?.eligibility_institution_ids ?? [];
	const reviewEligibilityInstitutionsQuery = useQuery({
		queryKey: ["club-review-eligibility-institutions", reviewEligibilityInstitutionIds],
		enabled: reviewEligibilityInstitutionIds.length > 0,
		staleTime: 300 * 1e3,
		queryFn: async () => {
			const [colleges, universities] = await Promise.all([supabase.from("colleges").select("id, name").is("deleted_at", null).in("id", reviewEligibilityInstitutionIds), supabase.from("universities").select("id, name").in("id", reviewEligibilityInstitutionIds)]);
			if (colleges.error) throw colleges.error;
			if (universities.error) throw universities.error;
			return [...(colleges.data ?? []).map((institution) => ({
				...institution,
				kind: "college"
			})), ...(universities.data ?? []).map((institution) => ({
				...institution,
				kind: "university"
			}))];
		}
	});
	const reviewEligibilityLabel = reviewEligibilityInstitutionIds.length === 0 ? "No institutions configured" : reviewEligibilityInstitutionsQuery.isError ? `Unable to load institution names: ${reviewEligibilityInstitutionsQuery.error.message}` : reviewEligibilityInstitutionsQuery.data ? reviewEligibilityInstitutionsQuery.data.map((item) => `${item.name} (${item.kind})`).join(", ") : "Loading institution names…";
	const clubLinksQuery = useQuery({
		queryKey: ["club-review-links", current?.club_id],
		enabled: !!current && current.submission_type !== "edit",
		retry: (failureCount, error) => !isAuthorizationError(error) && failureCount < 2,
		staleTime: 3e4,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_links").select("id, platform, url, review_status").eq("club_id", current.club_id);
			if (error) throw error;
			return dedupeClubLinks(data ?? []);
		}
	});
	const evidenceQuery = useQuery({
		queryKey: ["club-review-evidence", selectedId],
		enabled: !!current,
		queryFn: async () => {
			if (!current) return null;
			const paths = [
				current.poster_path,
				...current.event_photo_paths,
				current.college_id_path
			];
			const signed = await Promise.all(paths.map(async (path) => {
				const { data, error } = await supabase.storage.from("club-verification-private").createSignedUrl(path, 60);
				if (error) throw error;
				return data.signedUrl;
			}));
			return {
				poster: signed[0],
				events: signed.slice(1, -1),
				idCard: signed[signed.length - 1]
			};
		}
	});
	const auditQuery = useQuery({
		queryKey: ["club-review-audit", current?.club_id],
		enabled: !!current,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_audit_log").select("action, previous_status, new_status, reason, metadata, created_at").eq("club_id", current.club_id).order("created_at", { ascending: false }).limit(20);
			if (error) throw error;
			return data ?? [];
		}
	});
	const linkDecisionMutation = useMutation({
		mutationFn: async ({ linkId, decision }) => {
			const message = decision === "blocked" ? reason.trim() : null;
			if (decision === "blocked" && reason.trim().length < 5) throw new Error("Enter a reason before blocking a link.");
			if (!window.confirm(`Confirm ${decision === "blocked" ? "blocking" : "approving"} this external link?`)) return false;
			const { error } = await supabase.rpc("review_club_link", {
				_link_id: linkId,
				_decision: decision,
				_reason: message
			});
			if (error) throw error;
			return true;
		},
		onSuccess: (updated) => {
			if (!updated) return;
			toast.success("External link review saved.");
			queryClient.invalidateQueries({ queryKey: ["club-review-links", current?.club_id] });
			queryClient.invalidateQueries({ queryKey: ["club-review-audit", current?.club_id] });
			queryClient.invalidateQueries({ queryKey: ["club-links", current?.club_id] });
		},
		onError: (error) => toast.error("Link review failed", { description: error.message })
	});
	const reportDecisionMutation = useMutation({
		mutationFn: async ({ reportId, decision }) => {
			const notes = reportNotes[reportId]?.trim() ?? "";
			if (decision !== "investigating" && notes.length < 5) throw new Error("Enter a resolution reason of at least five characters.");
			if (decision === "suspended" && !window.confirm("Suspend this approved club and disable its public links?")) return false;
			const { error } = await supabase.rpc("review_club_report", {
				_report_id: reportId,
				_decision: decision,
				_notes: notes || null
			});
			if (error) throw error;
			return true;
		},
		onSuccess: (updated) => {
			if (!updated) return;
			toast.success("Report review saved.");
			queryClient.invalidateQueries({ queryKey: ["club-review-reports"] });
			queryClient.invalidateQueries({ queryKey: ["club-review-counts"] });
			queryClient.invalidateQueries({ queryKey: ["club-review-queue"] });
			queryClient.invalidateQueries({ queryKey: ["clubs-directory"] });
			queryClient.invalidateQueries({ queryKey: ["club-details"] });
		},
		onError: (error) => toast.error("Report review failed", { description: error.message })
	});
	const decisionMutation = useMutation({
		mutationFn: async (decision) => {
			if (!current) throw new Error("Select an application to review.");
			const reasonLabel = reviewReasonOptions.find((option) => option.value === reasonCategory)?.label ?? "";
			const applicantReason = reason.trim() ? `${reasonLabel}: ${reason.trim()}` : reasonLabel;
			if ([
				"more_info",
				"rejected",
				"suspended"
			].includes(decision) && (reasonCategory === "other" ? reason.trim().length < 5 : applicantReason.length < 5)) throw new Error(reasonCategory === "other" ? "Write an applicant-visible reason of at least five characters." : "Choose an applicant-visible reason.");
			if (!window.confirm(`Confirm ${decision.replaceAll("_", " ")} for ${current.club?.name ?? "this club"}?`)) return false;
			const { error } = await supabase.rpc("review_club_application", {
				_submission_id: current.id,
				_decision: decision,
				_reason: [
					"more_info",
					"rejected",
					"suspended"
				].includes(decision) ? applicantReason : null,
				_internal_note: internalNote.trim() || null
			});
			if (error) throw error;
			return true;
		},
		onSuccess: (updated) => {
			if (!updated) return;
			toast.success("Review decision saved.");
			setReason("");
			setReasonCategory("incomplete");
			setInternalNote("");
			queryClient.invalidateQueries({ queryKey: ["club-review-queue"] });
			queryClient.invalidateQueries({ queryKey: ["club-review-counts"] });
			queryClient.invalidateQueries({ queryKey: ["club-review-audit"] });
			queryClient.invalidateQueries({ queryKey: ["my-club-applications"] });
			queryClient.invalidateQueries({ queryKey: ["clubs-directory"] });
			queryClient.invalidateQueries({ queryKey: ["club-details"] });
		},
		onError: (error) => toast.error("Review action failed", { description: error.message })
	});
	(0, import_react.useEffect)(() => {
		if (queueQuery.isError) toast.error("Couldn't load review queue", { description: queueQuery.error.message });
	}, [queueQuery.isError, queueQuery.error]);
	if (profileLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club verification",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-muted-foreground",
			children: "Checking reviewer access…"
		})
	});
	if (!canReview) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club verification",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "mx-auto h-8 w-8 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-xl font-semibold",
					children: "Access restricted"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Your account is not authorized to review club applications."
				})
			]
		})
	});
	const rows = (queueQuery.data ?? []).filter((row) => `${row.club?.name ?? ""} ${row.institutionName} ${row.club?.organizer_name ?? ""}`.toLowerCase().includes(search.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club verification",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-primary",
						children: "CAMPONE MODERATION"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl font-bold",
						children: "Club verification"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Review evidence, verify applications, and keep campus communities trustworthy."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6",
					children: [
						{
							label: "Pending",
							key: "pending",
							icon: Clock3
						},
						{
							label: "Under review",
							key: "under_review",
							icon: FileCheckCorner
						},
						{
							label: "Needs information",
							key: "more_info",
							icon: TriangleAlert
						},
						{
							label: "Approved",
							key: "approved",
							icon: CircleCheck
						},
						{
							label: "Rejected",
							key: "rejected",
							icon: TriangleAlert
						},
						{
							label: "Suspended",
							key: "suspended",
							icon: Shield
						}
					].map(({ label, key, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-2xl font-bold",
							children: countsQuery.data?.[key] ?? "—"
						})]
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "min-w-0 rounded-2xl border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 border-b p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display font-semibold",
									children: "Applications"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: search,
									onChange: (event) => setSearch(event.target.value),
									placeholder: "Search clubs, organizers..."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: status,
									onValueChange: (value) => setStatus(value ?? "pending"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: statusOptions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: item,
										children: item === "all" ? "All statuses" : item.replaceAll("_", " ")
									}, item)) })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-[75vh] overflow-y-auto p-2",
							children: queueQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-5 text-sm text-muted-foreground",
								children: "Loading applications…"
							}) : queueQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 text-sm text-destructive",
								children: [queueQuery.error.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => void queueQuery.refetch(),
									children: "Retry"
								})]
							}) : rows.length ? rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedId(row.id),
								className: `mb-1 w-full rounded-xl border p-3 text-left transition hover:bg-muted/60 ${selectedId === row.id ? "border-primary bg-primary/5" : "border-transparent"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: row.club?.name ?? "Club application"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: row.status === "approved" ? "default" : "secondary",
											children: row.status.replaceAll("_", " ")
										})]
									}),
									row.submission_type === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "mt-2",
										children: "Listing edit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: [
											row.institutionName || row.club?.category,
											" · ",
											row.club?.organizer_name
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: ["Submitted ", new Date(row.created_at).toLocaleDateString()]
									})
								]
							}, row.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "No applications match these filters."
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "min-w-0 rounded-2xl border bg-card p-5 sm:p-6",
						children: !current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid min-h-72 place-items-center text-center text-sm text-muted-foreground",
							children: "Choose an application to review its details and private evidence."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-primary",
											children: current.submission_type === "edit" ? "Listing edit review" : "Application review"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-1 font-display text-2xl font-bold",
											children: editProposal?.name ?? current.club?.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: [
												current.institutionName,
												" · ",
												current.club?.category
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										children: current.status.replaceAll("_", " ")
									})]
								}),
								current.club && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
											label: "Organizer",
											value: `${current.club.organizer_name} — ${current.club.organizer_role}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
											label: "Contact",
											value: current.club.public_contact_email || "Not provided"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
											label: "Eligibility",
											value: current.club.eligibility_type === "selected_institutions" ? `Selected institutions: ${reviewEligibilityLabel}` : current.club.eligibility_details || (current.club.eligibility_type === "institution" ? "This institution only" : current.club.eligibility_type.replaceAll("_", " "))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
											label: "Description",
											value: current.club.description
										})
									]
								}),
								editProposal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "space-y-3 rounded-xl border border-primary/30 bg-primary/[0.03] p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: "Proposed public listing"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "These changes are not visible publicly unless approved."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Name",
												value: editProposal.name ?? "Not provided"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Category",
												value: editProposal.category ?? "Not provided"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Organizer",
												value: [editProposal.organizer_name, editProposal.organizer_role].filter(Boolean).join(" — ") || "Not provided"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Contact",
												value: editProposal.public_contact_email || "Not provided"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Eligibility",
												value: editProposal.eligibility_type === "selected_institutions" ? `Selected institutions: ${reviewEligibilityLabel}` : editProposal.eligibility_details || (editProposal.eligibility_type === "institution" ? "This institution only" : editProposal.eligibility_type?.replaceAll("_", " ") || "Not provided")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
												label: "Description",
												value: editProposal.description ?? "Not provided"
											})
										]
									})]
								}),
								current.applicant_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewField, {
									label: "Applicant notes",
									value: current.applicant_notes
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: current.submission_type === "edit" ? "Proposed external links" : "Submitted external links"
								}), current.submission_type === "edit" ? editProposal?.links.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-2",
									children: editProposal.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-lg border p-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium capitalize",
											children: link.platform
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "ml-2 break-all text-primary underline",
											href: link.url,
											target: "_blank",
											rel: "noopener noreferrer",
											referrerPolicy: "no-referrer",
											children: link.url
										})]
									}, `${link.platform}-${link.url}`))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "No external links proposed."
								}) : clubLinksQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "Loading links…"
								}) : clubLinksQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 space-y-1 text-sm text-destructive",
									role: "alert",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: isAuthorizationError(clubLinksQuery.error) ? "You don't have permission to review links for this club. Check your assigned reviewer role and institution scope." : "Couldn't load submitted club links." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "break-words text-xs",
										children: clubLinksQuery.error.message
									})]
								}) : clubLinksQuery.data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-2",
									children: clubLinksQuery.data.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium capitalize",
												children: link.platform
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												className: "ml-2 break-all text-primary underline",
												href: link.url,
												target: "_blank",
												rel: "noopener noreferrer",
												referrerPolicy: "no-referrer",
												children: link.url
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: link.review_status === "blocked" ? "destructive" : "secondary",
													children: link.review_status
												}),
												link.review_status !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "outline",
													disabled: linkDecisionMutation.isPending,
													onClick: () => linkDecisionMutation.mutate({
														linkId: link.id,
														decision: "approved"
													}),
													children: "Approve link"
												}),
												link.review_status !== "blocked" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "destructive",
													disabled: linkDecisionMutation.isPending,
													onClick: () => linkDecisionMutation.mutate({
														linkId: link.id,
														decision: "blocked"
													}),
													children: "Block link"
												})
											]
										})]
									}, link.id))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "No links were submitted."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: "Private evidence"
								}), evidenceQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "Creating short-lived secure previews…"
								}) : evidenceQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-destructive",
									children: evidenceQuery.error.message
								}) : evidenceQuery.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid gap-3 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidencePreview, {
											title: "Club poster",
											url: evidenceQuery.data.poster
										}),
										evidenceQuery.data.events.map((url, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidencePreview, {
											title: `Event photo ${index + 1}`,
											url
										}, url)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidencePreview, {
											title: "Organizer institution ID — private",
											url: evidenceQuery.data.idCard
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "review-reason",
											className: "text-sm font-medium",
											children: "Applicant-visible reason (required for more info/rejection/suspension)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: reasonCategory,
											onValueChange: (value) => setReasonCategory(value ?? "incomplete"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "mt-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a reason" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: reviewReasonOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: option.value,
												children: option.label
											}, option.value)) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "review-reason",
											value: reason,
											onChange: (event) => setReason(event.target.value),
											maxLength: 2e3,
											placeholder: reasonCategory === "other" ? "Explain the reason for the applicant (at least 5 characters)." : "Add specific details to help the applicant understand the decision (optional).",
											className: "mt-2"
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "review-note",
										className: "text-sm font-medium",
										children: "Internal reviewer note"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "review-note",
										value: internalNote,
										onChange: (event) => setInternalNote(event.target.value),
										maxLength: 2e3,
										className: "mt-2"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 border-t pt-4",
									children: [current.status !== "approved" && current.status !== "rejected" && current.status !== "suspended" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											onClick: () => decisionMutation.mutate("under_review"),
											disabled: decisionMutation.isPending,
											children: "Mark under review"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											onClick: () => decisionMutation.mutate("more_info"),
											disabled: decisionMutation.isPending,
											children: "Request more info"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											onClick: () => decisionMutation.mutate("rejected"),
											disabled: decisionMutation.isPending,
											children: "Reject"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											onClick: () => decisionMutation.mutate("approved"),
											disabled: decisionMutation.isPending,
											children: "Approve"
										})
									] }), current.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "destructive",
										onClick: () => decisionMutation.mutate("suspended"),
										disabled: decisionMutation.isPending,
										children: "Suspend club"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: "Decision history"
								}), auditQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "Loading audit history…"
								}) : auditQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-destructive",
									children: auditQuery.error.message
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-2",
									children: auditQuery.data?.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-lg bg-muted/50 p-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-medium",
												children: [
													item.action.replaceAll("_", " "),
													" ·",
													" ",
													new Date(item.created_at).toLocaleString()
												]
											}),
											item.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-muted-foreground",
												children: ["Applicant feedback: ", item.reason]
											}),
											typeof item.metadata === "object" && item.metadata && "internal_note" in item.metadata && typeof item.metadata.internal_note === "string" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-muted-foreground",
												children: ["Internal note: ", item.metadata.internal_note]
											})
										]
									}, `${item.action}-${item.created_at}`))
								})] })
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border bg-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Club reports"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Reports require human review and do not automatically suspend a club."
						})] }), reportsQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => void reportsQuery.refetch(),
							children: "Retry reports"
						})]
					}), reportsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Loading reports…"
					}) : reportsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-destructive",
						children: reportsQuery.error.message
					}) : reportsQuery.data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-3 lg:grid-cols-2",
						children: reportsQuery.data.map((report) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-xl border p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: report.clubName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											report.reason.replaceAll("_", " "),
											" · ",
											report.status,
											" ·",
											" ",
											new Date(report.created_at).toLocaleDateString()
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "sm",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `/clubs/${report.club_id}`,
											children: "View club"
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 whitespace-pre-wrap text-sm text-muted-foreground",
									children: report.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mt-3 block text-xs font-semibold",
									htmlFor: `report-notes-${report.id}`,
									children: "Resolution reason (required to close or suspend)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: `report-notes-${report.id}`,
									className: "mt-1",
									value: reportNotes[report.id] ?? "",
									onChange: (event) => setReportNotes((current) => ({
										...current,
										[report.id]: event.target.value
									}))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											disabled: reportDecisionMutation.isPending || report.status === "investigating",
											onClick: () => reportDecisionMutation.mutate({
												reportId: report.id,
												decision: "investigating"
											}),
											children: "Investigate"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											disabled: reportDecisionMutation.isPending,
											onClick: () => reportDecisionMutation.mutate({
												reportId: report.id,
												decision: "dismissed"
											}),
											children: "Dismiss"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											disabled: reportDecisionMutation.isPending,
											onClick: () => reportDecisionMutation.mutate({
												reportId: report.id,
												decision: "resolved"
											}),
											children: "Resolve"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "destructive",
											disabled: reportDecisionMutation.isPending,
											onClick: () => reportDecisionMutation.mutate({
												reportId: report.id,
												decision: "suspended"
											}),
											children: "Suspend club"
										})
									]
								})
							]
						}, report.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground",
						children: "No open club reports."
					})]
				})
			]
		})
	});
}
function readClubEditProposal(value) {
	const root = jsonRecord(value);
	const club = jsonRecord(root?.club);
	if (!club) return null;
	const links = Array.isArray(root?.links) ? root.links.flatMap((item) => {
		const link = jsonRecord(item);
		return typeof link?.platform === "string" && typeof link.url === "string" ? [{
			platform: link.platform,
			url: link.url
		}] : [];
	}) : [];
	return {
		name: jsonText(club.name),
		category: jsonText(club.category),
		description: jsonText(club.description),
		organizer_name: jsonText(club.organizer_name),
		organizer_role: jsonText(club.organizer_role),
		public_contact_email: jsonText(club.public_contact_email),
		eligibility_type: jsonText(club.eligibility_type),
		eligibility_institution_ids: Array.isArray(club.eligibility_institution_ids) ? club.eligibility_institution_ids.filter((id) => typeof id === "string") : [],
		eligibility_details: jsonText(club.eligibility_details),
		links: dedupeClubLinks(links)
	};
}
function jsonRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
}
function jsonText(value) {
	return typeof value === "string" ? value : null;
}
function ReviewField({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/40 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 whitespace-pre-wrap break-words text-sm",
			children: value
		})]
	});
}
function EvidencePreview({ title, url }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "overflow-hidden rounded-xl border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: url,
			alt: title,
			className: "max-h-64 w-full bg-muted object-contain"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "p-2 text-xs text-muted-foreground",
			children: title
		})]
	});
}
//#endregion
export { ClubVerificationAdmin as component };
