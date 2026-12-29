import { n as __toESM } from "./_runtime.mjs";
import { L as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./_ssr/client-DqONn0G3.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as Route } from "./_clubId-Dlku1D6z.mjs";
import { r as cn, t as Button } from "./_ssr/button-PwNqyxv_.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "./_libs/tanstack__react-query.mjs";
import { Gt as Building2, Qt as BadgeCheck, _t as ExternalLink, lt as Flag, nt as Heart, r as Users, zt as Check } from "./_libs/lucide-react.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "./_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as AppShell } from "./_ssr/app-shell-v2DOl0NC.mjs";
import { t as Label } from "./_ssr/label-BeT0bXvu.mjs";
import { t as Badge } from "./_ssr/badge-B3f60TId.mjs";
import { t as Textarea } from "./_ssr/textarea-DjqHhWkA.mjs";
import { t as dedupeClubLinks } from "./_ssr/club-links-CBmpvQrE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_clubId-CBYxGyIJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
function ClubDetailsPage() {
	const { clubId } = Route.useParams();
	const qc = useQueryClient();
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("fake");
	const [description, setDescription] = (0, import_react.useState)("");
	const [shareReferral, setShareReferral] = (0, import_react.useState)(false);
	const clubQuery = useQuery({
		queryKey: ["club-details", clubId],
		refetchInterval: 6e4,
		queryFn: async () => {
			const { data, error } = await supabase.from("clubs").select("id, name, description, category, university_id, college_id, established_year, organizer_name, organizer_role, eligibility_type, eligibility_details, status, verified_at, created_at").eq("id", clubId).eq("status", "approved").maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	const linksQuery = useQuery({
		queryKey: ["club-links", clubId],
		enabled: !!clubQuery.data,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_links").select("id, platform, url, review_status").eq("club_id", clubId);
			if (error) throw error;
			return data ?? [];
		}
	});
	const institutionQuery = useQuery({
		queryKey: [
			"club-detail-institution",
			clubQuery.data?.college_id,
			clubQuery.data?.university_id
		],
		enabled: !!clubQuery.data,
		queryFn: async () => {
			const club = clubQuery.data;
			const [universityResult, collegeResult] = await Promise.all([club.university_id ? supabase.from("universities").select("name, logo_url, cover_url").eq("id", club.university_id).maybeSingle() : Promise.resolve({
				data: null,
				error: null
			}), club.college_id ? supabase.from("colleges").select("name, logo_url, cover_url").eq("id", club.college_id).maybeSingle() : Promise.resolve({
				data: null,
				error: null
			})]);
			if (universityResult.error) throw universityResult.error;
			if (collegeResult.error) throw collegeResult.error;
			const university = universityResult.data;
			const college = collegeResult.data;
			return {
				name: [college?.name, university?.name].filter(Boolean).join(" · "),
				logoUrl: college?.logo_url || university?.logo_url || null,
				coverUrl: college?.cover_url || university?.cover_url || null
			};
		}
	});
	const userQuery = useQuery({
		queryKey: ["club-details-user"],
		queryFn: async () => {
			const { data, error } = await supabase.auth.getUser();
			if (error) throw error;
			return data.user?.id ?? null;
		}
	});
	const followQuery = useQuery({
		queryKey: [
			"club-follow-state",
			clubId,
			userQuery.data
		],
		enabled: !!userQuery.data,
		queryFn: async () => {
			const { data, error } = await supabase.from("club_follows").select("id").eq("club_id", clubId).eq("user_id", userQuery.data).maybeSingle();
			if (error) throw error;
			return !!data;
		}
	});
	const followMutation = useMutation({
		mutationFn: async () => {
			if (!userQuery.data) throw new Error("Sign in to follow this club.");
			const result = followQuery.data ? await supabase.from("club_follows").delete().eq("club_id", clubId).eq("user_id", userQuery.data) : await supabase.from("club_follows").insert({
				club_id: clubId,
				user_id: userQuery.data
			});
			if (result.error) throw result.error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["club-follow-state", clubId] });
			qc.invalidateQueries({ queryKey: ["club-follows"] });
		},
		onError: (error) => toast.error("Couldn't update follow status", { description: error.message })
	});
	const reportMutation = useMutation({
		mutationFn: async () => {
			if (!userQuery.data) throw new Error("Sign in to report a club.");
			const { error } = await supabase.from("club_reports").insert({
				club_id: clubId,
				reporter_id: userQuery.data,
				reason,
				description: description.trim()
			});
			if (error) throw error;
		},
		onSuccess: () => {
			setReportOpen(false);
			setDescription("");
			toast.success("Report submitted for review.");
		},
		onError: (error) => toast.error("Couldn't submit report", { description: error.message })
	});
	const referralMutation = useMutation({
		mutationFn: async (linkId) => {
			const { error } = await supabase.rpc("record_club_link_referral", { _link_id: linkId });
			if (error) throw error;
		},
		onError: (error) => toast.error("Couldn't record your referral", { description: error.message })
	});
	if (clubQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-4xl p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 animate-pulse rounded-2xl border bg-card" })
		})
	});
	if (clubQuery.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: "Couldn't load this club."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-destructive",
					children: clubQuery.error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					variant: "outline",
					onClick: () => void clubQuery.refetch(),
					children: "Try again"
				})
			]
		})
	});
	const club = clubQuery.data;
	if (!club) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold",
					children: "Club not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: "This club may not be public or may have been removed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-4",
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/clubs",
						children: "Browse clubs"
					})
				})
			]
		})
	});
	const visibleLinks = dedupeClubLinks((linksQuery.data ?? []).filter((link) => link.review_status === "approved" || link.review_status === "pending"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Club details",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl space-y-6 px-4 py-7 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-3xl border bg-card shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-36 overflow-hidden bg-gradient-to-br from-primary/30 via-primary/15 to-muted sm:h-48",
					children: [institutionQuery.data?.coverUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: institutionQuery.data.coverUrl,
						alt: "",
						"aria-hidden": "true",
						className: "absolute inset-0 h-full w-full object-cover",
						referrerPolicy: "no-referrer",
						onError: (event) => {
							event.currentTarget.style.display = "none";
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pb-6 sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-card bg-primary/10 font-display text-3xl font-bold text-primary sm:h-24 sm:w-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: club.name.slice(0, 1).toUpperCase() }), institutionQuery.data?.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: institutionQuery.data.logoUrl,
									alt: `${institutionQuery.data.name || "Institution"} logo`,
									className: "absolute inset-0 h-full w-full bg-card object-cover",
									referrerPolicy: "no-referrer",
									onError: (event) => {
										event.currentTarget.style.display = "none";
									}
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-4 w-4" }), " Verified"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-2xl font-bold sm:text-3xl",
									children: club.name
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: followQuery.data ? "secondary" : "default",
							disabled: !userQuery.data || followMutation.isPending,
							onClick: () => followMutation.mutate(),
							className: "rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `mr-2 h-4 w-4 ${followQuery.data ? "fill-current" : ""}` }), followQuery.data ? "Following" : "Follow"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "secondary",
							children: club.category
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }), institutionQuery.data?.name || "Institution"]
						})]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-5 sm:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold",
								children: "About the club"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-wrap leading-7 text-muted-foreground",
								children: club.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
											children: "Club leadership"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-medium",
											children: club.organizer_name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: club.organizer_role
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
											children: "Eligibility"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-medium",
											children: club.eligibility_type.replaceAll("_", " ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: club.eligibility_details || "See the club's application or external community for requirements."
										})
									] }),
									club.established_year && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: "Established"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: club.established_year
									})] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-5 sm:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold",
								children: "Connect with the club"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Following a club doesn't make you an official member. Check eligibility before joining external communities."
							}),
							userQuery.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-4 flex cursor-pointer items-start gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: shareReferral,
									onCheckedChange: (checked) => setShareReferral(checked === true),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Share my name and link visits with this club's owner as a referral, not as a confirmed membership."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: [
									linksQuery.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Loading approved links…"
									}),
									linksQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-destructive",
										children: ["Unable to load club links: ", linksQuery.error.message]
									}),
									visibleLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										className: "rounded-xl",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: link.url,
											target: "_blank",
											rel: "noopener noreferrer",
											referrerPolicy: "no-referrer",
											onClick: () => {
												if (link.review_status === "approved" && userQuery.data && shareReferral) referralMutation.mutate(link.id);
											},
											children: [
												linkLabel(link.platform),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "ml-2 h-3.5 w-3.5" })
											]
										})
									}, link.id)),
									visibleLinks.some((link) => link.review_status === "pending") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										className: "self-center",
										children: "Link pending review"
									}),
									!linksQuery.isLoading && !linksQuery.isError && visibleLinks.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No approved community links are available yet."
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 font-display font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-primary" }), " Join thoughtfully"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-muted-foreground",
							children: "Review any eligibility requirements before using an external link. CampOne doesn't verify membership in external groups."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display font-semibold",
								children: "Something look wrong?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Report a fake listing, suspicious link, or inappropriate content."
							}),
							!reportOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "mt-4 w-full",
								disabled: !userQuery.data,
								onClick: () => setReportOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "mr-2 h-4 w-4" }), "Report Club"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-4 space-y-3",
								onSubmit: (event) => {
									event.preventDefault();
									reportMutation.mutate();
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "report-reason",
											children: "Reason"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "report-reason",
											value: reason,
											onChange: (event) => setReason(event.target.value),
											className: "h-10 w-full rounded-md border bg-background px-3 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "fake",
													children: "Fake or impersonated club"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "suspicious_link",
													children: "Suspicious external link"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "misleading_affiliation",
													children: "Misleading institution affiliation"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "inappropriate",
													children: "Inappropriate content"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "scam",
													children: "Scam or fraudulent activity"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "duplicate",
													children: "Duplicate listing"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "other",
													children: "Other"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "report-description",
											children: "Details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "report-description",
											minLength: 10,
											maxLength: 2e3,
											required: true,
											value: description,
											onChange: (event) => setDescription(event.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "w-full",
										disabled: reportMutation.isPending || description.trim().length < 10,
										children: reportMutation.isPending ? "Submitting…" : "Submit report"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										className: "w-full",
										onClick: () => setReportOpen(false),
										children: "Cancel"
									})
								]
							})
						]
					})]
				})]
			})]
		})
	});
}
function linkLabel(platform) {
	switch (platform) {
		case "whatsapp": return "Join WhatsApp";
		case "instagram": return "Visit Instagram";
		case "discord": return "Open Discord";
		case "registration": return "Register";
		default: return "Open Website";
	}
}
//#endregion
export { ClubDetailsPage as component };
