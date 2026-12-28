import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, C as ShieldCheck, Gt as Building2, Nt as CircleCheck, R as MessageCircle, Tt as Clock3, W as LoaderCircle, _ as Store, c as UserRoundCheck, et as ImagePlus, p as Trash2, ut as FileText, v as Sparkles } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { l as Skeleton, t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Badge } from "./badge-B3f60TId.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { a as publicBusinessImage, n as businessDb, o as uploadBusinessImage, r as errorMessage } from "./business-hub-CE8kpRcN.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-C5Nmk_bj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seller-DB4PwyVI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var businessHubTokens = {
	background: "#f4f2fb",
	text: "#14112b",
	mutedText: "#4a4666",
	primary: "#5b3df5",
	accentLime: "#d8ff4f",
	coral: "#ff5a3c",
	border: "#e4e0f4",
	card: "#ffffff",
	verifiedBadgeBg: "#e9ffa8",
	verifiedBadgeText: "#2c3a00",
	whatsapp: "#0b7a45",
	headingFont: "\"Bricolage Grotesque\", \"Sora\", sans-serif",
	bodyFont: "\"Instrument Sans\", \"Manrope\", sans-serif",
	radius: 28,
	maxListingImages: 4
};
var BUSINESS_HUB_IMAGE_LIMIT = businessHubTokens.maxListingImages;
var EMPTY_SHOP = {
	name: "",
	description: "",
	city: "",
	state: "",
	business_type: "product"
};
var EMPTY_LISTING = {
	title: "",
	description: "",
	listing_type: "product",
	price_minor: "",
	availability: "in_stock",
	category_id: "",
	delivery_info: "",
	image_paths: []
};
function SellerBusinessHub() {
	const queryClient = useQueryClient();
	const profile = useProfile();
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [shopDraft, setShopDraft] = (0, import_react.useState)(EMPTY_SHOP);
	const [listingStep, setListingStep] = (0, import_react.useState)(1);
	const [listingDraft, setListingDraft] = (0, import_react.useState)(EMPTY_LISTING);
	const [editingListingId, setEditingListingId] = (0, import_react.useState)(null);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(0);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [uploadingImages, setUploadingImages] = (0, import_react.useState)(false);
	const [replaceImageIndex, setReplaceImageIndex] = (0, import_react.useState)(null);
	const imageInputRef = (0, import_react.useRef)(null);
	const user = useQuery({
		queryKey: ["business-hub", "seller-user"],
		queryFn: async () => {
			const { data, error } = await supabase.auth.getUser();
			if (error) throw error;
			return data.user;
		}
	}).data;
	const business = useQuery({
		queryKey: [
			"business-hub",
			"seller-business",
			user?.id
		],
		enabled: !!user?.id,
		queryFn: async () => {
			const { data, error } = await businessDb.from("businesses").select("*").eq("owner_id", user.id).maybeSingle();
			if (error) throw error;
			return data ?? null;
		}
	});
	const businessId = business.data?.id;
	const categories = useQuery({
		queryKey: ["business-hub", "seller-categories"],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_categories").select("id,name,slug,description,sort_order,is_active").eq("is_active", true).order("sort_order");
			if (error) throw error;
			return data ?? [];
		}
	});
	const products = useQuery({
		queryKey: [
			"business-hub",
			"seller-products",
			businessId
		],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_products").select("id,business_id,owner_id,title,description,listing_type,price_minor,currency,image_paths,availability,status,seller_feedback,created_at").eq("business_id", businessId).order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const enquiries = useQuery({
		queryKey: [
			"business-hub",
			"seller-enquiries",
			businessId
		],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_enquiries").select("id,sender_name,sender_email,message,status,created_at").eq("business_id", businessId).order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const verification = useQuery({
		queryKey: [
			"business-hub",
			"seller-verification",
			businessId
		],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_verification_documents").select("id,verification_type,storage_path,status,seller_feedback,created_at").eq("business_id", businessId).order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const analytics = useQuery({
		queryKey: [
			"business-hub",
			"seller-analytics",
			businessId
		],
		enabled: !!businessId,
		queryFn: async () => {
			const [views, clicks] = await Promise.all([businessDb.from("business_analytics_events").select("id", {
				count: "exact",
				head: true
			}).eq("business_id", businessId).eq("event_type", "profile_view"), businessDb.from("business_analytics_events").select("id", {
				count: "exact",
				head: true
			}).eq("business_id", businessId).eq("event_type", "contact_click")]);
			if (views.error) throw views.error;
			if (clicks.error) throw clicks.error;
			return {
				views: views.count ?? 0,
				clicks: clicks.count ?? 0
			};
		}
	});
	const publishedCount = products.data?.filter((item) => item.status === "published").length ?? 0;
	const waitingCount = products.data?.filter((item) => item.status === "pending_review").length ?? 0;
	const changesCount = products.data?.filter((item) => item.status === "changes_requested").length ?? 0;
	products.data?.filter((item) => item.status === "removed").length;
	const businessStatus = business.data?.status ?? "draft";
	const shopLogo = business.data ? publicBusinessImage(business.data.logo_path) : null;
	const profileName = profile.data?.profile?.full_name || profile.data?.profile?.email || "Student";
	const maxImagesNotice = `Free listing photos: up to ${BUSINESS_HUB_IMAGE_LIMIT} images`;
	const listingImageUrls = listingDraft.image_paths.map((path) => publicBusinessImage(path)).filter(Boolean);
	const resetListingDraft = () => {
		setListingDraft(EMPTY_LISTING);
		setListingStep(1);
		setEditingListingId(null);
		setReplaceImageIndex(null);
		setUploadProgress(0);
		setUploadError(null);
		setUploadingImages(false);
		if (imageInputRef.current) imageInputRef.current.value = "";
	};
	const handleListingImageUpload = async (event) => {
		if (!user?.id || !businessId) {
			toast.error("Create your shop first before uploading gallery photos.");
			event.target.value = "";
			return;
		}
		const files = Array.from(event.target.files ?? []);
		if (!files.length) return;
		const maxPhotos = BUSINESS_HUB_IMAGE_LIMIT;
		const currentPhotos = listingDraft.image_paths.length;
		const isReplacing = replaceImageIndex !== null && replaceImageIndex >= 0 && replaceImageIndex < currentPhotos;
		const allowedFiles = files.slice(0, Math.max(0, isReplacing ? 1 : maxPhotos - currentPhotos));
		if (!allowedFiles.length) {
			toast.error(`You can only upload up to ${maxPhotos} photos per listing.`);
			event.target.value = "";
			return;
		}
		setUploadingImages(true);
		setUploadError(null);
		try {
			const nextPaths = [...listingDraft.image_paths];
			for (let index = 0; index < allowedFiles.length; index += 1) {
				const file = allowedFiles[index];
				setUploadProgress(Math.round((index + 1) / allowedFiles.length * 100));
				const uploadedPath = await uploadBusinessImage(file, user.id, businessId);
				if (!uploadedPath) throw new Error("The image upload did not return a file path.");
				if (replaceImageIndex !== null && replaceImageIndex >= 0 && replaceImageIndex < nextPaths.length) {
					nextPaths[replaceImageIndex] = uploadedPath;
					setReplaceImageIndex(null);
				} else nextPaths.push(uploadedPath);
			}
			setListingDraft((current) => ({
				...current,
				image_paths: nextPaths.slice(0, maxPhotos)
			}));
			toast.success(`Photo${allowedFiles.length > 1 ? "s" : ""} uploaded.`);
		} catch (error) {
			const message = errorMessage(error, "We could not upload your photos right now.");
			setUploadError(message);
			toast.error(message);
		} finally {
			setUploadingImages(false);
			setUploadProgress(0);
			event.target.value = "";
		}
	};
	const saveShop = useMutation({
		mutationFn: async () => {
			if (!user?.id) throw new Error("Please sign in to create your shop.");
			const payload = {
				owner_id: user.id,
				name: shopDraft.name.trim(),
				description: shopDraft.description.trim() || "Student-led business selling quality products and services.",
				city: shopDraft.city.trim() || "Campus",
				state: shopDraft.state.trim() || "India",
				business_type: shopDraft.business_type,
				status: "draft"
			};
			if (!payload.name) throw new Error("Add your shop name before saving.");
			if (business.data?.id) {
				const { error } = await businessDb.from("businesses").update(payload).eq("id", business.data.id);
				if (error) throw error;
				return "updated";
			}
			const { data, error } = await businessDb.from("businesses").insert([payload]).select("id").single();
			if (error) throw error;
			return data.id;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-business"] });
			toast.success("Your shop is ready. You can add listings now.");
			setTab("catalogue");
		},
		onError: (error) => {
			toast.error(errorMessage(error, "We could not save your shop."));
		}
	});
	const createListing = useMutation({
		mutationFn: async () => {
			if (!businessId) throw new Error("Create your shop first.");
			const title = listingDraft.title.trim();
			const baseDescription = listingDraft.description.trim();
			const deliveryInfo = listingDraft.delivery_info.trim();
			const description = [baseDescription, deliveryInfo ? `Delivery / pickup: ${deliveryInfo}` : ""].filter(Boolean).join("\n\n");
			const priceMinor = Number(listingDraft.price_minor || 0);
			if (!title || !baseDescription) throw new Error("Add a product name and short description.");
			const payload = {
				business_id: businessId,
				owner_id: user.id,
				title,
				description,
				listing_type: listingDraft.listing_type,
				price_minor: priceMinor,
				currency: "INR",
				image_paths: listingDraft.image_paths.slice(0, BUSINESS_HUB_IMAGE_LIMIT),
				availability: listingDraft.availability
			};
			if (editingListingId) {
				const { error } = await businessDb.from("business_products").update(payload).eq("id", editingListingId).eq("business_id", businessId);
				if (error) throw error;
				return "updated";
			}
			const { error } = await businessDb.from("business_products").insert({
				...payload,
				status: "draft"
			});
			if (error) throw error;
			return "created";
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
			resetListingDraft();
			toast.success(editingListingId ? "Listing updated. Submit it for review when you are ready." : "Listing saved as draft. Add photos and submit for review when ready.");
			setTab("catalogue");
		},
		onError: (error) => {
			toast.error(errorMessage(error, "We could not save your listing."));
		}
	});
	const submitForReview = useMutation({
		mutationFn: async (productId) => {
			const { error } = await businessDb.from("business_products").update({ status: "pending_review" }).eq("id", productId).eq("business_id", businessId);
			if (error) throw error;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
			toast.success("Your listing has been sent for review.");
		},
		onError: (error) => {
			toast.error(errorMessage(error, "We could not submit the listing."));
		}
	});
	const deleteListing = useMutation({
		mutationFn: async (productId) => {
			const { error } = await businessDb.from("business_products").delete().eq("id", productId).eq("business_id", businessId);
			if (error) throw error;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
			toast.success("Listing removed.");
		},
		onError: (error) => {
			toast.error(errorMessage(error, "We could not remove the listing."));
		}
	});
	const startEditingListing = (product) => {
		setEditingListingId(product.id);
		setListingDraft({
			title: product.title,
			description: product.description.replace(/\n\nDelivery \/ pickup:.*$/s, "") || product.description,
			listing_type: product.listing_type,
			price_minor: String(product.price_minor),
			availability: product.availability,
			category_id: "",
			delivery_info: product.description.includes("Delivery / pickup:") ? product.description.split("Delivery / pickup:")[1]?.trim() ?? "" : "",
			image_paths: product.image_paths ?? []
		});
		setListingStep(1);
		setTab("catalogue");
		setUploadError(null);
	};
	const removeListingImage = (index) => {
		setListingDraft((current) => ({
			...current,
			image_paths: current.image_paths.filter((_, currentIndex) => currentIndex !== index)
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: business ? "My Shop" : "Create your shop",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 p-4 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-[28px] border border-border bg-card shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-6 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "secondary",
								className: "rounded-full border-transparent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
								style: {
									backgroundColor: businessHubTokens.verifiedBadgeBg,
									color: businessHubTokens.verifiedBadgeText
								},
								children: "Free student business"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
								style: { color: businessHubTokens.text },
								children: business.data ? business.data.name : `Welcome, ${profileName}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-2xl text-sm sm:text-base",
								style: { color: businessHubTokens.mutedText },
								children: "List products and services for free, respond to buyers, and keep your student shop live with simple approval."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [!business.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "rounded-full bg-[#5b3df5] px-5 text-white hover:bg-[#4d33d3]",
								onClick: () => saveShop.mutate(),
								disabled: saveShop.isPending,
								children: [saveShop.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), "Create shop"]
							}), business.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "rounded-full bg-[#5b3df5] px-5 text-white hover:bg-[#4d33d3]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/business-hub",
									className: "inline-flex items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "mr-2 h-4 w-4" }), " View public shop"]
								})
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							title: "Live listings",
							value: publishedCount,
							caption: "Approved and visible to buyers",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }),
							loading: products.isLoading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							title: "Waiting for review",
							value: waitingCount,
							caption: "Submitted for moderation",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-4 w-4" }),
							loading: products.isLoading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							title: "Needs changes",
							value: changesCount,
							caption: "Seller feedback pending",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }),
							loading: products.isLoading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							title: "Buyer enquiries",
							value: enquiries.data?.length ?? 0,
							caption: "Messages from campus shoppers",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }),
							loading: enquiries.isLoading
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-[28px] border border-border bg-card p-3 shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							{
								value: "overview",
								label: "Overview"
							},
							{
								value: "catalogue",
								label: "Catalogue"
							},
							{
								value: "verification",
								label: "Verification"
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTab(item.value),
							className: `rounded-full px-4 py-2 text-sm font-medium transition ${tab === item.value ? "bg-[#5b3df5] text-white" : "bg-muted text-[#4a4666] hover:bg-muted/80"}`,
							children: item.label
						}, item.value))
					})
				}),
				tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 lg:grid-cols-[1.1fr_0.9fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "rounded-[28px] border border-border bg-card shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "font-display text-xl",
							children: "Shop status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Keep your shop organised and easy to understand for buyers." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
									label: "Shop status",
									value: businessStatus.replaceAll("_", " ") || "Draft",
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
									label: "Verification",
									value: business.data?.contact_verification_status?.replaceAll("_", " ") || "Not started",
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
									label: "Student approval",
									value: business.data?.student_affiliation_status?.replaceAll("_", " ") || "Not started",
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundCheck, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
									label: "Profile views",
									value: analytics.data?.views ?? 0,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
									label: "Contact clicks",
									value: analytics.data?.clicks ?? 0,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" })
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "rounded-[28px] border border-border bg-card shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "font-display text-xl",
							children: "Quick setup"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Everything is free. No paid plans or subscriptions." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "space-y-4",
							children: !business.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-2 text-sm font-medium text-[#14112b]",
										children: ["Shop name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: shopDraft.name,
											onChange: (event) => setShopDraft((current) => ({
												...current,
												name: event.target.value
											})),
											placeholder: "e.g. Namma Bakes"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-2 text-sm font-medium text-[#14112b]",
										children: ["What do you sell?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: shopDraft.description,
											onChange: (event) => setShopDraft((current) => ({
												...current,
												description: event.target.value
											})),
											placeholder: "Handmade candles, mentoring, coding support..."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["City", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: shopDraft.city,
												onChange: (event) => setShopDraft((current) => ({
													...current,
													city: event.target.value
												})),
												placeholder: "Bengaluru"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["State", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: shopDraft.state,
												onChange: (event) => setShopDraft((current) => ({
													...current,
													state: event.target.value
												})),
												placeholder: "Karnataka"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											className: "rounded-full bg-[#5b3df5] text-white",
											disabled: saveShop.isPending,
											onClick: () => saveShop.mutate(),
											children: [saveShop.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), "Save my shop"]
										})
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4 rounded-2xl border border-border bg-muted/40 p-3",
										children: [shopLogo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: shopLogo,
											alt: business.data?.name ?? "Shop",
											className: "h-14 w-14 rounded-2xl object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5b3df5]/10 text-[#5b3df5]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-[#14112b]",
											children: business.data?.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-[#4a4666]",
											children: [
												business.data?.city,
												", ",
												business.data?.state
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "w-full rounded-full",
										variant: "outline",
										onClick: () => setTab("catalogue"),
										children: "Add a new listing"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "w-full rounded-full",
										variant: "outline",
										onClick: () => setTab("verification"),
										children: "Complete student verification"
									})
								]
							})
						})]
					})]
				}),
				tab === "catalogue" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 lg:grid-cols-[0.9fr_1.1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "rounded-[28px] border border-border bg-card shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "font-display text-xl",
							children: "Add listing"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
							"Four quick steps. Simple and student-friendly. ",
							maxImagesNotice,
							"."
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2",
									children: [
										1,
										2,
										3,
										4
									].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${listingStep >= number ? "bg-[#5b3df5] text-white" : "bg-muted text-[#4a4666]"}`,
										children: number
									}, number))
								}),
								listingStep === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Product or service name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: listingDraft.title,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													title: event.target.value
												})),
												placeholder: "Fresh brownies, coding help..."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["One-line description", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: listingDraft.description,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													description: event.target.value
												})),
												placeholder: "Handmade snack box for hostel students"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30",
												value: listingDraft.category_id,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													category_id: event.target.value
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Choose a category"
												}), (categories.data ?? []).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: category.id,
													children: category.name
												}, category.id))]
											})]
										})
									]
								}),
								listingStep === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Listing type", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30",
												value: listingDraft.listing_type,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													listing_type: event.target.value
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "product",
													children: "Product"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "service",
													children: "Service"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Price", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												value: listingDraft.price_minor,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													price_minor: event.target.value
												})),
												placeholder: "299"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Availability", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30",
												value: listingDraft.availability,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													availability: event.target.value
												})),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "in_stock",
														children: "In stock"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "pre_order",
														children: "Pre-order"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "limited",
														children: "Limited quantity"
													})
												]
											})]
										})
									]
								}),
								listingStep === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Product details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												value: listingDraft.description,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													description: event.target.value
												})),
												rows: 6,
												placeholder: "Write clear and honest details about what you are selling."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-2 text-sm font-medium text-[#14112b]",
											children: ["Delivery / pickup info", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												value: listingDraft.delivery_info,
												onChange: (event) => setListingDraft((current) => ({
													...current,
													delivery_info: event.target.value
												})),
												rows: 3,
												placeholder: "Pickup available near campus, or same-day delivery in the city."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-dashed border-border bg-muted/40 p-4 text-sm text-[#4a4666]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mb-3 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 font-medium text-[#14112b]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4" }), " Photos"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														size: "sm",
														variant: "outline",
														className: "rounded-full",
														disabled: uploadingImages || listingDraft.image_paths.length >= BUSINESS_HUB_IMAGE_LIMIT,
														onClick: () => imageInputRef.current?.click(),
														children: uploadingImages ? "Uploading..." : "Add photos"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: imageInputRef,
													type: "file",
													accept: "image/jpeg,image/png,image/webp",
													multiple: true,
													className: "hidden",
													onChange: handleListingImageUpload
												}),
												uploadingImages && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-3 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-2 w-full overflow-hidden rounded-full bg-muted",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full rounded-full bg-[#5b3df5] transition-all duration-200",
															style: { width: `${uploadProgress}%` }
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-[#4a4666]",
														children: [
															"Uploading ",
															uploadProgress,
															"%"
														]
													})]
												}),
												uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-3 text-xs font-medium text-red-600",
													children: uploadError
												}),
												listingImageUrls.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4",
													children: listingImageUrls.map((imageUrl, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative overflow-hidden rounded-2xl border border-border bg-background",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: imageUrl,
															alt: `Listing preview ${index + 1}`,
															className: "h-24 w-full object-cover"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "absolute inset-x-0 bottom-0 flex gap-1 bg-gradient-to-t from-black/70 to-transparent p-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																size: "sm",
																variant: "secondary",
																className: "h-7 rounded-full bg-white/90 px-2 text-[10px] text-[#14112b]",
																onClick: () => {
																	setReplaceImageIndex(index);
																	imageInputRef.current?.click();
																},
																children: "Replace"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																size: "sm",
																variant: "secondary",
																className: "h-7 rounded-full bg-white/90 px-2 text-[10px] text-[#14112b]",
																onClick: () => removeListingImage(index),
																children: "Remove"
															})]
														})]
													}, `${imageUrl}-${index}`))
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-3 text-xs text-[#4a4666]",
													children: "Add up to 4 photos for free. Uploads can be added later while you review the listing."
												})
											]
										})
									]
								}),
								listingStep === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-[#4a4666]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-lg text-[#14112b]",
											children: "Review before publishing"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#14112b]",
														children: "Name:"
													}),
													" ",
													listingDraft.title || "Not added"
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#14112b]",
														children: "Type:"
													}),
													" ",
													listingDraft.listing_type
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#14112b]",
														children: "Price:"
													}),
													" ₹",
													Number(listingDraft.price_minor || 0).toLocaleString("en-IN")
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#14112b]",
														children: "Availability:"
													}),
													" ",
													listingDraft.availability
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#14112b]",
														children: "Photos:"
													}),
													" ",
													listingDraft.image_paths.length,
													"/4 uploaded"
												] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: listingDraft.delivery_info ? `Delivery / pickup: ${listingDraft.delivery_info}` : "No delivery details added yet." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CampOne reviews new listings for quality and campus-fit before they go live." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-3 pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										className: "rounded-full",
										disabled: listingStep === 1,
										onClick: () => setListingStep((current) => Math.max(1, current - 1)),
										children: "Back"
									}), listingStep < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										className: "rounded-full bg-[#5b3df5] text-white",
										onClick: () => setListingStep((current) => Math.min(4, current + 1)),
										children: "Next"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										className: "rounded-full bg-[#5b3df5] text-white",
										disabled: createListing.isPending,
										onClick: () => createListing.mutate(),
										children: [createListing.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-2 h-4 w-4" }), "Save listing"]
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "rounded-[28px] border border-border bg-card shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "font-display text-xl",
							children: "My listings"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Free, simple, and visible after review." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "space-y-3",
							children: products.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-20 rounded-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-20 rounded-2xl" })]
							}) : products.data?.length ? products.data.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-muted/40 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-[#14112b]",
											children: product.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-[#4a4666]",
											children: product.description
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											className: "rounded-full bg-[#e9ffa8] text-[#2c3a00]",
											children: product.status
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex items-center justify-between gap-3 text-sm text-[#4a4666]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", (product.price_minor || 0).toLocaleString("en-IN")] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.availability })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap gap-2",
										children: [
											product.status === "draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												size: "sm",
												className: "rounded-full bg-[#5b3df5] text-white",
												onClick: () => submitForReview.mutate(product.id),
												disabled: submitForReview.isPending,
												children: "Submit for review"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												size: "sm",
												variant: "outline",
												className: "rounded-full",
												onClick: () => startEditingListing(product),
												children: "Edit"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												size: "sm",
												variant: "outline",
												className: "rounded-full",
												onClick: () => deleteListing.mutate(product.id),
												disabled: deleteListing.isPending,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-3.5 w-3.5" }), " Delete"]
											})
										]
									})
								]
							}, product.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl border border-dashed border-border bg-muted/40 p-6 text-center text-sm text-[#4a4666]",
								children: "You have no listings yet. Create your first student listing to start selling."
							})
						})]
					})]
				}),
				tab === "verification" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "rounded-[28px] border border-border bg-card shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "font-display text-xl",
						children: "Student verification"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Upload college or student proof to keep your shop trustworthy." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "space-y-4",
						children: verification.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24 rounded-2xl" }) : verification.data?.length ? verification.data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium text-[#14112b]",
								children: item.verification_type
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-[#4a4666]",
								children: item.status
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "rounded-full bg-[#e9ffa8] text-[#2c3a00]",
								children: "Verified"
							})]
						}, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-dashed border-border bg-muted/40 p-6 text-sm text-[#4a4666]",
							children: "Upload a student ID, admission letter, or official college proof to complete verification."
						})
					})]
				})
			]
		})
	});
}
function MetricCard({ title, value, caption, icon, loading }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "rounded-[24px] border border-border bg-card shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex flex-row items-center justify-between space-y-0 pb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-sm font-medium text-[#4a4666]",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-[#5b3df5]/10 p-2 text-[#5b3df5]",
				children: icon
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-16 rounded-md" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-2xl font-bold text-[#14112b]",
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-[#4a4666]",
			children: caption
		})] })]
	});
}
function StatusRow({ label, value, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/35 px-3 py-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-[#4a4666]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg bg-[#5b3df5]/10 p-2 text-[#5b3df5]",
				children: icon
			}), label]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium capitalize text-[#14112b]",
			children: value
		})]
	});
}
//#endregion
export { SellerBusinessHub as component };
