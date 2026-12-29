import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Plus, B as MapPin, M as Pencil, R as MessageCircle, W as LoaderCircle, j as Phone, p as Trash2, x as ShoppingBag } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, m as DialogTrigger, p as DialogTitle, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { t as SignedImage } from "./signed-image-C7rpKRh5.mjs";
import { t as ImageUploader } from "./image-uploader-R7Qy9Tci.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace-Dz8uFJxw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var INK = "#1F1B16";
var PAPER = "#FFFBF0";
var ACCENT = "#E5484D";
var LISTING_DAYS = 30;
var FONT = {
	display: "'Bricolage Grotesque', sans-serif",
	hand: "'Caveat', cursive",
	mono: "'Space Mono', monospace"
};
var CORK = {
	backgroundColor: "#D6A66A",
	backgroundImage: "radial-gradient(rgba(90,52,18,.28) 1.2px, transparent 1.4px), radial-gradient(rgba(255,235,200,.22) 1px, transparent 1.3px)",
	backgroundSize: "14px 14px, 23px 23px",
	backgroundPosition: "0 0, 7px 9px",
	color: INK,
	fontFamily: FONT.display,
	overflowX: "hidden"
};
var SLIPS = [
	{
		paper: "#FFFBF0",
		tint: "#FFE9B8",
		rot: -1.5,
		pin: ["#FF8A8A", "#C92A2A"]
	},
	{
		paper: "#EAF4FF",
		tint: "#BFD9FF",
		rot: 1.2,
		pin: ["#8AB4FF", "#1F4FBF"]
	},
	{
		paper: "#FFF0F4",
		tint: "#FFC8D6",
		rot: -.8,
		pin: ["#FFE58A", "#C99A06"]
	},
	{
		paper: "#F0FBE9",
		tint: "#C8EDB0",
		rot: 1.6,
		pin: ["#FF8A8A", "#C92A2A"]
	},
	{
		paper: "#FFF7D6",
		tint: "#FFD97A",
		rot: -1.2,
		pin: ["#8AE6B8", "#0E8F6A"]
	},
	{
		paper: "#F3EEFF",
		tint: "#D9CCFF",
		rot: .9,
		pin: ["#8AB4FF", "#1F4FBF"]
	}
];
var CATEGORY_SUGGESTIONS = [
	"Books",
	"Electronics",
	"Hostel",
	"Cycles",
	"Stationery"
];
var CONDITIONS = [
	"New",
	"Like new",
	"Good",
	"Fair"
];
var fieldCls = "rounded-none border-2 border-[#1F1B16] bg-white text-base sm:text-sm text-[#1F1B16] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-[4px_4px_0_#1F1B16]";
var labelCls = "text-xs font-bold tracking-wide text-[#1F1B16]";
var dialogPaperCls = "w-[calc(100vw-1.5rem)] max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-none border-0 p-4 sm:p-7 shadow-[0_14px_24px_rgba(60,35,10,.4)]";
function stickerButton(extra = "") {
	return `inline-flex items-center justify-center gap-1.5 font-extrabold text-white bg-[#E5484D] shadow-[0_4px_0_rgba(60,35,10,.35)] hover:brightness-110 disabled:opacity-60 transition ${extra}`;
}
function useNoticeBoardFonts() {
	(0, import_react.useEffect)(() => {
		const id = "noticeboard-fonts";
		if (document.getElementById(id)) return;
		const link = document.createElement("link");
		link.id = id;
		link.rel = "stylesheet";
		link.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@600;700&family=Space+Mono:wght@400;700&display=swap";
		document.head.appendChild(link);
	}, []);
}
function isBooks(category) {
	return (category ?? "").trim().toLowerCase() === "books";
}
function discountPct(price, original) {
	if (!original || original <= price || price < 0) return null;
	return Math.round((original - price) / original * 100);
}
function inDays(days) {
	return new Date(Date.now() + days * 864e5).toISOString();
}
function isExpired(item) {
	return item.auto_hide && !!item.expires_at && new Date(item.expires_at).getTime() < Date.now();
}
function formatDate(iso) {
	return new Date(iso).toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function contactAction(item) {
	const digits = (item.contact ?? "").replace(/\D/g, "");
	if (digits.length < 10 || digits.length > 15) return null;
	const num = digits.length === 10 ? `91${digits}` : digits;
	return item.contact_method === "call" ? {
		href: `tel:+${num}`,
		label: "Call seller",
		call: true
	} : {
		href: `https://wa.me/${num}`,
		label: "Message on WhatsApp",
		call: false
	};
}
function Pin({ colors }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: "absolute -top-3 left-1/2 -ml-3 h-6 w-6 rounded-full shadow-md",
		style: { background: `radial-gradient(circle at 35% 30%, ${colors[0]}, ${colors[1]} 70%)` }
	});
}
function Tag$1({ children, dashed, solid }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "px-2 py-0.5 text-[11px]",
		style: {
			fontFamily: FONT.mono,
			border: `1.5px ${dashed ? "dashed" : "solid"} ${INK}`,
			background: solid ? INK : "transparent",
			color: solid ? PAPER : INK
		},
		children
	});
}
function Price({ value, original, size = 34 }) {
	const showOriginal = !!original && original > value;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex shrink-0 flex-wrap items-baseline justify-end gap-x-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "whitespace-nowrap font-bold leading-none -rotate-3",
			style: {
				fontFamily: FONT.hand,
				fontSize: size,
				color: ACCENT
			},
			children: ["₹", Number(value).toLocaleString("en-IN")]
		}), showOriginal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-xs line-through opacity-60",
			style: { fontFamily: FONT.mono },
			children: ["₹", Number(original).toLocaleString("en-IN")]
		})]
	});
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: "min-h-10 px-3.5 py-2 text-xs transition-colors sm:min-h-0 sm:px-3 sm:py-1.5",
		style: {
			fontFamily: FONT.mono,
			border: `2px solid ${INK}`,
			background: active ? INK : "#fff",
			color: active ? PAPER : INK
		},
		children
	});
}
function Toggle({ checked, onChange, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": checked,
			"aria-label": label,
			onClick: () => onChange(!checked),
			className: "flex h-[30px] w-[52px] shrink-0 items-center px-[3px]",
			style: {
				border: `2.5px solid ${INK}`,
				background: checked ? ACCENT : "#fff",
				justifyContent: checked ? "flex-end" : "flex-start"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-5 w-5",
				style: {
					background: PAPER,
					border: `2px solid ${INK}`
				}
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-bold",
			children: label
		})]
	});
}
function SectionTitle({ n, title, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-3 gap-y-1 pt-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold",
				style: {
					background: INK,
					color: PAPER
				},
				children: n
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xl font-extrabold",
				children: title
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xl font-bold opacity-70",
				style: { fontFamily: FONT.hand },
				children: hint
			})
		]
	});
}
function MarketplacePage() {
	useNoticeBoardFonts();
	const { data: p } = useProfile();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [editingItem, setEditingItem] = (0, import_react.useState)(null);
	const [viewing, setViewing] = (0, import_react.useState)(null);
	const q = useQuery({
		queryKey: ["marketplace"],
		queryFn: async () => {
			const { data, error } = await supabase.from("marketplace_items").select(`
          id,
          seller_id,
          title,
          description,
          price,
          original_price,
          negotiable,
          category,
          condition,
          subject,
          author,
          edition,
          address,
          free_after,
          contact,
          contact_method,
          auto_hide,
          expires_at,
          status,
          images,
          created_at
        `).order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("marketplace_items").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Listing removed");
			qc.invalidateQueries({ queryKey: ["marketplace"] });
		},
		onError: (e) => {
			toast.error(e.message);
		}
	});
	const myId = p?.profile?.user_id;
	const filtered = q.data?.filter((r) => {
		if (isExpired(r) && r.seller_id !== myId) return false;
		const term = search.trim().toLowerCase();
		if (!term) return true;
		return r.title?.toLowerCase().includes(term) || r.description?.toLowerCase().includes(term) || r.category?.toLowerCase().includes(term) || r.condition?.toLowerCase().includes(term) || r.subject?.toLowerCase().includes(term) || r.author?.toLowerCase().includes(term) || r.contact?.toLowerCase().includes(term) || r.address?.toLowerCase().includes(term);
	}) ?? [];
	function startEdit(item) {
		setViewing(null);
		setEditingItem(item);
		setEditOpen(true);
	}
	function closeEdit() {
		setEditOpen(false);
		setEditingItem(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Marketplace",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)]",
				style: CORK,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 sm:space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "inline-block -rotate-2 px-4 py-1 text-2xl sm:text-3xl font-extrabold tracking-tight shadow-[0_3px_0_rgba(60,35,10,.25)]",
								style: {
									background: PAPER,
									borderTop: "10px solid rgba(255,214,102,.85)"
								},
								children: "Marketplace"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xl sm:text-2xl font-bold",
								style: {
									fontFamily: FONT.hand,
									color: "#3B2410"
								},
								children: "buy & sell within your university"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex w-full items-center gap-3 sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Search the board...",
									"aria-label": "Search listings",
									value: search,
									onChange: (e) => setSearch(e.target.value),
									className: `h-11 min-w-0 flex-1 sm:w-60 sm:flex-none shadow-[0_3px_0_rgba(60,35,10,.25)] ${fieldCls}`,
									style: { fontFamily: FONT.mono }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
									open,
									onOpenChange: setOpen,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: stickerButton("h-11 shrink-0 px-4 text-sm sm:px-6 sm:text-base rotate-2"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Sell something"]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
										className: `max-w-2xl ${dialogPaperCls}`,
										style: {
											background: PAPER,
											fontFamily: FONT.display
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold -rotate-2 origin-left",
											style: {
												fontFamily: FONT.hand,
												color: ACCENT
											},
											children: "new on the board"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
											className: "text-3xl font-extrabold tracking-tight sm:text-4xl",
											children: "List something"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewItemForm, { onDone: () => {
											setOpen(false);
											qc.invalidateQueries({ queryKey: ["marketplace"] });
										} })]
									})]
								})]
							})]
						}),
						q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 px-5 py-3 shadow-md",
							style: {
								background: PAPER,
								fontFamily: FONT.mono
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Loading the board..."]
						}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-md -rotate-1 p-10 text-center shadow-lg",
							style: { background: "#FFE066" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-3xl font-bold",
								style: { fontFamily: FONT.hand },
								children: "Nothing pinned here yet."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs",
								style: { fontFamily: FONT.mono },
								children: "Be the first to list something."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-x-6 gap-y-10 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
							children: filtered.map((item, i) => {
								const slip = SLIPS[i % SLIPS.length];
								const mine = item.seller_id === myId;
								const off = discountPct(item.price, item.original_price);
								const expired = isExpired(item);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "relative flex flex-col gap-3 p-4 pb-5 shadow-[0_8px_16px_rgba(60,35,10,.32)] transition-transform duration-200 rotate-[var(--r)] md:hover:rotate-0 md:hover:-translate-y-1.5",
									style: {
										background: slip.paper,
										"--r": `${slip.rot}deg`,
										opacity: expired ? .7 : 1
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { colors: slip.pin }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setViewing(item),
											"aria-label": `View ${item.title}`,
											className: "block w-full",
											children: item.images?.[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
												bucket: "marketplace-images",
												path: item.images[0],
												className: "w-full h-44 object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full h-44 flex items-center justify-center",
												style: { background: slip.tint },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
													className: "h-12 w-12",
													strokeWidth: 1.6
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "min-w-0 break-words text-xl font-extrabold leading-tight tracking-tight line-clamp-2",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
												value: item.price,
												original: item.original_price
											})]
										}),
										(item.edition || item.author) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs opacity-80 line-clamp-1",
											style: { fontFamily: FONT.mono },
											children: [item.edition ? `${item.edition} ed.` : null, item.author].filter(Boolean).join(" · ")
										}),
										item.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs line-clamp-2 opacity-75",
											style: { fontFamily: FONT.mono },
											children: item.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												item.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, { children: item.category }),
												item.condition && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, {
													dashed: true,
													children: item.condition
												}),
												item.negotiable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, {
													dashed: true,
													children: "Negotiable"
												}),
												off !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag$1, {
													solid: true,
													children: [off, "% off"]
												}),
												expired && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, {
													solid: true,
													children: "Hidden: expired"
												})
											]
										}),
										item.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-xs opacity-80",
											style: { fontFamily: FONT.mono },
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 shrink-0" }),
												item.address,
												item.free_after ? ` · free after ${item.free_after}` : ""
											]
										}),
										item.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs opacity-80",
											style: { fontFamily: FONT.mono },
											children: ["Contact: ", item.contact]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-auto flex flex-wrap items-center gap-2 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setViewing(item),
												className: "min-h-11 min-w-[120px] flex-1 py-2.5 text-sm font-extrabold hover:brightness-125",
												style: {
													background: INK,
													color: PAPER
												},
												children: "View listing"
											}), mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => startEdit(item),
												"aria-label": "Edit listing",
												className: "flex h-11 items-center gap-1 px-3 text-xs font-bold hover:bg-black/5",
												style: { border: `2px solid ${INK}` },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }), "Edit"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => del.mutate(item.id),
												disabled: del.isPending,
												"aria-label": "Delete listing",
												className: "flex h-11 w-11 items-center justify-center text-[#C92A2A] hover:bg-[#C92A2A]/10 disabled:opacity-50",
												style: { border: "2px solid #C92A2A" },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
											})] })]
										})
									]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto w-fit max-w-full -rotate-1 px-4 py-3 text-center text-xl font-bold shadow-lg sm:px-6 sm:text-2xl",
							style: {
								background: PAPER,
								fontFamily: FONT.hand
							},
							children: "meet on campus · pay face to face · chat on WhatsApp"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!viewing,
				onOpenChange: (value) => {
					if (!value) setViewing(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: `max-w-3xl ${dialogPaperCls}`,
					style: {
						background: PAPER,
						fontFamily: FONT.display
					},
					children: viewing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemDetails, {
						item: viewing,
						mine: viewing.seller_id === myId,
						deleting: del.isPending,
						onEdit: () => startEdit(viewing),
						onDelete: () => del.mutate(viewing.id, { onSuccess: () => setViewing(null) })
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: editOpen,
				onOpenChange: (value) => {
					if (!value) closeEdit();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: `max-w-2xl ${dialogPaperCls}`,
					style: {
						background: PAPER,
						fontFamily: FONT.display
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold -rotate-2 origin-left",
						style: {
							fontFamily: FONT.hand,
							color: ACCENT
						},
						children: "fix it up"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-3xl font-extrabold tracking-tight sm:text-4xl",
						children: "Edit Listing"
					})] }), editingItem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditItemForm, {
						item: editingItem,
						onDone: () => {
							closeEdit();
							qc.invalidateQueries({ queryKey: ["marketplace"] });
						}
					})]
				})
			})
		]
	});
}
function ItemDetails({ item, mine, deleting, onEdit, onDelete }) {
	const [idx, setIdx] = (0, import_react.useState)(0);
	const images = item.images ?? [];
	const action = contactAction(item);
	const off = discountPct(item.price, item.original_price);
	const rows = [
		["Category", item.category],
		["Subject", item.subject],
		["Author", item.author],
		["Edition", item.edition],
		["Condition", item.condition],
		["Pickup", item.address],
		["Free after", item.free_after],
		["Reach me by", item.contact_method === "call" ? "Call" : "WhatsApp"],
		["Contact", item.contact],
		["Posted", item.created_at ? formatDate(item.created_at) : null],
		["Listed until", item.auto_hide && item.expires_at ? formatDate(item.expires_at) : null]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 md:flex-row md:gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "md:w-[46%] space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative p-3 -rotate-1 shadow-[0_10px_18px_rgba(60,35,10,.3)]",
				style: { background: "#fff" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { colors: ["#FF8A8A", "#C92A2A"] }), images[idx] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
					bucket: "marketplace-images",
					path: images[idx],
					className: "w-full h-56 sm:h-72 object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-56 w-full items-center justify-center sm:h-72",
					style: { background: "#FFE9B8" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
						className: "h-16 w-16",
						strokeWidth: 1.4
					})
				})]
			}), images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-3 pl-1",
				children: images.map((path, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setIdx(n),
					"aria-label": `Show photo ${n + 1}`,
					className: "h-16 w-16 bg-white p-1 shadow-md",
					style: {
						transform: `rotate(${n % 2 ? -2 : 2}deg)`,
						outline: n === idx ? `3px solid ${ACCENT}` : "none"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
						bucket: "marketplace-images",
						path,
						className: "h-full w-full object-cover"
					})
				}, path))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 min-w-0 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "space-y-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							item.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, { children: item.category }),
							item.condition && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, {
								dashed: true,
								children: item.condition
							}),
							item.negotiable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag$1, {
								dashed: true,
								children: "Negotiable"
							}),
							off !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag$1, {
								solid: true,
								children: [off, "% off"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "break-words text-3xl font-extrabold leading-none tracking-tight sm:text-4xl",
						children: item.title
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
					value: item.price,
					original: item.original_price,
					size: 60
				}) }),
				item.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-1 text-xs font-bold",
					style: { fontFamily: FONT.mono },
					children: "NOTES"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base leading-relaxed whitespace-pre-line",
					children: item.description
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid grid-cols-[104px_1fr] gap-x-3 gap-y-2.5 pt-4 text-sm",
					style: {
						fontFamily: FONT.mono,
						borderTop: "2px dashed rgba(31,27,22,.35)"
					},
					children: rows.map(([k, v]) => v && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contents",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "opacity-60",
							children: k
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-bold break-words",
							children: v
						})]
					}, k))
				}),
				action && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: action.href,
					target: action.call ? void 0 : "_blank",
					rel: "noreferrer",
					className: "flex items-center justify-center gap-2 py-4 text-lg font-extrabold text-white shadow-[0_5px_0_rgba(60,35,10,.35)] hover:brightness-110",
					style: { background: action.call ? INK : "#1F8F55" },
					children: [action.call ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), action.label]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs opacity-70",
					style: { fontFamily: FONT.mono },
					children: "Meet in daylight at a public spot on campus and check the item before you pay."
				}),
				mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 p-4 rotate-1 shadow-md",
					style: { background: "#FFE066" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-auto text-xs font-bold",
							style: { fontFamily: FONT.mono },
							children: "YOUR LISTING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onEdit,
							className: "flex items-center gap-1 px-4 py-2 text-sm font-extrabold",
							style: {
								background: INK,
								color: PAPER
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }), "Edit"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onDelete,
							disabled: deleting,
							className: "flex items-center gap-1 bg-white px-4 py-1.5 text-sm font-extrabold text-[#C92A2A] disabled:opacity-50",
							style: { border: "2px solid #C92A2A" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), "Delete"]
						})
					]
				})
			]
		})]
	});
}
var emptyForm = {
	title: "",
	description: "",
	price: "0",
	original_price: "",
	negotiable: false,
	category: "",
	condition: "Good",
	subject: "",
	author: "",
	edition: "",
	address: "",
	free_after: "",
	contact: "",
	contact_method: "whatsapp",
	auto_hide: true
};
function formFromItem(item) {
	return {
		title: item.title,
		description: item.description ?? "",
		price: String(item.price),
		original_price: item.original_price != null ? String(item.original_price) : "",
		negotiable: !!item.negotiable,
		category: item.category ?? "",
		condition: item.condition ?? "Good",
		subject: item.subject ?? "",
		author: item.author ?? "",
		edition: item.edition ?? "",
		address: item.address ?? "",
		free_after: item.free_after ?? "",
		contact: item.contact ?? "",
		contact_method: item.contact_method ?? "whatsapp",
		auto_hide: item.auto_hide ?? true
	};
}
function toPayload(s, images) {
	const books = isBooks(s.category);
	const original = parseFloat(s.original_price);
	return {
		title: s.title,
		description: s.description || null,
		price: parseFloat(s.price) || 0,
		original_price: original > 0 ? original : null,
		negotiable: s.negotiable,
		category: s.category || null,
		condition: s.condition || null,
		subject: books ? s.subject || null : null,
		author: books ? s.author || null : null,
		edition: books ? s.edition || null : null,
		address: s.address || null,
		free_after: s.free_after || null,
		contact: s.contact || null,
		contact_method: s.contact_method,
		auto_hide: s.auto_hide,
		images
	};
}
function ItemFields({ state, setState, images, setImages, userId, idp }) {
	const upd = (k) => (e) => setState((s) => ({
		...s,
		[k]: e.target.value
	}));
	const put = (k, v) => setState((s) => ({
		...s,
		[k]: v
	}));
	const mono = { fontFamily: FONT.mono };
	const off = discountPct(parseFloat(state.price) || 0, parseFloat(state.original_price) || null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					n: 1,
					title: "Photos",
					hint: "first one is the cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUploader, {
					bucket: "marketplace-images",
					userId,
					value: images,
					onChange: setImages,
					max: 4
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						n: 2,
						title: "About the item"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: `${idp}-title`,
							className: labelCls,
							style: mono,
							children: "TITLE *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `${idp}-title`,
							className: fieldCls,
							style: mono,
							value: state.title,
							onChange: upd("title"),
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-cat`,
								className: labelCls,
								style: mono,
								children: "CATEGORY"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-cat`,
								className: fieldCls,
								style: mono,
								value: state.category,
								onChange: upd("category"),
								placeholder: "Books"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: CATEGORY_SUGGESTIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: state.category === c,
									onClick: () => put("category", c),
									children: c
								}, c))
							})
						]
					}),
					isBooks(state.category) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-[1fr_1fr_110px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: `${idp}-subject`,
									className: labelCls,
									style: mono,
									children: "SUBJECT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: `${idp}-subject`,
									className: fieldCls,
									style: mono,
									value: state.subject,
									onChange: upd("subject"),
									placeholder: "Computer Science"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: `${idp}-author`,
									className: labelCls,
									style: mono,
									children: "AUTHOR"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: `${idp}-author`,
									className: fieldCls,
									style: mono,
									value: state.author,
									onChange: upd("author")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: `${idp}-edition`,
									className: labelCls,
									style: mono,
									children: "EDITION"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: `${idp}-edition`,
									className: fieldCls,
									style: mono,
									value: state.edition,
									onChange: upd("edition"),
									placeholder: "3rd"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-cond`,
								className: labelCls,
								style: mono,
								children: "CONDITION"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-cond`,
								className: fieldCls,
								style: mono,
								value: state.condition,
								onChange: upd("condition")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: CONDITIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: state.condition === c,
									onClick: () => put("condition", c),
									children: c
								}, c))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: `${idp}-desc`,
							className: labelCls,
							style: mono,
							children: "NOTES"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: `${idp}-desc`,
							className: fieldCls,
							style: mono,
							value: state.description,
							onChange: upd("description"),
							rows: 3,
							placeholder: "Highlights, missing pages, what's included..."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						n: 3,
						title: "Price"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-price`,
								className: labelCls,
								style: mono,
								children: "ASKING PRICE (₹) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-price`,
								className: fieldCls,
								style: mono,
								type: "number",
								inputMode: "numeric",
								value: state.price,
								onChange: upd("price")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-orig`,
								className: labelCls,
								style: mono,
								children: "ORIGINAL PRICE (₹)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-orig`,
								className: fieldCls,
								style: mono,
								type: "number",
								inputMode: "numeric",
								value: state.original_price,
								onChange: upd("original_price")
							})]
						})]
					}),
					off !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xl font-bold",
						style: {
							fontFamily: FONT.hand,
							color: ACCENT
						},
						children: [
							"buyers will see ",
							off,
							"% off"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						checked: state.negotiable,
						onChange: (v) => put("negotiable", v),
						label: "Price is negotiable"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						n: 4,
						title: "Meet and contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-[1fr_180px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-addr`,
								className: labelCls,
								style: mono,
								children: "PICKUP ADDRESS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-addr`,
								className: fieldCls,
								style: mono,
								value: state.address,
								onChange: upd("address"),
								placeholder: "Enter pickup address"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${idp}-free`,
								className: labelCls,
								style: mono,
								children: "FREE AFTER"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `${idp}-free`,
								className: fieldCls,
								style: mono,
								value: state.free_after,
								onChange: upd("free_after"),
								placeholder: "4 to 6 pm"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `${labelCls} mr-1`,
								style: mono,
								children: "REACH ME BY"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								active: state.contact_method === "whatsapp",
								onClick: () => put("contact_method", "whatsapp"),
								children: "WhatsApp"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								active: state.contact_method === "call",
								onClick: () => put("contact_method", "call"),
								children: "Call"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: `${idp}-contact`,
							className: labelCls,
							style: mono,
							children: "WHATSAPP / PHONE NUMBER"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `${idp}-contact`,
							className: fieldCls,
							style: mono,
							value: state.contact,
							onChange: upd("contact"),
							placeholder: "10-digit number",
							type: "tel",
							inputMode: "numeric"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						checked: state.auto_hide,
						onChange: (v) => put("auto_hide", v),
						label: `Auto-hide this listing after ${LISTING_DAYS} days`
					})
				]
			})
		]
	});
}
function NewItemForm({ onDone }) {
	const { data: p } = useProfile();
	const [state, setState] = (0, import_react.useState)(emptyForm);
	const [images, setImages] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		if (!p?.profile) return;
		setBusy(true);
		try {
			const { error } = await supabase.from("marketplace_items").insert({
				seller_id: p.profile.user_id,
				university_id: p.profile.university_id,
				...toPayload(state, images),
				expires_at: state.auto_hide ? inDays(LISTING_DAYS) : null
			});
			if (error) throw error;
			toast.success("Listed");
			onDone();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemFields, {
			idp: "new",
			state,
			setState,
			images,
			setImages,
			userId: p?.profile?.user_id ?? ""
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "submit",
			disabled: busy,
			className: stickerButton("w-full py-4 text-xl"),
			children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Pin it to the board →"]
		})]
	});
}
function EditItemForm({ item, onDone }) {
	const [state, setState] = (0, import_react.useState)(() => formFromItem(item));
	const [images, setImages] = (0, import_react.useState)(item.images ?? []);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		try {
			const keepExpiry = item.auto_hide && !!item.expires_at && !isExpired(item);
			const expires_at = !state.auto_hide ? null : keepExpiry ? item.expires_at : inDays(LISTING_DAYS);
			const { error } = await supabase.from("marketplace_items").update({
				...toPayload(state, images),
				expires_at
			}).eq("id", item.id);
			if (error) throw error;
			toast.success("Listing updated successfully");
			onDone();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemFields, {
			idp: "edit",
			state,
			setState,
			images,
			setImages,
			userId: item.seller_id
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-3 pt-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "flex-1 py-3.5 text-base font-extrabold disabled:opacity-60",
				style: {
					border: `2px solid ${INK}`,
					background: "#fff"
				},
				onClick: onDone,
				disabled: busy,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				className: stickerButton("flex-1 py-3.5 text-base"),
				disabled: busy,
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Save Changes"]
			})]
		})]
	});
}
//#endregion
export { MarketplacePage as component };
