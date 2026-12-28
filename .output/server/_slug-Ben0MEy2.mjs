import { n as __toESM } from "./_runtime.mjs";
import { L as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./_ssr/button-PwNqyxv_.mjs";
import { t as Input } from "./_ssr/input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "./_libs/tanstack__react-query.mjs";
import { B as MapPin, Qt as BadgeCheck, R as MessageCircle, _ as Store, h as Tag, in as ArrowLeft, it as GraduationCap, tn as ArrowUpRight, yt as Earth } from "./_libs/lucide-react.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as AppShell } from "./_ssr/app-shell-v2DOl0NC.mjs";
import { t as Badge } from "./_ssr/badge-B3f60TId.mjs";
import { t as Textarea } from "./_ssr/textarea-DjqHhWkA.mjs";
import { t as Route } from "./_slug-DDOrk0-r.mjs";
import { a as publicBusinessImage, i as formatRupees, n as businessDb, r as errorMessage } from "./_ssr/business-hub-CE8kpRcN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-Ben0MEy2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BusinessDetailPage() {
	const { slug } = Route.useParams();
	const queryClient = useQueryClient();
	const [showEnquiry, setShowEnquiry] = (0, import_react.useState)(false);
	const [showReport, setShowReport] = (0, import_react.useState)(false);
	const [reportDescription, setReportDescription] = (0, import_react.useState)("");
	const [reportReason, setReportReason] = (0, import_react.useState)("other");
	const business = useQuery({
		queryKey: [
			"business-hub",
			"detail",
			slug
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("businesses").select("id,name,slug,business_type,description,city,state,logo_path,cover_path,website_url,whatsapp_url,instagram_url,category_id,university_id,college_id,featured_until,feature_label,created_at,business_categories(name),universities(name),colleges(name)").eq("slug", slug).eq("status", "approved").maybeSingle();
			if (error) throw error;
			return data ?? null;
		}
	});
	const products = useQuery({
		queryKey: [
			"business-hub",
			"products",
			business.data?.id
		],
		enabled: !!business.data?.id,
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_products").select("id,business_id,title,description,listing_type,price_minor,currency,image_paths,availability").eq("business_id", business.data.id).eq("status", "published").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const enquiry = useMutation({
		mutationFn: async (payload) => {
			if (!business.data?.id) throw new Error("Business not found.");
			const { error } = await businessDb.from("business_enquiries").insert({
				business_id: business.data.id,
				sender_name: payload.name,
				sender_email: payload.email || null,
				message: payload.message
			});
			if (error) throw error;
		},
		onSuccess: async () => {
			toast.success("Your enquiry was sent to the seller.");
			setShowEnquiry(false);
			await queryClient.invalidateQueries({ queryKey: ["business-hub", "enquiries"] });
		},
		onError: (error) => toast.error(errorMessage(error, "We couldn't send that enquiry."))
	});
	const report = useMutation({
		mutationFn: async () => {
			if (!business.data?.id) throw new Error("Business not found.");
			const { error } = await businessDb.from("business_reports").insert({
				business_id: business.data.id,
				reason: reportReason,
				description: reportDescription.trim()
			});
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Thanks. The CampOne team will review this report.");
			setShowReport(false);
			setReportDescription("");
		},
		onError: (error) => toast.error(errorMessage(error, "We couldn't submit that report."))
	});
	const contactLinks = (0, import_react.useMemo)(() => {
		const current = business.data;
		if (!current) return [];
		return [
			current.whatsapp_url ? {
				href: current.whatsapp_url,
				label: "WhatsApp",
				icon: "whatsapp"
			} : null,
			current.website_url ? {
				href: current.website_url,
				label: "Website",
				icon: "website"
			} : null,
			current.instagram_url ? {
				href: current.instagram_url,
				label: "Instagram",
				icon: "instagram"
			} : null
		].filter(Boolean);
	}, [business.data]);
	if (business.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Business details",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 p-4 sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-56 animate-pulse rounded-[28px] bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[1.3fr_0.7fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-80 animate-pulse rounded-[28px] bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-80 animate-pulse rounded-[28px] bg-muted" })]
			})]
		})
	});
	if (!business.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Business details",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-3xl p-4 sm:p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[28px] border border-border bg-card p-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-2xl font-semibold",
						children: "Business not found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "This shop may have been removed or is still pending approval."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/business-hub",
						className: "mt-5 inline-flex items-center text-sm font-medium text-primary",
						children: "Back to Business Hub"
					})
				]
			})
		})
	});
	const item = business.data;
	const cover = publicBusinessImage(item.cover_path);
	const logo = publicBusinessImage(item.logo_path);
	const isFeatured = !!item.featured_until && new Date(item.featured_until).getTime() > Date.now();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Business profile",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 p-4 sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-[30px] border border-border bg-card shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-48 bg-muted sm:h-64",
					children: [cover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cover,
						alt: `${item.name} cover`,
						className: "h-full w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-full bg-gradient-to-br from-primary/15 via-muted to-primary/5" }), isFeatured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						className: "absolute right-4 top-4 rounded-full border-transparent bg-primary/10 px-3 py-1 text-primary",
						children: item.feature_label ?? "Featured"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pb-6 sm:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-20 w-20 items-center justify-center overflow-hidden rounded-[24px] border-4 border-background bg-card text-primary shadow-sm sm:h-24 sm:w-24",
								children: logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: logo,
									alt: `${item.name} logo`,
									className: "h-full w-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-7 w-7" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-2xl font-bold sm:text-3xl",
									children: item.name
								}), item.feature_label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-5 w-5 text-primary" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3.5 w-3.5" }),
										" ",
										item.business_categories?.name ?? "Student business"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
										" ",
										item.city,
										", ",
										item.state
									]
								})]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/business-hub",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Back to hub"]
								})
							}), contactLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "rounded-full bg-primary text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: contactLinks[0].href,
									target: "_blank",
									rel: "noreferrer",
									onClick: () => {},
									children: ["Contact seller ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-2 h-4 w-4" })]
								})
							})]
						})]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[1.35fr_0.65fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "About this shop"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 leading-7 text-muted-foreground",
							children: item.description
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold",
								children: "Products & services"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted-foreground",
								children: [products.data?.length ?? 0, " live"]
							})]
						}), products.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-52 animate-pulse rounded-2xl bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-52 animate-pulse rounded-2xl bg-muted" })]
						}) : (products.data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground",
							children: "This shop has no published listings yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-4 md:grid-cols-2",
							children: (products.data ?? []).map((product) => {
								const firstImage = product.image_paths?.[0] ? publicBusinessImage(product.image_paths[0]) : null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "overflow-hidden rounded-[24px] border border-border bg-muted/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative h-44 bg-muted",
										children: firstImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: firstImage,
											alt: product.title,
											className: "h-full w-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-full items-center justify-center text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-8 w-8" })
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-display text-lg font-semibold",
													children: product.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground",
													children: product.listing_type
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "secondary",
													className: "rounded-full bg-emerald-50 text-emerald-700",
													children: product.availability
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground",
												children: product.description
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-4 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-xl font-semibold",
													children: formatRupees(product.price_minor)
												}), contactLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													asChild: true,
													size: "sm",
													variant: "outline",
													className: "rounded-full",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: contactLinks[0].href,
														target: "_blank",
														rel: "noreferrer",
														children: "Contact"
													})
												})]
											})
										]
									})]
								}, product.id);
							})
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[28px] border border-border bg-card p-5 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Seller info"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-3 text-sm text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4 text-primary" }),
												" ",
												item.universities?.name ?? "Campus student seller"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-primary" }),
												" ",
												item.city,
												", ",
												item.state
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "h-4 w-4 text-primary" }),
												" ",
												item.business_type
											]
										})
									]
								}),
								contactLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 space-y-2",
									children: contactLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: link.href,
										target: "_blank",
										rel: "noreferrer",
										className: "flex items-center justify-between rounded-2xl border border-border bg-muted/20 px-3 py-2 text-sm font-medium text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-primary" }), link.label]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground" })]
									}, link.label))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[28px] border border-border bg-card p-5 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Quick contact"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: "rounded-full",
									onClick: () => setShowEnquiry((v) => !v),
									children: showEnquiry ? "Close" : "Message"
								})]
							}), showEnquiry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-4 space-y-3",
								onSubmit: (event) => {
									event.preventDefault();
									const formData = new FormData(event.currentTarget);
									const payload = {
										name: String(formData.get("name") ?? "").trim(),
										email: String(formData.get("email") ?? "").trim(),
										message: String(formData.get("message") ?? "").trim()
									};
									if (!payload.name || !payload.message) {
										toast.error("Name and message are required.");
										return;
									}
									enquiry.mutate(payload);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										name: "name",
										placeholder: "Your name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										name: "email",
										type: "email",
										placeholder: "Your email (optional)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										name: "message",
										rows: 4,
										placeholder: "Ask about availability, pricing, or custom work..."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										className: "w-full rounded-full bg-primary text-primary-foreground",
										disabled: enquiry.isPending,
										children: enquiry.isPending ? "Sending..." : "Send enquiry"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[28px] border border-border bg-card p-5 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Report"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: "rounded-full",
									onClick: () => setShowReport((v) => !v),
									children: showReport ? "Close" : "Flag"
								})]
							}), showReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: reportReason,
										onChange: (event) => setReportReason(event.target.value),
										className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "other",
												children: "Other"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "spam",
												children: "Spam or scam"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "misleading",
												children: "Misleading details"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "harassment",
												children: "Harassment"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 4,
										value: reportDescription,
										onChange: (event) => setReportDescription(event.target.value),
										placeholder: "Tell us what looks wrong."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "w-full rounded-full",
										variant: "outline",
										onClick: () => report.mutate(),
										disabled: report.isPending,
										children: report.isPending ? "Submitting..." : "Submit report"
									})
								]
							})]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { BusinessDetailPage as component };
