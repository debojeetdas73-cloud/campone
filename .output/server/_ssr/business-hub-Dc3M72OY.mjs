import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { B as MapPin, E as Search, _ as Store, it as GraduationCap, rn as ArrowRight, tn as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Badge } from "./badge-B3f60TId.mjs";
import { a as publicBusinessImage, n as businessDb } from "./business-hub-CE8kpRcN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/business-hub-Dc3M72OY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 12;
function BusinessHubPage() {
	const [searchInput, setSearchInput] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [categoryId, setCategoryId] = (0, import_react.useState)("");
	const [universityId, setUniversityId] = (0, import_react.useState)("");
	const [collegeId, setCollegeId] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [businessType, setBusinessType] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)("relevance");
	const [page, setPage] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => setQuery(searchInput.trim()), 250);
		return () => window.clearTimeout(timer);
	}, [searchInput]);
	(0, import_react.useEffect)(() => {
		setPage(0);
	}, [
		query,
		categoryId,
		universityId,
		collegeId,
		city,
		businessType,
		sort
	]);
	const categories = useQuery({
		queryKey: ["business-hub", "categories"],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_categories").select("id,name,slug,description,sort_order,is_active").eq("is_active", true).order("sort_order");
			if (error) throw error;
			return data ?? [];
		},
		staleTime: 300 * 1e3
	});
	const universities = useQuery({
		queryKey: ["business-hub", "universities"],
		queryFn: async () => {
			const { data, error } = await businessDb.from("universities").select("id,name").order("name");
			if (error) throw error;
			return data ?? [];
		},
		staleTime: 600 * 1e3
	});
	const colleges = useQuery({
		queryKey: [
			"business-hub",
			"colleges",
			universityId
		],
		queryFn: async () => {
			let request = businessDb.from("colleges").select("id,name,university_id").eq("status", "active").order("name");
			if (universityId) request = request.eq("university_id", universityId);
			const { data, error } = await request;
			if (error) throw error;
			return data ?? [];
		},
		staleTime: 600 * 1e3
	});
	const featured = useQuery({
		queryKey: ["business-hub", "featured"],
		queryFn: async () => searchBusinesses({
			sort: "featured",
			featuredOnly: true,
			limit: 4
		}),
		staleTime: 60 * 1e3
	});
	const businesses = useQuery({
		queryKey: [
			"business-hub",
			"search",
			query,
			categoryId,
			universityId,
			collegeId,
			city,
			businessType,
			sort,
			page
		],
		queryFn: async () => searchBusinesses({
			query,
			categoryId,
			universityId,
			collegeId,
			city,
			businessType,
			sort,
			offset: page * PAGE_SIZE,
			limit: PAGE_SIZE
		}),
		placeholderData: (previous) => previous
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Business Hub",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl space-y-8 p-4 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "overflow-hidden rounded-[32px] border border-border bg-card shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "rounded-full border-transparent bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary",
								children: "Student marketplace"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl",
								children: "Discover what your campus is building."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-xl text-base text-muted-foreground",
								children: "Find student sellers, freelance services, handmade products, and campus-first ideas from your university community."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									className: "rounded-full bg-primary text-primary-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/business-hub/seller",
										children: "Create my shop"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/business-hub",
										hash: "discover",
										children: "Explore businesses"
									})
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[28px] border border-border bg-muted/30 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-[0.18em] text-primary",
									children: "CampOne Business Hub"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 font-display text-2xl font-semibold",
									children: "Campus ideas, made visible."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-5 w-5" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 space-y-3",
								children: [
									["Products", "Student-made goods and campus essentials"],
									["Services", "Tutoring, design, gigs, and support"],
									["Startups", "Ideas turning into student ventures"]
								].map(([label, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-2xl border border-border bg-background px-3 py-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-medium text-foreground",
												children: label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: detail
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground" })
									]
								}, label))
							})]
						})]
					})
				}),
				(featured.data?.length ?? 0) > 0 || featured.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: "Featured"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl",
							children: "In the spotlight"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground sm:inline-flex",
							children: "Sponsored placements are labelled"
						})]
					}), featured.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessGridSkeleton, { count: 4 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
						children: (featured.data ?? []).map((business) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessCard, { business }, business.business_id))
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "discover",
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-primary",
								children: "Discover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
								children: "Student businesses, all in one place."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[28px] border border-border bg-card p-4 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 lg:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "relative min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: searchInput,
										onChange: (event) => setSearchInput(event.target.value),
										placeholder: "Search products, services, or student businesses",
										"aria-label": "Search businesses, products, and services",
										className: "h-11 rounded-xl pl-10"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[54%]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": "Filter by university",
											value: universityId,
											onChange: (event) => {
												setUniversityId(event.target.value);
												setCollegeId("");
											},
											className: "h-11 rounded-xl border border-input bg-background px-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "All universities"
											}), (universities.data ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: item.id,
												children: item.name
											}, item.id))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": "Filter by college",
											value: collegeId,
											onChange: (event) => setCollegeId(event.target.value),
											className: "h-11 rounded-xl border border-input bg-background px-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "All colleges"
											}), (colleges.data ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: item.id,
												children: item.name
											}, item.id))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: city,
											onChange: (event) => setCity(event.target.value),
											placeholder: "City",
											className: "col-span-2 h-11 rounded-xl sm:col-span-1"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-0 gap-2 overflow-x-auto pb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPill, {
										active: !categoryId,
										onClick: () => setCategoryId(""),
										children: "All"
									}), (categories.data ?? []).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPill, {
										active: categoryId === category.id,
										onClick: () => setCategoryId(category.id),
										children: category.name
									}, category.id))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Filter by business type",
										value: businessType,
										onChange: (event) => setBusinessType(event.target.value),
										className: "h-9 rounded-lg border border-input bg-background px-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "All types"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "product",
												children: "Product"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "service",
												children: "Service"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "startup",
												children: "Startup"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Sort businesses",
										value: sort,
										onChange: (event) => setSort(event.target.value),
										className: "h-9 rounded-lg border border-input bg-background px-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "relevance",
												children: "Relevance"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "newest",
												children: "Newest"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "featured",
												children: "Featured"
											})
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl font-semibold",
								children: "Recently added"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Approved businesses from the CampOne community."
							})] }), businesses.data && businesses.data.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["Page ", page + 1]
							})]
						}),
						businesses.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessGridSkeleton, {})
						}) : businesses.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-2xl border border-destructive/20 bg-destructive/5 p-6 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: "Businesses could not be loaded."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-muted-foreground",
									children: "Check your connection and try again."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4 rounded-xl",
									variant: "outline",
									onClick: () => void businesses.refetch(),
									children: "Try again"
								})
							]
						}) : (businesses.data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-lg font-semibold",
									children: "No businesses found"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 max-w-sm text-sm text-muted-foreground",
									children: "Try another search or clear a filter. New businesses appear after review."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4 rounded-xl",
									variant: "outline",
									onClick: () => {
										setSearchInput("");
										setCategoryId("");
										setUniversityId("");
										setCollegeId("");
										setCity("");
										setBusinessType("");
									},
									children: "Clear filters"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
							children: (businesses.data ?? []).map((business) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessCard, { business }, business.business_id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex justify-center gap-2",
							children: [page > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "rounded-xl",
								onClick: () => setPage((value) => value - 1),
								children: "Previous"
							}), (businesses.data?.length ?? 0) === PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "rounded-xl",
								onClick: () => setPage((value) => value + 1),
								children: ["Load more ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
							})]
						})] })
					]
				})
			]
		})
	});
}
async function searchBusinesses(options) {
	const { data, error } = await businessDb.rpc("search_business_hub", {
		p_query: options.query || null,
		p_category_id: options.categoryId || null,
		p_university_id: options.universityId || null,
		p_college_id: options.collegeId || null,
		p_city: options.city || null,
		p_business_type: options.businessType || null,
		p_sort: options.sort ?? "newest",
		p_featured_only: options.featuredOnly ?? false,
		p_limit: options.limit ?? PAGE_SIZE,
		p_offset: options.offset ?? 0
	});
	if (error) throw error;
	return data ?? [];
}
function BusinessCard({ business }) {
	const image = publicBusinessImage(business.logo_path);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex min-h-[250px] flex-col rounded-[24px] border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted/70",
						children: image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image,
							alt: `${business.business_name} logo`,
							className: "h-full w-full object-cover",
							loading: "lazy"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-5 w-5 text-muted-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "truncate font-display text-base font-semibold",
							children: business.business_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 truncate text-xs text-muted-foreground",
							children: business.category_name ?? "Student business"
						})]
					})]
				}), business.is_sponsored && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "secondary",
					className: "shrink-0 rounded-full bg-primary/10 text-primary",
					children: business.placement_label ?? "Sponsored"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground",
				children: business.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
						business.city,
						", ",
						business.state
					]
				}), (business.college_name || business.university_name) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-3.5 w-3.5" }), business.college_name ?? business.university_name]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium capitalize text-muted-foreground",
					children: business.business_type
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					variant: "outline",
					className: "rounded-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/business-hub/$slug",
						params: { slug: business.slug },
						children: ["View business ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1.5 h-3.5 w-3.5" })]
					})
				})]
			})
		]
	});
}
function CategoryPill({ children, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: ["rounded-full border px-3 py-1.5 text-xs font-medium transition", active ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground"].join(" "),
		children
	});
}
function BusinessGridSkeleton({ count = 6 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
		children: Array.from({ length: count }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[24px] border border-border bg-card p-5 shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-14 w-14 animate-pulse rounded-2xl bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-4 w-24 animate-pulse rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 h-3 w-full animate-pulse rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 h-3 w-5/6 animate-pulse rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-20 animate-pulse rounded-2xl bg-muted" })
			]
		}, index))
	});
}
//#endregion
export { BusinessHubPage as component };
