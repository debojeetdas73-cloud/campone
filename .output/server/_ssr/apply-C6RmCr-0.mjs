import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { C as ShieldCheck, It as ChevronRight, Lt as ChevronLeft, Pt as ChevronsUpDown, ft as FileImage, l as Upload, t as X, zt as Check } from "../_libs/lucide-react.mjs";
import { _ as PopoverTrigger, a as CommandInput, g as PopoverContent, h as Popover, i as CommandGroup, o as CommandItem, r as CommandEmpty, s as CommandList, t as Command$1 } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { n as normalizeClubLinkUrl } from "./club-links-CBmpvQrE.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
import { t as Route } from "./apply-CVOwvmk6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-C6RmCr-0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"Technical & Coding",
	"Robotics & Engineering",
	"Cultural & Music",
	"Arts & Photography",
	"Sports & Fitness",
	"Entrepreneurship",
	"Social Service",
	"Academic & Research",
	"Literature & Debate",
	"Other"
];
var emptyForm = {
	name: "",
	institutionId: "",
	category: "",
	description: "",
	establishedYear: "",
	organizerName: "",
	organizerRole: "",
	email: "",
	website: "",
	instagram: "",
	whatsapp: "",
	discord: "",
	eligibilityType: "everyone",
	eligibilityInstitutionIds: [],
	eligibilityDetails: "",
	authorized: false
};
function ClubApplication() {
	const { submission, edit = false } = Route.useSearch();
	const [step, setStep] = (0, import_react.useState)(0);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [evidence, setEvidence] = (0, import_react.useState)({
		poster: null,
		events: [],
		idCard: null,
		applicantNotes: "",
		existingPosterPath: null,
		existingEventPaths: [],
		existingIdCardPath: null
	});
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [institutionSearch, setInstitutionSearch] = (0, import_react.useState)("");
	const [debouncedInstitutionSearch, setDebouncedInstitutionSearch] = (0, import_react.useState)("");
	const [institutionPickerOpen, setInstitutionPickerOpen] = (0, import_react.useState)(false);
	const [eligibilityPickerOpen, setEligibilityPickerOpen] = (0, import_react.useState)(false);
	const [eligibilityInstitutionKind, setEligibilityInstitutionKind] = (0, import_react.useState)("all");
	const [eligibilityInstitutionSearch, setEligibilityInstitutionSearch] = (0, import_react.useState)("");
	const [debouncedEligibilityInstitutionSearch, setDebouncedEligibilityInstitutionSearch] = (0, import_react.useState)("");
	const [selectedInstitution, setSelectedInstitution] = (0, import_react.useState)(null);
	const applicationId = (0, import_react.useMemo)(() => submission ?? crypto.randomUUID(), [submission]);
	(0, import_react.useEffect)(() => {
		const timeout = window.setTimeout(() => setDebouncedInstitutionSearch(institutionSearch.trim()), 250);
		return () => window.clearTimeout(timeout);
	}, [institutionSearch]);
	(0, import_react.useEffect)(() => {
		const timeout = window.setTimeout(() => setDebouncedEligibilityInstitutionSearch(eligibilityInstitutionSearch.trim()), 250);
		return () => window.clearTimeout(timeout);
	}, [eligibilityInstitutionSearch]);
	const institutionSearchTerm = (eligibilityPickerOpen ? debouncedEligibilityInstitutionSearch : debouncedInstitutionSearch).replace(/[%_\\]/g, "").trim();
	const institutionQuery = useQuery({
		queryKey: ["club-application-institutions", institutionSearchTerm],
		enabled: institutionSearchTerm.length >= 2,
		staleTime: 300 * 1e3,
		gcTime: 1800 * 1e3,
		retry: 1,
		refetchOnWindowFocus: false,
		queryFn: async ({ signal }) => {
			const pattern = `%${institutionSearchTerm}%`;
			const [universityResult, collegeResult] = await Promise.all([supabase.from("universities").select("id, name").ilike("name", pattern).order("name").limit(51).abortSignal(signal), supabase.from("colleges").select("id, name, university_id").is("deleted_at", null).ilike("name", pattern).order("name").limit(51).abortSignal(signal)]);
			if (universityResult.error) throw universityResult.error;
			if (collegeResult.error) throw collegeResult.error;
			const universities = universityResult.data ?? [];
			const colleges = collegeResult.data ?? [];
			return {
				institutions: [...universities.slice(0, 50).map((item) => ({
					...item,
					kind: "university",
					university_id: item.id
				})), ...colleges.slice(0, 50).map((item) => ({
					...item,
					kind: "college"
				}))],
				hasMore: universities.length > 50 || colleges.length > 50
			};
		}
	});
	const selectedEligibilityInstitutionsQuery = useQuery({
		queryKey: ["club-selected-eligibility-institutions", form.eligibilityInstitutionIds],
		enabled: form.eligibilityInstitutionIds.length > 0,
		staleTime: 300 * 1e3,
		queryFn: async () => {
			const ids = form.eligibilityInstitutionIds;
			const [universities, colleges] = await Promise.all([supabase.from("universities").select("id, name").in("id", ids), supabase.from("colleges").select("id, name, university_id").is("deleted_at", null).in("id", ids)]);
			if (universities.error) throw universities.error;
			if (colleges.error) throw colleges.error;
			return [...(universities.data ?? []).map((item) => ({
				...item,
				kind: "university",
				university_id: item.id
			})), ...(colleges.data ?? []).map((item) => ({
				...item,
				kind: "college"
			}))];
		}
	});
	const selectedEligibilityInstitutions = (0, import_react.useMemo)(() => {
		const knownInstitutions = [...selectedEligibilityInstitutionsQuery.data ?? [], ...institutionQuery.data?.institutions ?? []];
		const selectedIds = new Set(form.eligibilityInstitutionIds);
		return knownInstitutions.filter((item, index) => selectedIds.has(item.id) && knownInstitutions.findIndex((candidate) => candidate.id === item.id && candidate.kind === item.kind) === index);
	}, [
		form.eligibilityInstitutionIds,
		institutionQuery.data?.institutions,
		selectedEligibilityInstitutionsQuery.data
	]);
	const existingApplicationQuery = useQuery({
		queryKey: [
			"club-application-resubmit",
			submission,
			edit
		],
		enabled: !!submission,
		queryFn: async () => {
			const { data: auth, error: authError } = await supabase.auth.getUser();
			if (authError) throw authError;
			if (!auth.user) throw new Error("Sign in to update this application.");
			const { data: row, error } = await supabase.from("club_verification_submissions").select("id, club_id, poster_path, event_photo_paths, college_id_path, applicant_notes, status, submission_type, proposed_changes").eq("id", submission).eq("applicant_id", auth.user.id).maybeSingle();
			if (error) throw error;
			if (!row || (edit ? row.status !== "approved" && !(row.status === "more_info" && row.submission_type === "edit") : row.status !== "more_info" || row.submission_type === "edit")) throw new Error("This application is not available for editing or resubmission.");
			const { data: club, error: clubError } = await supabase.from("clubs").select("name, university_id, college_id, category, description, established_year, organizer_name, organizer_role, public_contact_email, eligibility_type, eligibility_institution_ids, eligibility_details").eq("id", row.club_id).maybeSingle();
			if (clubError) throw clubError;
			if (!club) throw new Error("The club details for this application are unavailable.");
			const institutionPromise = (async () => {
				if (club.college_id) {
					const { data, error } = await supabase.from("colleges").select("id, name, university_id").eq("id", club.college_id).maybeSingle();
					if (error) throw error;
					if (!data) throw new Error("The club's college is unavailable.");
					return {
						...data,
						kind: "college"
					};
				}
				if (club.university_id) {
					const { data, error } = await supabase.from("universities").select("id, name").eq("id", club.university_id).maybeSingle();
					if (error) throw error;
					if (!data) throw new Error("The club's university is unavailable.");
					return {
						...data,
						kind: "university",
						university_id: data.id
					};
				}
				throw new Error("The club has no associated institution.");
			})();
			const [linksResult, institution, approvedSubmissionResult] = await Promise.all([
				supabase.from("club_links").select("platform, url, review_status").eq("club_id", row.club_id),
				institutionPromise,
				edit ? supabase.from("club_verification_submissions").select("id").eq("club_id", row.club_id).eq("applicant_id", auth.user.id).eq("status", "approved").order("reviewed_at", { ascending: false }).limit(1).maybeSingle() : Promise.resolve({
					data: { id: row.id },
					error: null
				})
			]);
			const { data: links, error: linksError } = linksResult;
			if (linksError) throw linksError;
			if (approvedSubmissionResult.error) throw approvedSubmissionResult.error;
			if (!approvedSubmissionResult.data) throw new Error("The approved club application is unavailable.");
			const proposal = asJsonObject(row.proposed_changes);
			const proposedClub = asJsonObject(proposal?.club);
			const proposedLinks = Array.isArray(proposal?.links) ? proposal.links.filter(isClubLinkProposal) : null;
			const clubDetails = proposedClub ? {
				...club,
				name: jsonString(proposedClub.name) ?? club.name,
				description: jsonString(proposedClub.description) ?? club.description,
				category: jsonString(proposedClub.category) ?? club.category,
				established_year: jsonString(proposedClub.established_year) ?? club.established_year?.toString() ?? null,
				organizer_name: jsonString(proposedClub.organizer_name) ?? club.organizer_name,
				organizer_role: jsonString(proposedClub.organizer_role) ?? club.organizer_role,
				public_contact_email: jsonString(proposedClub.public_contact_email) ?? club.public_contact_email,
				eligibility_type: jsonString(proposedClub.eligibility_type) ?? club.eligibility_type,
				eligibility_institution_ids: Array.isArray(proposedClub.eligibility_institution_ids) ? proposedClub.eligibility_institution_ids.filter((id) => typeof id === "string") : club.eligibility_institution_ids,
				eligibility_details: jsonString(proposedClub.eligibility_details) ?? club.eligibility_details
			} : club;
			const valueFor = (platform) => proposedLinks ? proposedLinks.find((link) => link.platform === platform)?.url ?? "" : links?.find((link) => link.platform === platform && (!edit || link.review_status === "approved"))?.url ?? "";
			return {
				row,
				club: clubDetails,
				institution,
				baseSubmissionId: approvedSubmissionResult.data.id,
				links: {
					website: valueFor("website"),
					instagram: valueFor("instagram"),
					whatsapp: valueFor("whatsapp"),
					discord: valueFor("discord")
				}
			};
		}
	});
	(0, import_react.useEffect)(() => {
		const application = existingApplicationQuery.data;
		if (!application) return;
		const { club } = application;
		setSelectedInstitution(application.institution);
		setForm({
			name: club.name,
			institutionId: club.college_id ?? club.university_id ?? "",
			category: club.category,
			description: club.description,
			establishedYear: club.established_year?.toString() ?? "",
			organizerName: club.organizer_name,
			organizerRole: club.organizer_role,
			email: club.public_contact_email ?? "",
			...application.links,
			eligibilityType: club.eligibility_type === "any_college" ? "everyone" : club.eligibility_type,
			eligibilityInstitutionIds: club.eligibility_institution_ids ?? [],
			eligibilityDetails: club.eligibility_details ?? "",
			authorized: false
		});
		setEvidence({
			poster: null,
			events: [],
			idCard: null,
			applicantNotes: application.row.applicant_notes ?? "",
			existingPosterPath: application.row.poster_path,
			existingEventPaths: application.row.event_photo_paths,
			existingIdCardPath: application.row.college_id_path
		});
	}, [existingApplicationQuery.data]);
	function set(key, value) {
		setForm((current) => ({
			...current,
			[key]: value
		}));
	}
	function checkStep() {
		if (step === 0) {
			if (!form.name.trim() || form.name.trim().length < 2) return fail("Enter the club name.");
			if (!selectedInstitution) return fail("Choose a valid college or university.");
			if (form.eligibilityType === "selected_institutions" && form.eligibilityInstitutionIds.length === 0) return fail("Select at least one college or university for club visibility.");
			if (!form.category) return fail("Choose a club category.");
			if (form.description.trim().length < 20) return fail("Add a description of at least 20 characters.");
			if (!form.organizerName.trim() || !form.organizerRole.trim()) return fail("Organizer name and role are required.");
			if (!form.authorized) return fail("Confirm that you are authorized to represent this club.");
			if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return fail("Enter a valid contact email.");
			for (const [platform, value] of [
				["website", form.website],
				["instagram", form.instagram],
				["whatsapp", form.whatsapp],
				["discord", form.discord]
			]) if (value && !validLink(platform, value)) return fail(`Enter a valid HTTPS ${platform} URL.`);
			const suppliedLinks = [
				form.website,
				form.instagram,
				form.whatsapp,
				form.discord
			].map((url) => url.trim()).filter(Boolean).map(normalizeClubLinkUrl);
			if (new Set(suppliedLinks).size !== suppliedLinks.length) return fail("Enter each club link only once.");
		}
		if (step === 1 && !evidence.poster && !evidence.existingPosterPath) return fail("Upload the official club poster.");
		if (step === 1 && evidence.events.length + evidence.existingEventPaths.length > 5) return fail("Upload no more than five event photos.");
		if (step === 1 && evidence.events.length + evidence.existingEventPaths.length < 1 && evidence.applicantNotes.trim().length < 10) return fail("Without an event photo, describe the faculty coordinator confirmation for manual review.");
		if (step === 2 && (!evidence.idCard && !evidence.existingIdCardPath || !consent)) return fail("Upload your institution ID and provide consent.");
		return true;
	}
	async function submit() {
		if (!checkStep()) return;
		setBusy(true);
		const { data: auth } = await supabase.auth.getUser();
		const userId = auth.user?.id;
		if (!userId || !selectedInstitution) {
			setBusy(false);
			toast.error("Your session expired. Sign in again to submit.");
			return;
		}
		const uploadedPaths = [];
		const uploadFile = async (file, slot) => {
			const extension = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
			const path = `${userId}/${applicationId}/${slot}/${crypto.randomUUID()}.${extension}`;
			const { error } = await supabase.storage.from("club-verification-private").upload(path, file, {
				contentType: file.type,
				upsert: false
			});
			if (error) throw error;
			uploadedPaths.push(path);
			return path;
		};
		try {
			const posterPath = evidence.poster ? await uploadFile(evidence.poster, "poster") : evidence.existingPosterPath;
			const eventPaths = [...evidence.existingEventPaths];
			for (const [index, file] of evidence.events.entries()) eventPaths.push(await uploadFile(file, `event-${index + 1}`));
			const idPath = evidence.idCard ? await uploadFile(evidence.idCard, "organizer-id") : evidence.existingIdCardPath;
			const links = [
				{
					platform: "website",
					url: form.website
				},
				{
					platform: "instagram",
					url: form.instagram
				},
				{
					platform: "whatsapp",
					url: form.whatsapp
				},
				{
					platform: "discord",
					url: form.discord
				}
			].filter((link) => link.url.trim());
			const payload = {
				club: {
					name: form.name.trim(),
					university_id: selectedInstitution.kind === "college" ? selectedInstitution.university_id : selectedInstitution.id,
					college_id: selectedInstitution.kind === "college" ? selectedInstitution.id : null,
					category: form.category,
					description: form.description.trim(),
					established_year: form.establishedYear,
					organizer_name: form.organizerName.trim(),
					organizer_role: form.organizerRole.trim(),
					public_contact_email: form.email.trim(),
					eligibility_type: form.eligibilityType,
					eligibility_institution_ids: form.eligibilityType === "selected_institutions" ? form.eligibilityInstitutionIds : [],
					eligibility_details: form.eligibilityDetails.trim(),
					authorized: form.authorized
				},
				evidence: {
					poster_path: posterPath,
					event_photo_paths: eventPaths,
					college_id_path: idPath,
					applicant_notes: evidence.applicantNotes.trim(),
					id_consent: consent
				},
				links
			};
			const { error } = submission && edit ? await supabase.rpc("submit_club_edit", {
				_club_id: existingApplicationQuery.data.row.club_id,
				_base_submission_id: existingApplicationQuery.data.baseSubmissionId,
				_submission_id: applicationId,
				_payload: payload
			}) : submission ? await supabase.rpc("resubmit_club_application", {
				_submission_id: applicationId,
				_payload: payload
			}) : await supabase.rpc("submit_club_application", {
				_application_id: applicationId,
				_payload: payload
			});
			if (error) throw error;
			setStep(4);
		} catch (error) {
			if (uploadedPaths.length) {
				const { error: cleanupError } = await supabase.storage.from("club-verification-private").remove(uploadedPaths);
				if (cleanupError) console.error("Unable to clean up failed club application uploads", cleanupError);
			}
			toast.error("Application wasn't submitted", { description: error instanceof Error ? error.message : "Please try again." });
		} finally {
			setBusy(false);
		}
	}
	function fail(message) {
		toast.error(message);
		return false;
	}
	if (submission && existingApplicationQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: edit ? "Edit club listing" : "Update club application",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-muted-foreground",
			children: "Loading your application…"
		})
	});
	if (submission && existingApplicationQuery.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: edit ? "Edit club listing" : "Update club application",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-xl font-semibold",
					children: "Application unavailable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-destructive",
					children: existingApplicationQuery.error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-4",
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/clubs/my-applications",
						children: "Back to my applications"
					})
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: edit ? "Edit club listing" : submission ? "Update club application" : "List Your Club",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 py-7 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: "CAMPONE CLUBS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 font-display text-3xl font-bold",
							children: edit ? "Edit your club listing" : submission ? "Update your application" : "Club verification"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Share your club details and evidence.",
								" ",
								edit ? "Your proposed edits will not change the public listing until they are approved." : "Your listing stays private until our team approves it."
							]
						})
					]
				}),
				step < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-6 grid grid-cols-4 gap-2",
					"aria-label": `Step ${step + 1} of 4`,
					children: [
						"Club details",
						"Evidence",
						"Organizer ID",
						"Review"
					].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `border-t-2 pt-2 text-[11px] font-semibold sm:text-xs ${index <= step ? "border-primary text-primary" : "border-muted text-muted-foreground"}`,
						children: [
							index + 1,
							". ",
							label
						]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border bg-card p-5 shadow-sm sm:p-7",
					children: [
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Club details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Club name",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: form.name,
												onChange: (event) => set("name", event.target.value),
												maxLength: 100
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
											label: "Club's institution",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
												open: institutionPickerOpen,
												onOpenChange: setInstitutionPickerOpen,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
													asChild: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														type: "button",
														variant: "outline",
														role: "combobox",
														"aria-expanded": institutionPickerOpen,
														disabled: edit,
														className: "w-full justify-between font-normal",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate",
															children: selectedInstitution ? `${selectedInstitution.name} (${selectedInstitution.kind})` : "Search for and select the club's institution"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
													align: "start",
													className: "w-[--radix-popover-trigger-width] max-w-[calc(100vw-2rem)] p-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
														shouldFilter: false,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, {
																value: institutionSearch,
																onValueChange: setInstitutionSearch,
																placeholder: "Search by institution name..."
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandList, { children: institutionSearchTerm.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Type at least 2 characters to search." }) : institutionQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Couldn't load institutions." }) : institutionQuery.isFetching && !institutionQuery.data?.institutions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Searching institutions..." }) : !institutionQuery.data?.institutions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No matching institutions found." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
																heading: "Matching institutions",
																children: institutionQuery.data.institutions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
																	value: `${item.name} ${item.kind}`,
																	onSelect: () => {
																		setSelectedInstitution(item);
																		set("institutionId", item.id);
																		setInstitutionPickerOpen(false);
																		setInstitutionSearch("");
																	},
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `mr-2 h-4 w-4 ${selectedInstitution?.id === item.id && selectedInstitution.kind === item.kind ? "opacity-100" : "opacity-0"}` }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "min-w-0 truncate",
																			children: item.name
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "ml-auto shrink-0 text-xs text-muted-foreground",
																			children: item.kind
																		})
																	]
																}, `${item.kind}-${item.id}`))
															}) }),
															institutionQuery.data?.hasMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "border-t px-3 py-2 text-xs text-muted-foreground",
																children: "Showing the first 50 matches of each type. Refine your search for more specific results."
															}),
															institutionQuery.isError && institutionSearchTerm.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2 border-t p-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs text-destructive",
																	children: institutionQuery.error.message
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	type: "button",
																	size: "sm",
																	variant: "outline",
																	onClick: () => void institutionQuery.refetch(),
																	children: "Retry"
																})]
															})
														]
													})
												})]
											}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "The club institution can’t be changed through a listing edit."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Category",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: form.category,
												onValueChange: (value) => set("category", value ?? ""),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a category" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: item,
													children: item
												}, item)) })]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Established year (optional)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: "1800",
												max: (/* @__PURE__ */ new Date()).getFullYear(),
												value: form.establishedYear,
												onChange: (event) => set("establishedYear", event.target.value)
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Description",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										value: form.description,
										onChange: (event) => set("description", event.target.value),
										rows: 4,
										maxLength: 4e3,
										placeholder: "What does your club do, and who should join?"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Organizer full name",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: form.organizerName,
												onChange: (event) => set("organizerName", event.target.value)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Organizer role",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: form.organizerRole,
												onChange: (event) => set("organizerRole", event.target.value),
												placeholder: "e.g. President"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Public contact email (optional)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "email",
												value: form.email,
												onChange: (event) => set("email", event.target.value)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Eligibility",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: form.eligibilityType,
												onValueChange: (value) => set("eligibilityType", value ?? "everyone"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "everyone",
														children: "Open to everyone"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "institution",
														children: "This institution only"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "selected_institutions",
														children: "Selected institutions"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "application",
														children: "Application or organizer approval"
													})
												] })]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-emerald-600/20 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-100 sm:col-span-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold",
													children: "What students will see"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1",
													children: form.eligibilityType === "institution" ? `Only students at ${selectedInstitution?.name ?? "the institution selected above"} can discover this club.` : form.eligibilityType === "selected_institutions" ? "Only students belonging to the colleges or universities you select below can discover this club." : form.eligibilityType === "application" ? "Students can discover this club, but should apply or get organizer approval to join." : "Students from every institution can discover this club."
												}),
												form.eligibilityType === "institution" && !selectedInstitution && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 font-medium",
													children: "Select the exact college or university above to set the visibility scope."
												}),
												form.eligibilityType === "selected_institutions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-4 space-y-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-medium",
															children: "Choose one or more institutions"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[160px_minmax(0,1fr)]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
																value: eligibilityInstitutionKind,
																onValueChange: (value) => {
																	setEligibilityInstitutionKind(value === "college" || value === "university" ? value : "all");
																	setEligibilityInstitutionSearch("");
																	setDebouncedEligibilityInstitutionSearch("");
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
																	className: "min-w-0 border-emerald-700/20 bg-background text-foreground",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																		value: "all",
																		children: "All institutions"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																		value: "college",
																		children: "Colleges"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																		value: "university",
																		children: "Universities"
																	})
																] })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
																open: eligibilityPickerOpen,
																onOpenChange: (open) => {
																	setEligibilityPickerOpen(open);
																	if (!open) setEligibilityInstitutionSearch("");
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
																	asChild: true,
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																		type: "button",
																		variant: "outline",
																		className: "w-full min-w-0 justify-between gap-2 border-emerald-700/20 bg-background text-foreground",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "min-w-0 truncate",
																			children: "Search and add institutions"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "h-4 w-4 shrink-0 opacity-50" })]
																	})
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
																	align: "start",
																	className: "w-[--radix-popover-trigger-width] max-w-[calc(100vw-2rem)] p-0",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
																		shouldFilter: false,
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, {
																			value: eligibilityInstitutionSearch,
																			onValueChange: setEligibilityInstitutionSearch,
																			placeholder: "Type at least 2 characters..."
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandList, { children: institutionSearchTerm.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Type at least 2 characters to search." }) : institutionQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Couldn't load institutions." }) : institutionQuery.isFetching && !institutionQuery.data?.institutions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Searching institutions..." }) : (() => {
																			const matches = (institutionQuery.data?.institutions ?? []).filter((item) => eligibilityInstitutionKind === "all" || item.kind === eligibilityInstitutionKind);
																			return matches.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
																				heading: "Matching institutions",
																				children: matches.map((item) => {
																					const selected = form.eligibilityInstitutionIds.includes(item.id);
																					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
																						value: `${item.name} ${item.kind}`,
																						onSelect: () => {
																							if (!selected && form.eligibilityInstitutionIds.length >= 50) {
																								toast.error("You can select up to 50 institutions.");
																								return;
																							}
																							set("eligibilityInstitutionIds", selected ? form.eligibilityInstitutionIds.filter((id) => id !== item.id) : [...form.eligibilityInstitutionIds, item.id]);
																						},
																						children: [
																							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																								className: `mr-2 grid h-4 w-4 shrink-0 place-items-center rounded-sm border border-primary ${selected ? "bg-primary text-primary-foreground" : "bg-background"}`,
																								children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" })
																							}),
																							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																								className: "min-w-0 truncate",
																								children: item.name
																							}),
																							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																								className: "ml-auto shrink-0 text-xs text-muted-foreground",
																								children: item.kind
																							})
																						]
																					}, `${item.kind}-${item.id}`);
																				})
																			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandEmpty, { children: [
																				"No matching",
																				" ",
																				eligibilityInstitutionKind === "all" ? "institutions" : eligibilityInstitutionKind + "s",
																				" ",
																				"found."
																			] });
																		})() })]
																	})
																})]
															})]
														}),
														selectedEligibilityInstitutions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex flex-wrap gap-2",
															children: selectedEligibilityInstitutions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => set("eligibilityInstitutionIds", form.eligibilityInstitutionIds.filter((id) => id !== item.id)),
																className: "rounded-full border border-emerald-700/20 bg-background px-3 py-1 text-xs text-foreground hover:bg-emerald-500/10",
																children: [
																	item.name,
																	" (",
																	item.kind,
																	") ×"
																]
															}, `${item.kind}-${item.id}`))
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs",
															children: "No institutions selected. Search above and select at least one."
														})
													]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Eligibility details (optional)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.eligibilityDetails,
										onChange: (event) => set("eligibilityDetails", event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Official website (HTTPS)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "url",
												value: form.website,
												onChange: (event) => set("website", event.target.value),
												placeholder: "https://"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Instagram profile",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "url",
												value: form.instagram,
												onChange: (event) => set("instagram", event.target.value),
												placeholder: "https://instagram.com/..."
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "WhatsApp group",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "url",
												value: form.whatsapp,
												onChange: (event) => set("whatsapp", event.target.value),
												placeholder: "https://chat.whatsapp.com/..."
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Discord invite",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "url",
												value: form.discord,
												onChange: (event) => set("discord", event.target.value),
												placeholder: "https://discord.gg/..."
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 rounded-xl border p-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.authorized,
										onChange: (event) => set("authorized", event.target.checked),
										className: "mt-1 accent-primary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I am authorized to submit this application on behalf of this club." })]
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Club evidence"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Upload an official club poster and one to five photos from an event, meeting, workshop, or activity. JPG, PNG, and WebP up to 8 MB each."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileField, {
									label: "Official poster",
									file: evidence.poster,
									onChange: (file) => setEvidence((current) => ({
										...current,
										poster: file
									}))
								}),
								!evidence.poster && evidence.existingPosterPath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "-mt-3 text-xs text-muted-foreground",
									children: "An existing private poster will be reused unless you replace it."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
									"Event photos (",
									evidence.events.length + evidence.existingEventPaths.length,
									"/5)"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 space-y-2",
									children: [
										evidence.existingEventPaths.map((path, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-lg border p-2 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileImage, { className: "h-4 w-4 text-primary" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "min-w-0 flex-1 truncate",
													children: ["Saved evidence photo ", index + 1]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove saved event photo ${index + 1}`,
													onClick: () => setEvidence((current) => ({
														...current,
														existingEventPaths: current.existingEventPaths.filter((_, i) => i !== index)
													})),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
												})
											]
										}, path)),
										evidence.events.map((file, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 rounded-lg border p-2 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePreview, {
													file,
													className: "h-12 w-12 rounded-md object-cover"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileImage, { className: "h-4 w-4 text-primary" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "min-w-0 flex-1 truncate",
													children: file.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-label": `Remove ${file.name}`,
													onClick: () => setEvidence((current) => ({
														...current,
														events: current.events.filter((_, i) => i !== index)
													})),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
												})
											]
										}, `${file.name}-${index}`)),
										evidence.events.length + evidence.existingEventPaths.length < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											multiple: true,
											onChange: (event) => {
												const chosen = Array.from(event.target.files ?? []);
												const remaining = 5 - evidence.events.length - evidence.existingEventPaths.length;
												if (chosen.length > remaining) toast.error(`You can add ${remaining} more event photo(s).`);
												const valid = chosen.slice(0, remaining).filter((file) => checkImage(file));
												setEvidence((current) => ({
													...current,
													events: [...current.events, ...valid].slice(0, 5)
												}));
												event.target.value = "";
											}
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-muted-foreground",
									children: "New clubs without event photos must describe the faculty coordinator confirmation below. The application will remain pending for manual review."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "club-evidence-notes",
										children: "Evidence notes or faculty coordinator confirmation"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "club-evidence-notes",
										value: evidence.applicantNotes,
										onChange: (event) => setEvidence((current) => ({
											...current,
											applicantNotes: event.target.value
										})),
										maxLength: 2e3,
										rows: 3,
										placeholder: "Explain evidence context or provide faculty coordinator confirmation details."
									})]
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Organizer verification"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), " Your ID stays private"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-muted-foreground",
										children: "Only authorized CampOne club reviewers can access the ID image for verification. It is never shown on the public club page. Before launch, the operator must publish the retention duration and configure deletion after the review/appeal period; until then, this feature is not ready for production use."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileField, {
									label: "Photo of your institution ID card",
									file: evidence.idCard,
									onChange: (file) => setEvidence((current) => ({
										...current,
										idCard: file
									}))
								}),
								!evidence.idCard && evidence.existingIdCardPath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "-mt-3 text-xs text-muted-foreground",
									children: "An existing private ID image will be reused unless you replace it."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: consent,
										onChange: (event) => setConsent(event.target.checked),
										className: "mt-1 accent-primary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I consent to authorized CampOne reviewers accessing this document for club verification." })]
								})
							]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Review your application"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Club",
									value: `${form.name} · ${selectedInstitution?.name ?? "Institution"} · ${form.category}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Description",
									value: form.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Organizer",
									value: `${form.organizerName} (${form.organizerRole})`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Eligibility",
									value: form.eligibilityDetails || form.eligibilityType.replaceAll("_", " ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Evidence",
									value: `${evidence.poster?.name ?? (evidence.existingPosterPath ? "Existing poster" : "No poster")} · ${evidence.events.length + evidence.existingEventPaths.length} event photo(s) · ${evidence.idCard?.name ?? (evidence.existingIdCardPath ? "Existing private ID image" : "No ID image")}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Summary, {
									label: "Submitted links",
									value: [
										form.website,
										form.instagram,
										form.whatsapp,
										form.discord
									].filter(Boolean).join(" · ") || "No external links"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border bg-muted/40 p-4 text-sm text-muted-foreground",
									children: "Submitting creates a private application. Your club is not visible to students unless it is approved."
								})
							]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-8 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-7 w-7" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-5 font-display text-2xl font-bold",
									children: edit ? "Edits submitted for approval" : submission ? "Application resubmitted" : "Application submitted"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground",
									children: edit ? "Your proposed changes have been submitted for review. Your current public listing stays unchanged unless a reviewer approves the edits." : submission ? "Your updated application has been submitted successfully and returned to the verification queue. The club remains private while it is reviewed." : "Your application has been submitted successfully. Your club will remain private while our verification team reviews your information. You will receive a notification when a decision is made. Once approved, your club will become publicly visible on CampOne."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/clubs/my-applications",
										children: "View my applications"
									})
								})
							]
						}),
						step < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-col-reverse justify-between gap-2 border-t pt-5 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								disabled: step === 0 || busy,
								onClick: () => setStep((current) => current - 1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 h-4 w-4" }), "Back"]
							}), step < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => {
									if (checkStep()) setStep((current) => current + 1);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continue" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-1 h-4 w-4" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => void submit(),
								disabled: busy,
								children: busy ? "Submitting securely…" : submission ? edit ? "Submit edits for approval" : "Resubmit for Verification" : "Submit for Verification"
							})]
						})
					]
				})
			]
		})
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), children]
	});
}
function Summary({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 border-b pb-3 sm:grid-cols-[150px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-semibold",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "break-words text-sm text-muted-foreground",
			children: value
		})]
	});
}
function FileField({ label, file, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-center gap-3 rounded-xl border border-dashed p-4",
			children: [
				file ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePreview, {
					file,
					className: "h-20 w-20 rounded-lg object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "file",
					accept: "image/jpeg,image/png,image/webp",
					onChange: (event) => {
						const next = event.target.files?.[0] ?? null;
						if (next && checkImage(next)) onChange(next);
						event.target.value = "";
					}
				}),
				file && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-full truncate text-xs text-muted-foreground",
					children: file.name
				})
			]
		}),
		file && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(null),
			className: "mt-2 text-xs font-medium text-destructive",
			children: "Remove file"
		})
	] });
}
function FilePreview({ file, className }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const objectUrl = URL.createObjectURL(file);
		setUrl(objectUrl);
		return () => URL.revokeObjectURL(objectUrl);
	}, [file]);
	return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: `Preview of ${file.name}`,
		className
	}) : null;
}
function checkImage(file) {
	if (![
		"image/jpeg",
		"image/png",
		"image/webp"
	].includes(file.type)) {
		toast.error("Choose a JPG, PNG, or WebP image.");
		return false;
	}
	if (file.size > 8 * 1024 * 1024) {
		toast.error("Each image must be 8 MB or smaller.");
		return false;
	}
	return true;
}
function asJsonObject(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
}
function jsonString(value) {
	return typeof value === "string" ? value : null;
}
function isClubLinkProposal(value) {
	const link = asJsonObject(value);
	return typeof link?.platform === "string" && typeof link.url === "string";
}
function validLink(platform, value) {
	try {
		const url = new URL(value);
		if (url.protocol !== "https:") return false;
		const host = url.hostname.toLowerCase();
		if (platform === "instagram") return ["instagram.com", "www.instagram.com"].includes(host);
		if (platform === "whatsapp") return [
			"chat.whatsapp.com",
			"wa.me",
			"whatsapp.com",
			"www.whatsapp.com"
		].includes(host);
		if (platform === "discord") return [
			"discord.gg",
			"discord.com",
			"www.discord.com"
		].includes(host);
		return !!host;
	} catch {
		return false;
	}
}
//#endregion
export { ClubApplication as component };
