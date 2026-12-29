import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { E as Search, Gt as Building2, Qt as BadgeCheck, nt as Heart, r as Users } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clubs-gUDXoC7w.js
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
function ClubsDirectory() {
	const { data: profileData } = useProfile();
	const queryClient = useQueryClient();
	const [tab, setTab] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [showAllCategories, setShowAllCategories] = (0, import_react.useState)(false);
	const [institution, setInstitution] = (0, import_react.useState)("all");
	const [institutionKind, setInstitutionKind] = (0, import_react.useState)("all");
	const [page, setPage] = (0, import_react.useState)(0);
	const profile = profileData?.profile;
	const institutionId = profile?.college_id ?? profile?.university_id ?? null;
	const institutionsQuery = useQuery({
		queryKey: ["club-institutions"],
		staleTime: 300 * 1e3,
		gcTime: 1800 * 1e3,
		retry: 1,
		refetchOnWindowFocus: false,
		queryFn: async () => {
			const [universities, colleges] = await Promise.all([supabase.from("universities").select("id, name").order("name"), supabase.from("colleges").select("id, name, university_id").is("deleted_at", null).order("name")]);
			if (universities.error) throw universities.error;
			if (colleges.error) throw colleges.error;
			return {
				universities: universities.data ?? [],
				colleges: colleges.data ?? []
			};
		}
	});
	const institutionUniversityId = profile?.university_id ?? institutionsQuery.data?.colleges.find((item) => item.id === profile?.college_id)?.university_id ?? null;
	const availableInstitutions = [...institutionKind !== "college" ? (institutionsQuery.data?.universities ?? []).map((item) => ({
		...item,
		kind: "university"
	})) : [], ...institutionKind !== "university" ? (institutionsQuery.data?.colleges ?? []).map((item) => ({
		...item,
		kind: "college"
	})) : []];
	const authQuery = useQuery({
		queryKey: ["club-directory-user"],
		queryFn: async () => {
			const { data, error } = await supabase.auth.getUser();
			if (error) throw error;
			return data.user?.id ?? null;
		}
	});
	const followsQuery = useQuery({
		queryKey: ["club-follows", authQuery.data],
		enabled: !!authQuery.data,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_follows").select("club_id").eq("user_id", authQuery.data);
			if (error) throw error;
			return new Set((data ?? []).map((row) => row.club_id));
		}
	});
	const followedClubIds = (0, import_react.useMemo)(() => [...followsQuery.data ?? []].sort(), [followsQuery.data]);
	const clubsQuery = useQuery({
		queryKey: [
			"clubs-directory",
			tab,
			page,
			institution,
			institutionKind,
			category,
			profile?.college_id,
			institutionUniversityId,
			followedClubIds,
			availableInstitutions
		],
		enabled: tab !== "following" || authQuery.isFetched && (!authQuery.data || followsQuery.isSuccess),
		refetchInterval: 6e4,
		queryFn: async () => {
			let request = supabase.from("clubs").select("id, name, description, category, university_id, college_id, eligibility_type, eligibility_details, status, created_at").eq("status", "approved").order("created_at", { ascending: false });
			let myCampFilter = null;
			if (tab === "my-camp") if (profile?.college_id) myCampFilter = `college_id.eq.${profile.college_id}`;
			else if (profile?.university_id) myCampFilter = `and(college_id.is.null,university_id.eq.${profile.university_id})`;
			else return {
				clubs: [],
				hasMore: false
			};
			else if (tab === "following") {
				if (!followedClubIds.length) return {
					clubs: [],
					hasMore: false
				};
				request = request.in("id", followedClubIds);
			}
			let selectedInstitutionFilter = null;
			if (institution !== "all") {
				const selected = availableInstitutions.find((item) => item.id === institution);
				if (selected?.kind === "college") selectedInstitutionFilter = `or(college_id.eq.${selected.id},and(college_id.is.null,university_id.eq.${selected.university_id}))`;
				else if (selected) selectedInstitutionFilter = `and(college_id.is.null,university_id.eq.${selected.id})`;
			}
			if (myCampFilter && selectedInstitutionFilter) request = request.or(`and(${myCampFilter},${selectedInstitutionFilter})`);
			else if (myCampFilter) request = request.or(myCampFilter);
			else if (selectedInstitutionFilter) request = request.or(selectedInstitutionFilter);
			if (institutionKind === "college") request = request.not("college_id", "is", null);
			if (institutionKind === "university") request = request.is("college_id", null);
			if (category !== "all") request = request.eq("category", category);
			const start = page * 24;
			const { data, error } = await request.range(start, start + 24);
			if (error) throw error;
			const rows = data ?? [];
			return {
				clubs: rows.slice(0, 24),
				hasMore: rows.length > 24
			};
		}
	});
	const followMutation = useMutation({
		mutationFn: async ({ clubId, following }) => {
			if (!authQuery.data) throw new Error("Sign in to follow clubs.");
			const result = following ? await supabase.from("club_follows").delete().eq("user_id", authQuery.data).eq("club_id", clubId) : await supabase.from("club_follows").insert({
				user_id: authQuery.data,
				club_id: clubId
			});
			if (result.error) throw result.error;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["club-follows"] });
		},
		onError: (error) => toast.error("Couldn't update your followed clubs", { description: error.message })
	});
	const clubs = (0, import_react.useMemo)(() => clubsQuery.data?.clubs ?? [], [clubsQuery.data?.clubs]);
	const filtered = (0, import_react.useMemo)(() => {
		let result = clubs;
		const term = search.trim().toLowerCase();
		if (term) {
			const collegeNames = institutionsQuery.data?.colleges ?? [];
			const universityNames = institutionsQuery.data?.universities ?? [];
			result = result.filter((club) => {
				const institutionName = [collegeNames.find((item) => item.id === club.college_id)?.name, universityNames.find((item) => item.id === club.university_id)?.name].filter(Boolean).join(" ");
				return `${club.name} ${club.description} ${club.category} ${institutionName}`.toLowerCase().includes(term);
			});
		}
		return result;
	}, [
		clubs,
		institutionsQuery.data,
		search
	]);
	const tabs = [
		{
			key: "my-camp",
			label: "My Camp"
		},
		{
			key: "following",
			label: "Following"
		},
		{
			key: "all",
			label: "Explore All"
		}
	];
	const isDirectoryLoading = clubsQuery.isLoading || tab === "following" && (authQuery.isLoading || !!authQuery.data && followsQuery.isLoading);
	const institutionName = (club) => {
		const college = institutionsQuery.data?.colleges.find((item) => item.id === club.college_id);
		const university = institutionsQuery.data?.universities.find((item) => item.id === club.university_id);
		return [college?.name, university?.name].filter(Boolean).join(" · ") || "Institution";
	};
	const institutionGroups = (() => {
		const groups = /* @__PURE__ */ new Map();
		for (const club of filtered) {
			const name = institutionName(club);
			groups.set(name, [...groups.get(name) ?? [], club]);
		}
		return [...groups.entries()];
	})();
	const renderClubCard = (club) => {
		const isFollowing = followsQuery.data?.has(club.id) ?? false;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary",
					"aria-hidden": "true",
					children: club.name.slice(0, 1).toUpperCase()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: club.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-3.5 w-3.5" }), " Verified"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary",
									children: club.category
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 flex items-center gap-1.5 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-3.5 w-3.5 shrink-0" }),
								institutionName(club),
								" · Eligibility:",
								" ",
								club.eligibility_details || (club.eligibility_type === "institution" ? "This institution only" : club.eligibility_type.replaceAll("_", " "))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 line-clamp-2 text-sm text-muted-foreground",
							children: club.description
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 gap-2 sm:ml-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "h-10 w-10 px-0",
						"aria-label": isFollowing ? `Unfollow ${club.name}` : `Follow ${club.name}`,
						disabled: followMutation.isPending || !authQuery.data,
						onClick: () => followMutation.mutate({
							clubId: club.id,
							following: isFollowing
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${isFollowing ? "fill-current text-primary" : ""}` })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "h-10 rounded-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/clubs/${club.id}`,
							children: "View club"
						})
					})]
				})
			]
		}, club.id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Clubs & Communities",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col justify-between gap-5 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-[0.18em] text-primary",
						children: "Your student community"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Clubs & Communities"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Find your community. Explore your interests. Connect beyond your campus."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "shrink-0 rounded-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/clubs/apply",
						children: "List your club"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-5 lg:grid-cols-[264px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-6 rounded-2xl border bg-card p-5 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: "Filters"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-xs font-semibold text-primary underline",
								onClick: () => {
									setSearch("");
									setCategory("all");
									setInstitution("all");
									setInstitutionKind("all");
									setPage(0);
								},
								children: "Clear all"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: search,
								onChange: (event) => {
									setSearch(event.target.value);
									setPage(0);
								},
								placeholder: "Search clubs, interests...",
								className: "h-10 rounded-xl pl-9"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "mb-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
								children: "Category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: (showAllCategories ? categories : categories.slice(0, 6)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-start gap-2.5 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: category === item,
										onChange: () => {
											setCategory(category === item ? "all" : item);
											setPage(0);
										},
										className: "mt-0.5 accent-primary"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
								}, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-3 text-xs font-semibold text-primary underline",
								onClick: () => setShowAllCategories((value) => !value),
								children: showAllCategories ? "Show fewer" : "Show more"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
								children: "Institution type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: institutionKind,
								onValueChange: (value) => {
									setInstitutionKind(value === "college" || value === "university" ? value : "all");
									setInstitution("all");
									setPage(0);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-10 rounded-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Colleges and universities"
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
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
								children: "Institution"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: institution,
								onValueChange: (value) => {
									setInstitution(value ?? "all");
									setPage(0);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-10 rounded-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: institutionKind === "college" ? "All colleges" : institutionKind === "university" ? "All universities" : "All institutions" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "all",
									children: institutionKind === "college" ? "All colleges" : institutionKind === "university" ? "All universities" : "All institutions"
								}), availableInstitutions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: item.id,
									children: [
										item.name,
										" (",
										item.kind,
										")"
									]
								}, item.id))] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-t pt-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verified clubs only" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
								className: "h-4 w-4 text-emerald-600",
								"aria-label": "Verified clubs only"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 overflow-x-auto rounded-xl bg-muted/70 p-1",
							role: "tablist",
							"aria-label": "Club discovery",
							children: tabs.map(({ key, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": tab === key,
								onClick: () => {
									setTab(key);
									setPage(0);
								},
								className: `whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: label
							}, key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between text-xs text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filtered.length + (clubsQuery.data?.hasMore ? "+" : ""), " clubs found"] })
						}),
						!institutionId && tab !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground",
							children: "Select your institution in your profile to personalize club discovery. Explore All remains available."
						}),
						isDirectoryLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: Array.from({ length: 4 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-2xl border bg-card" }, index))
						}) : clubsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-destructive/30 p-8 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: "Couldn't load clubs."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: clubsQuery.error.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "mt-4",
									onClick: () => void clubsQuery.refetch(),
									children: "Try again"
								})
							]
						}) : filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [tab === "all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-7",
							children: institutionGroups.map(([name, groupClubs]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 border-b pb-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4 text-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-semibold",
											children: name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												groupClubs.length,
												" ",
												groupClubs.length === 1 ? "club" : "clubs"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: groupClubs.map(renderClubCard)
								})]
							}, name))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: filtered.map(renderClubCard)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: page === 0,
								onClick: () => setPage((current) => current - 1),
								children: "Previous"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: !clubsQuery.data?.hasMore,
								onClick: () => setPage((current) => current + 1),
								children: "Load more"
							})]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-dashed bg-card p-10 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5 text-muted-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-display text-lg font-semibold",
									children: tab === "following" ? "You aren't following any clubs yet." : "No clubs found."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: tab === "my-camp" ? "No verified clubs are available at this institution yet." : "Try another search or category, or explore all approved clubs."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "mt-4",
									onClick: () => {
										setSearch("");
										setCategory("all");
										setInstitution("all");
										setInstitutionKind("all");
										setTab("all");
										setPage(0);
									},
									children: "Explore all clubs"
								})
							]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { ClubsDirectory as component };
