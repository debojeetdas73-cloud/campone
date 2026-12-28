import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime, a as Overlay2, c as Title2, i as Description2, n as Cancel, o as Portal2, r as Content2, s as Root2, t as Action } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as buttonVariants, r as cn, t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { $ as Image$1, A as Plus, At as CircleX, C as ShieldCheck, D as School, Dt as ClipboardList, E as Search, Et as ClipboardPenLine, Gt as Building2, Ht as CalendarDays, It as ChevronRight, Jt as BookMarked, K as Link, Kt as Briefcase, Lt as ChevronLeft, M as Pencil, Nt as CircleCheck, O as Printer, Ot as ClipboardCheck, P as NotebookPen, St as CreditCard, Tt as Clock3, Ut as CalendarClock, W as LoaderCircle, Y as Library, Zt as BadgeIndianRupee, _ as Store, _t as ExternalLink, at as Globe, bt as Download, d as TriangleAlert, dt as FilePenLine, h as Tag, ht as Eye, i as UsersRound, it as GraduationCap, j as Phone, l as Upload, lt as Flag, mt as FileCheckCorner, o as UserRound, p as Trash2, q as Link2, qt as BookOpen, r as Users, rt as Handshake, st as Funnel, t as X, u as Trophy, ut as FileText, v as Sparkles, vt as Ellipsis, z as Megaphone, zt as Check } from "../_libs/lucide-react.mjs";
import { c as Dialog, d as DialogFooter, f as DialogHeader, l as DialogContent, p as DialogTitle, u as DialogDescription, v as useProfile } from "./command-aCykkyjh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Sheet, c as SheetTitle, l as Skeleton, o as SheetContent, s as SheetHeader, t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
import { t as Badge } from "./badge-B3f60TId.mjs";
import { t as Textarea } from "./textarea-DjqHhWkA.mjs";
import { a as publicBusinessImage, i as formatRupees, n as businessDb, r as errorMessage, t as BUSINESS_VERIFICATION_BUCKET } from "./business-hub-CE8kpRcN.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-C5Nmk_bj.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CA_Ke5Cp.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DamjaduW.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/radix-ui__react-slider.mjs";
import { t as src_default } from "../_libs/react-easy-crop.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { t as Z } from "../_libs/react-to-print.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CQ4izMwA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
async function cropImage(imageSrc, pixelCrop) {
	const image = await createImage(imageSrc);
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	canvas.width = 512;
	canvas.height = 512;
	ctx.drawImage(image, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, 512, 512);
	return new Promise((resolve) => {
		canvas.toBlob((blob) => {
			resolve(blob);
		}, "image/png", 1);
	});
}
function createImage(url) {
	return new Promise((resolve) => {
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.src = url;
		image.onload = () => resolve(image);
	});
}
function LogoCropper({ open, image, onClose, onSave }) {
	const [crop, setCrop] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [croppedAreaPixels, setCroppedAreaPixels] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		async function updatePreview() {
			if (!image || !croppedAreaPixels) return;
			const blob = await cropImage(image, croppedAreaPixels);
			if (!blob) return;
			const url = URL.createObjectURL(blob);
			setPreview(url);
		}
		updatePreview();
	}, [image, croppedAreaPixels]);
	(0, import_react.useMemo)(() => {
		return {
			transform: `
            translate(${crop.x}px, ${crop.y}px)
            scale(${zoom})
        `,
			transformOrigin: "center center"
		};
	}, [crop, zoom]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Crop University Logo" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-[420px] rounded-lg bg-black",
						children: image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(src_default, {
							image,
							crop,
							zoom,
							aspect: 1,
							cropShape: "round",
							showGrid: false,
							onCropChange: setCrop,
							onZoomChange: setZoom,
							onCropComplete: (_, croppedPixels) => {
								setCroppedAreaPixels(croppedPixels);
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold",
								children: "Live Preview"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-40 w-40 rounded-full border-4 border-primary overflow-hidden shadow-lg",
								children: preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: preview,
									alt: "Preview",
									className: "h-full w-full object-cover"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zoom" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [zoom.toFixed(1), "x"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									value: [zoom],
									min: 1,
									max: 3,
									step: .1,
									onValueChange: (value) => setZoom(value[0])
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex justify-end gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => {
								onSave(croppedAreaPixels, zoom, crop);
							},
							children: "Save Logo"
						})]
					})
				]
			})]
		})
	});
}
function LogoUploader({ value, onChange }) {
	const fileInputRef = (0, import_react.useRef)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [cropOpen, setCropOpen] = (0, import_react.useState)(false);
	const [selectedImage, setSelectedImage] = (0, import_react.useState)(null);
	const uploadLogo = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"image/png",
			"image/jpeg",
			"image/jpg",
			"image/webp"
		].includes(file.type)) {
			alert("Only PNG, JPG and WEBP images are allowed.");
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			alert("Maximum image size is 5 MB.");
			return;
		}
		const img = new Image();
		img.src = URL.createObjectURL(file);
		img.onload = () => {
			if (img.width < 200 || img.height < 200) alert("This logo is low resolution and may appear blurry.");
			setSelectedImage(img.src);
			setCropOpen(true);
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center",
				children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: value,
					className: "h-28 w-28 rounded-full object-cover border"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-28 w-28 rounded-full border flex items-center justify-center bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "h-10 w-10 text-muted-foreground" })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: "image/*",
				onChange: uploadLogo,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				disabled: uploading,
				className: "w-full",
				onClick: () => fileInputRef.current?.click(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 h-4 w-4" }), uploading ? "Uploading..." : "Upload Logo"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoCropper, {
				open: cropOpen,
				image: selectedImage,
				onClose: () => setCropOpen(false),
				onSave: async (pixels) => {
					if (!selectedImage) return;
					setUploading(true);
					try {
						const blob = await cropImage(selectedImage, pixels);
						if (!blob) {
							setUploading(false);
							return;
						}
						const fileName = `logo-${Date.now()}.png`;
						const { error } = await supabase.storage.from("institution-logos").upload(fileName, blob, {
							upsert: true,
							contentType: "image/png"
						});
						if (error) throw error;
						const { data } = supabase.storage.from("institution-logos").getPublicUrl(fileName);
						onChange(data.publicUrl);
						if (fileInputRef.current) fileInputRef.current.value = "";
						setCropOpen(false);
					} catch (error) {
						console.error(error);
						alert("Logo upload failed.");
					} finally {
						setUploading(false);
					}
				}
			})
		]
	});
}
function UniversityForm({ open, university, form, onOpenChange, onFormChange, onCreate, onSubmit }) {
	const isEditing = university !== null;
	const updateField = (key, value) => {
		onFormChange({
			...form,
			[key]: value
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			onClick: onCreate,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), isEditing ? "Edit University" : "Add University"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: isEditing ? "Edit University" : "Add University" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoUploader, {
								value: form.logo_url,
								onChange: (url) => updateField("logo_url", url)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "University Name *",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Hariyana University",
								value: form.name,
								onChange: (event) => updateField("name", event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "Short Name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "eg:HU",
								value: form.short_name,
								onChange: (event) => updateField("short_name", event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "University Code",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, { placeholder: "DU001" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "Type",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-10 w-full rounded-md border px-3",
								value: form.institution_type,
								onChange: (event) => updateField("institution_type", event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "state",
										children: "State University"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "central",
										children: "Central University"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "private",
										children: "Private University"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "deemed",
										children: "Deemed University"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "State",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.state,
								onChange: (event) => updateField("state", event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
							label: "City",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.city,
								onChange: (event) => updateField("city", event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								label: "Website",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.website,
									onChange: (event) => updateField("website", event.target.value)
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormField, {
								label: "Description",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: "w-full rounded-md border p-3",
									rows: 4,
									placeholder: "About the university...",
									value: form.description,
									onChange: (event) => updateField("description", event.target.value)
								})
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-end gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onSubmit,
						children: isEditing ? "Update University" : "Save University"
					})]
				})
			]
		})]
	});
}
function FormField({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "text-sm font-medium",
		children: label
	}), children] });
}
function UniversityTable({ universities, isLoading, search, onView, onEdit, onDelete }) {
	const [page, setPage] = (0, import_react.useState)(1);
	const PAGE_SIZE = 10;
	const filtered = universities.filter((u) => {
		const keyword = search.toLowerCase();
		return u.name.toLowerCase().includes(keyword) || (u.short_name ?? "").toLowerCase().includes(keyword) || (u.state ?? "").toLowerCase().includes(keyword) || (u.city ?? "").toLowerCase().includes(keyword);
	});
	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const paginatedUniversities = (0, import_react.useMemo)(() => {
		const start = (page - 1) * PAGE_SIZE;
		return filtered.slice(start, start + PAGE_SIZE);
	}, [filtered, page]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-lg border p-4 space-y-4",
		children: [...Array(8)].map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-10 rounded-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-44" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-28" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-9 w-32" })]
		}, index))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-4 text-left",
						children: "Logo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-4 text-left",
						children: "Name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-4 text-left",
						children: "State"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-4 text-left",
						children: "City"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "p-4 text-left",
						children: "Action"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				colSpan: 5,
				className: "p-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 rounded-full bg-muted p-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-10 w-10 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold",
							children: "No universities found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Try changing your search or create a new university."
						})
					]
				})
			}) }) : paginatedUniversities.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-b",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-4",
						children: u.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: u.logo_url,
							className: "h-10 w-10 rounded-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-12 w-12 rounded-full overflow-hidden border-2 border-gray-200 bg-white shadow-sm flex items-center justify-center" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-4",
						children: u.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-4",
						children: u.state
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-4",
						children: u.city
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									onClick: () => onView(u),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									onClick: () => onEdit(u),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "destructive",
									onClick: () => onDelete(u.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					})
				]
			}, u.id)) })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-t p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					"Page ",
					page,
					" of ",
					totalPages
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: page === 1,
					onClick: () => setPage((p) => p - 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: page === totalPages,
					onClick: () => setPage((p) => p + 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
				})]
			})]
		})]
	});
}
function UniversityStats({ departments, colleges, resources, students }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-4 mt-6",
		children: [
			{
				title: "Departments",
				value: departments,
				icon: Building2
			},
			{
				title: "Colleges",
				value: colleges,
				icon: GraduationCap
			},
			{
				title: "Resources",
				value: resources,
				icon: BookOpen
			},
			{
				title: "Students",
				value: students,
				icon: Users
			}
		].map((item) => {
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg border p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-2xl font-bold",
						children: item.value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-8 w-8 text-primary" })]
				})
			}, item.title);
		})
	});
}
function UniversityDrawer({ open, onOpenChange, university, onEdit, onDelete }) {
	if (!university) return null;
	const { data: stats } = useQuery({
		queryKey: ["university-stats", university.id],
		enabled: !!university,
		queryFn: async () => {
			const [departments, colleges, profiles, notes, pyq] = await Promise.all([
				supabase.from("departments").select("*", {
					count: "exact",
					head: true
				}).eq("university_id", university.id),
				supabase.from("colleges").select("*", {
					count: "exact",
					head: true
				}).eq("university_id", university.id),
				supabase.from("profiles").select("*", {
					count: "exact",
					head: true
				}).eq("university_id", university.id),
				supabase.from("notes").select("*", {
					count: "exact",
					head: true
				}).eq("university_id", university.id),
				supabase.from("pyqs").select("*", {
					count: "exact",
					head: true
				}).eq("university_id", university.id)
			]);
			return {
				departments: departments.count ?? 0,
				colleges: colleges.count ?? 0,
				students: profiles.count ?? 0,
				resources: (notes.count ?? 0) + (pyq.count ?? 0)
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "w-[520px] sm:max-w-[520px] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "University Details" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col items-center",
					children: [
						university.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: university.logo_url,
							alt: university.name,
							className: "h-28 w-28 rounded-full border object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 w-28 rounded-full border bg-muted" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 text-2xl font-bold text-center",
							children: university.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: university.short_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							className: "mt-3",
							children: university.institution_type
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "State"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: university.state || "-" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "City"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: university.city || "-" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Website"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: university.website || "-" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: university.status })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversityStats, {
					departments: stats?.departments ?? 0,
					colleges: stats?.colleges ?? 0,
					resources: stats?.resources ?? 0,
					students: stats?.students ?? 0
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "w-full",
							onClick: () => onEdit(university),
							children: "Edit University"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "w-full",
							onClick: () => {
								if (university.website) window.open(university.website, "_blank");
							},
							children: "Open Website"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "destructive",
							className: "w-full",
							onClick: () => {
								if (confirm(`Delete "${university.name}"?`)) {
									onDelete(university.id);
									onOpenChange(false);
								}
							},
							children: "Delete University"
						})
					]
				})
			]
		})
	});
}
function UniversitySearch({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full max-w-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			placeholder: "Search universities...",
			value,
			onChange: (e) => onChange(e.target.value),
			className: "pl-10"
		})]
	});
}
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
function DeleteUniversity({ open, onOpenChange, universityName, onConfirm }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete University?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
			"Are you sure you want to delete",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: universityName }),
			"?",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"This will perform a soft delete, and the university can be restored later."
		] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: onConfirm,
			className: "bg-red-600 hover:bg-red-700",
			children: "Delete"
		})] })] })
	});
}
var createEmptyUniversityForm = () => ({
	name: "",
	short_name: "",
	institution_type: "state",
	state: "",
	city: "",
	website: "",
	description: "",
	logo_url: ""
});
var UNIVERSITIES_QUERY_KEY$1 = ["universities"];
function Universities() {
	const [isFormOpen, setIsFormOpen] = (0, import_react.useState)(false);
	const [editingUniversity, setEditingUniversity] = (0, import_react.useState)(null);
	const [selectedUniversity, setSelectedUniversity] = (0, import_react.useState)(null);
	const [stats, setStats] = (0, import_react.useState)({
		departments: 0,
		colleges: 0,
		students: 0,
		resources: 0
	});
	const [search, setSearch] = (0, import_react.useState)("");
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	const [deletingUniversity, setDeletingUniversity] = (0, import_react.useState)(null);
	const openDeleteDialog = (university) => {
		setDeletingUniversity(university);
		setDeleteOpen(true);
	};
	const [form, setForm] = (0, import_react.useState)(createEmptyUniversityForm);
	const queryClient = useQueryClient();
	const universities = useQuery({
		queryKey: UNIVERSITIES_QUERY_KEY$1,
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("*").is("deleted_at", null).order("name");
			if (error) throw error;
			return data;
		}
	});
	const openCreateForm = () => {
		setEditingUniversity(null);
		setForm(createEmptyUniversityForm());
		setIsFormOpen(true);
	};
	const openEditForm = (university) => {
		setEditingUniversity(university);
		setForm({
			name: university.name,
			short_name: university.short_name ?? "",
			institution_type: university.institution_type ?? "state",
			state: university.state ?? "",
			city: university.city ?? "",
			website: university.website ?? "",
			description: university.description ?? "",
			logo_url: university.logo_url ?? ""
		});
		setIsFormOpen(true);
	};
	const handleFormOpenChange = (open) => {
		setIsFormOpen(open);
		if (!open) setEditingUniversity(null);
	};
	const saveUniversity = async () => {
		if (!form.name.trim()) {
			toast.error("University name is required");
			return;
		}
		const slug = form.name.toLowerCase().replace(/\s+/g, "-");
		const universityValues = {
			name: form.name,
			short_name: form.short_name,
			institution_type: form.institution_type,
			state: form.state,
			city: form.city,
			website: form.website,
			description: form.description,
			logo_url: form.logo_url
		};
		const { error } = editingUniversity ? await supabase.from("universities").update(universityValues).eq("id", editingUniversity.id) : await supabase.from("universities").insert({
			...universityValues,
			slug,
			status: "active",
			is_verified: true
		});
		if (error) {
			console.error(error);
			toast.error(error.message);
			return;
		}
		toast.success(editingUniversity ? "University updated successfully." : "University added successfully.");
		handleFormOpenChange(false);
		setForm(createEmptyUniversityForm());
		await queryClient.invalidateQueries({ queryKey: UNIVERSITIES_QUERY_KEY$1 });
	};
	const deleteUniversity = async (id) => {
		const { error } = await supabase.from("universities").update({
			deleted_at: (/* @__PURE__ */ new Date()).toISOString(),
			status: "inactive"
		}).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("University deleted successfully.");
		await queryClient.invalidateQueries({ queryKey: UNIVERSITIES_QUERY_KEY$1 });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-bold",
				children: "Universities"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: "Manage universities registered in CampOne"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversityForm, {
				open: isFormOpen,
				university: editingUniversity,
				form,
				onOpenChange: handleFormOpenChange,
				onFormChange: setForm,
				onCreate: openCreateForm,
				onSubmit: saveUniversity
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-between items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversitySearch, {
					value: search,
					onChange: setSearch
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversityTable, {
				universities: universities.data ?? [],
				isLoading: universities.isLoading,
				search,
				onView: (university) => {
					setSelectedUniversity(university);
				},
				onEdit: openEditForm,
				onDelete: (id) => {
					const university = universities.data?.find((u) => u.id === id);
					if (university) openDeleteDialog(university);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversityDrawer, {
				open: selectedUniversity !== null,
				university: selectedUniversity,
				onOpenChange: (open) => {
					if (!open) setSelectedUniversity(null);
				},
				onEdit: (university) => {
					setSelectedUniversity(null);
					openEditForm(university);
				},
				onDelete: (id) => {
					const university = universities.data?.find((u) => u.id === id);
					if (university) {
						setSelectedUniversity(null);
						openDeleteDialog(university);
					}
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeleteUniversity, {
				open: deleteOpen,
				onOpenChange: setDeleteOpen,
				universityName: deletingUniversity?.name ?? "",
				onConfirm: async () => {
					if (!deletingUniversity) return;
					await deleteUniversity(deletingUniversity.id);
					setDeleteOpen(false);
					setDeletingUniversity(null);
				}
			})
		] })]
	});
}
function CollegeHeader({ college }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-b bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center px-8 py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-28 w-28 overflow-hidden rounded-2xl border bg-muted shadow-sm flex items-center justify-center",
					children: college.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: college.logo_url,
						alt: college.name,
						className: "h-full w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(School, { className: "h-12 w-12 text-muted-foreground" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 text-4xl font-bold tracking-tight font-bold text-center",
					children: college.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base text-center",
					children: college.is_independent ? "Independent Institution" : college.university?.name ?? "-"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap justify-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "default",
							children: "Active"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "secondary",
							children: college.ownership
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							children: college.college_type
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid w-full max-w-lg grid-cols-2 gap-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-muted-foreground",
							children: "Academic Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right font-medium",
							children: college.academic_status || "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-muted-foreground",
							children: "Established Year"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right font-medium",
							children: college.established_year ?? "-"
						})
					]
				})
			]
		})
	});
}
function CollegeOverview({ college }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "General Information" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "State",
				value: college.state
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "City",
				value: college.city
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "Address",
				value: college.address
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "Phone",
				value: college.phone
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "Email",
				value: college.email
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
				label: "Established",
				value: college.established_year
			})
		]
	}) })] });
}
function InfoRow({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium text-right",
			children: value || "-"
		})]
	});
}
function CollegeStatistics({ college, onOpenDepartments }) {
	const { data: stats } = useQuery({
		queryKey: ["college-statistics", college.id],
		queryFn: async () => {
			const [departments, students, notes, pyqs, events] = await Promise.all([
				supabase.from("departments").select("*", {
					count: "exact",
					head: true
				}).eq("college_id", college.id),
				supabase.from("profiles").select("*", {
					count: "exact",
					head: true
				}).eq("college_id", college.id),
				supabase.from("notes").select("*", {
					count: "exact",
					head: true
				}).eq("college_id", college.id),
				supabase.from("pyqs").select("*", {
					count: "exact",
					head: true
				}).eq("college_id", college.id),
				supabase.from("events").select("*", {
					count: "exact",
					head: true
				}).eq("college_id", college.id)
			]);
			return {
				departments: departments.count ?? 0,
				students: students.count ?? 0,
				notes: notes.count ?? 0,
				pyqs: pyqs.count ?? 0,
				events: events.count ?? 0
			};
		}
	});
	const cards = [
		{
			title: "Departments",
			count: stats?.departments ?? 0,
			icon: Building2,
			color: "text-blue-500",
			route: "departments"
		},
		{
			title: "Students",
			count: stats?.departments ?? 0,
			icon: Users,
			color: "text-green-500",
			route: "students"
		},
		{
			title: "Notes",
			count: stats?.notes ?? 0,
			icon: FileText,
			color: "text-cyan-500",
			route: "notes"
		},
		{
			title: "PYQs",
			count: stats?.pyqs ?? 0,
			icon: ClipboardList,
			color: "text-pink-500",
			route: "pyqs"
		},
		{
			title: "Events",
			count: stats?.events ?? 0,
			icon: CalendarDays,
			color: "text-red-500",
			route: "events"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-xl font-semibold mb-4",
		children: "Statistics"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-4",
		children: cards.map((item) => {
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary",
				onClick: () => {
					switch (item.route) {
						case "departments":
							if (!college.university_id) return;
							onOpenDepartments?.(college.university_id, college.id);
							break;
						default: console.log(item.route);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl font-bold",
						children: item.count
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-10 w-10 ${item.color}` })]
				})
			}, item.title);
		})
	})] });
}
function CollegeActions({ college, onEdit, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-xl font-semibold mb-4",
		children: "Actions"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "w-full justify-start",
				onClick: () => onEdit(college),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-2 h-4 w-4" }), "Edit College"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "w-full justify-start",
				disabled: !college.website?.trim(),
				onClick: () => {
					if (!college.website?.trim()) {
						toast.info("Website not available for this college.");
						return;
					}
					window.open(college.website, "_blank", "noopener,noreferrer");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "mr-2 h-4 w-4" }), "Open College Website"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "destructive",
				onClick: () => onDelete(college),
				className: "w-full justify-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), "Delete College"]
			})
		]
	})] });
}
function CollegeDrawer({ open, onOpenChange, college, onEdit, onDelete, onOpenDepartments }) {
	if (!college) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
			side: "right",
			className: "w-[700px] sm:max-w-[700px] p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "h-full overflow-y-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeHeader, { college }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-8 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeOverview, { college }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeStatistics, {
							college,
							onOpenDepartments
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeActions, {
							college,
							onEdit,
							onDelete
						})
					]
				})]
			})
		})
	});
}
function normalizeForm(form) {
	return JSON.parse(JSON.stringify(form, (_, value) => value === null || value === void 0 ? "" : value));
}
function hasFormChanged(current, initial) {
	return JSON.stringify(normalizeForm(current)) !== JSON.stringify(normalizeForm(initial));
}
function ConfirmDeleteDialog({ open, onOpenChange, title, itemName, itemType, onConfirm }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
			"Are you sure you want to delete",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: itemName }),
			"?",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"This will perform a soft delete for this",
			" ",
			itemType.toLowerCase(),
			" and it can be restored later."
		] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: onConfirm,
			className: "bg-red-600 hover:bg-red-700",
			children: "Delete"
		})] })] })
	});
}
var useAdminNavigationStore = create((set) => ({
	universityId: "all",
	collegeId: "all",
	activeMainTab: "dashboard",
	activeMetadataTab: "universities",
	setDepartmentFilters: (universityId, collegeId) => set({
		universityId,
		collegeId
	}),
	clearDepartmentFilters: () => set({
		universityId: "all",
		collegeId: "all"
	}),
	setMainTab: (tab) => set({ activeMainTab: tab }),
	setMetadataTab: (tab) => set({ activeMetadataTab: tab })
}));
var AFFILIATED_COLLEGE_TYPES = [
	{
		value: "engineering_college",
		label: "Engineering College"
	},
	{
		value: "degree_college",
		label: "Degree College"
	},
	{
		value: "medical_college",
		label: "Medical College"
	},
	{
		value: "law_college",
		label: "Law College"
	},
	{
		value: "polytechnic",
		label: "Polytechnic"
	},
	{
		value: "arts_science_college",
		label: "Arts & Science College"
	},
	{
		value: "commerce_college",
		label: "Commerce College"
	},
	{
		value: "other",
		label: "Other"
	}
];
var INDEPENDENT_INSTITUTION_TYPES = [
	{
		value: "iit",
		label: "Indian Institute of Technology (IIT)"
	},
	{
		value: "nit",
		label: "National Institute of Technology (NIT)"
	},
	{
		value: "iiit",
		label: "Indian Institute of Information Technology (IIIT)"
	},
	{
		value: "iim",
		label: "Indian Institute of Management (IIM)"
	},
	{
		value: "aiims",
		label: "All India Institute of Medical Sciences (AIIMS)"
	},
	{
		value: "nift",
		label: "National Institute of Fashion Technology (NIFT)"
	},
	{
		value: "government_institute",
		label: "Government Institute"
	},
	{
		value: "private_institute",
		label: "Private Institute"
	},
	{
		value: "research_institute",
		label: "Research Institute"
	},
	{
		value: "other",
		label: "Other"
	}
];
var OWNERSHIP_OPTIONS = [
	{
		value: "government",
		label: "Government"
	},
	{
		value: "private",
		label: "Private"
	},
	{
		value: "aided",
		label: "Government Aided"
	},
	{
		value: "public",
		label: "Public"
	},
	{
		value: "other",
		label: "Other"
	}
];
var ACADEMIC_STATUS_OPTIONS = [
	{
		value: "regular",
		label: "Regular"
	},
	{
		value: "autonomous",
		label: "Autonomous"
	},
	{
		value: "constituent",
		label: "Constituent"
	}
];
function CollegeForm({ open, college, form, initialForm, universities, onOpenChange, onFormChange, onCreate, onSubmit }) {
	const isEditing = college !== null;
	const hasChanges = hasFormChanged(form, initialForm);
	const updateField = (key, value) => {
		onFormChange({
			...form,
			[key]: value
		});
	};
	const isFormValid = (form.name ?? "").trim() !== "" && (form.college_type ?? "").trim() !== "" && (form.ownership ?? "").trim() !== "" && (form.academic_status ?? "").trim() !== "" && (form.is_independent || (form.university_id ?? "").trim() !== "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		onClick: onCreate,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), college ? "Edit College" : "Add College"]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-6xl max-h-[90vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: college ? "Edit College" : "Add College" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoUploader, {
								value: form.logo_url,
								onChange: (url) => updateField("logo_url", url)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Institution Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => updateField("is_independent", false),
									className: `cursor-pointer rounded-lg border p-4 transition-all ${!form.is_independent ? "border-primary bg-primary/10" : "hover:border-primary"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold",
										children: "Affiliated College"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "This college belongs to a university."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => onFormChange((prev) => ({
										...prev,
										is_independent: true,
										university_id: "",
										college_type: "iit"
									})),
									className: `cursor-pointer rounded-lg border p-4 transition-all ${form.is_independent ? "border-primary bg-primary/10" : "hover:border-primary"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-semibold",
											children: "Independent Institution"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: form.is_independent ? "Independent institutions do not require a parent university." : "Affiliated colleges must be linked to a parent university."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "IIT, NIT, IIIT, AIIMS, IIM, Engineering Colleges etc."
										})
									]
								})]
							})]
						}),
						!form.is_independent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["University ", !form.is_independent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-500",
									children: "*"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.university_id,
									onValueChange: (value) => updateField("university_id", value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select University" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: universities.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: u.id,
										children: u.name
									}, u.id)) })]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["College Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-500",
								children: "*"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.name,
								onChange: (e) => updateField("name", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Short Name(optional) " }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.short_name,
								onChange: (e) => updateField("short_name", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College Code(optional) " }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.code,
								onChange: (e) => updateField("code", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.college_type,
								onValueChange: (value) => updateField("college_type", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (form.is_independent ? INDEPENDENT_INSTITUTION_TYPES : AFFILIATED_COLLEGE_TYPES).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: item.value,
									children: item.label
								}, item.value)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Ownership" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.ownership,
								onValueChange: (value) => updateField("ownership", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select ownership" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: OWNERSHIP_OPTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: item.value,
									children: item.label
								}, item.value)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Academic Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.academic_status,
								onValueChange: (value) => updateField("academic_status", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select academic status" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ACADEMIC_STATUS_OPTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: item.value,
									children: item.label
								}, item.value)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.state,
								onChange: (e) => updateField("state", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.city,
								onChange: (e) => updateField("city", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Website" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.website,
								onChange: (e) => updateField("website", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "email",
								value: form.email,
								onChange: (e) => updateField("email", e.target.value),
								placeholder: "college@example.edu.in"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "tel",
								placeholder: "9876543210",
								value: form.phone,
								maxLength: 15,
								onChange: (e) => {
									const value = e.target.value.replace(/[^\d+ -]/g, "").slice(0, 15);
									updateField("phone", value);
								}
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Established Year" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: "1800",
								max: (/* @__PURE__ */ new Date()).getFullYear(),
								placeholder: "1994",
								value: form.established_year ?? "",
								onChange: (e) => {
									const value = e.target.value.slice(0, 4);
									updateField("established_year", value === "" ? null : Number(value));
								}
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 3,
								value: form.address,
								onChange: (e) => updateField("address", e.target.value),
								placeholder: "Full college address"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Pincode" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.pincode,
								onChange: (e) => updateField("pincode", e.target.value)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => onOpenChange(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onSubmit,
					disabled: !isFormValid || isEditing && !hasChanges,
					children: isEditing ? "Update College" : "Save College"
				})] })
			]
		})
	})] });
}
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
function CollegeTable({ colleges, onEdit, onDelete, onView }) {
	const [search, setSearch] = (0, import_react.useState)("");
	const [ownershipFilter, setOwnershipFilter] = (0, import_react.useState)("all");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [institutionFilter, setInstitutionFilter] = (0, import_react.useState)("all");
	const filteredColleges = (0, import_react.useMemo)(() => {
		const keyword = search.toLowerCase().trim();
		return colleges.filter((college) => {
			if (!(!keyword || (college.name ?? "").toLowerCase().includes(keyword) || (college.short_name ?? "").toLowerCase().includes(keyword) || (college.code ?? "").toLowerCase().includes(keyword) || (college.city ?? "").toLowerCase().includes(keyword) || (college.state ?? "").toLowerCase().includes(keyword) || (college.university?.name ?? "").toLowerCase().includes(keyword) || (college.university?.short_name ?? "").toLowerCase().includes(keyword))) return false;
			if (typeFilter !== "all" && college.college_type !== typeFilter) return false;
			if (statusFilter !== "all" && college.academic_status !== statusFilter) return false;
			if (institutionFilter !== "all") {
				if ((college.is_independent ? "independent" : "affiliated") !== institutionFilter) return false;
			}
			return true;
		});
	}, [
		colleges,
		search,
		ownershipFilter,
		typeFilter,
		statusFilter,
		institutionFilter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap gap-3 items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			placeholder: "Search colleges...",
			value: search,
			onChange: (e) => setSearch(e.target.value),
			className: "w-72"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: institutionFilter,
			onValueChange: setInstitutionFilter,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				className: "w-52",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Institution" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "all",
					children: "All Institutions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "affiliated",
					children: "Affiliated"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "independent",
					children: "Independent"
				})
			] })]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "border shadow-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "Logo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "College"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "University"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "City"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "State"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 text-right bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "Actions"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filteredColleges.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 6,
				className: "h-40 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "No Colleges Found"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Add your first college in CampOne"
					})] })
				})
			}) }) : filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				className: "h-20 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-12 w-12 rounded-full overflow-hidden border-2 border-gray-200 bg-white shadow-sm flex items-center justify-center",
						children: college.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: college.logo_url,
							alt: college.name,
							className: "h-full w-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-full w-full items-center justify-center bg-slate-100 text-slate-500 font-bold text-lg",
							children: college.short_name?.charAt(0) || college.name.charAt(0)
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: college.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [college.short_name, college.code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" • ", college.code] })]
						})] })
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: college.is_independent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "Independent Institution"
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: college.university?.name ?? "-"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: college.university?.short_name ?? ""
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: college.city ? college.city : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "—"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: college.state ? college.state : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "—"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full",
									onClick: () => onView(college),
									title: "View",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full",
									onClick: () => onEdit(college),
									title: "Edit",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full border-red-200 text-red-600 hover:bg-red-50",
									onClick: () => onDelete(college),
									title: "Delete",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					})
				]
			}, college.id)) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-t px-6 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Page 1 of 1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						disabled: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						disabled: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
					})]
				})]
			})]
		})
	})] });
}
var createEmptyCollegeForm = () => ({
	university_id: "",
	name: "",
	short_name: "",
	code: "",
	college_type: "affiliated",
	is_independent: false,
	logo_url: "",
	cover_url: "",
	website: "",
	email: "",
	phone: "",
	address: "",
	city: "",
	state: "",
	pincode: "",
	description: "",
	established_year: null,
	naac_grade: "",
	nirf_rank: null,
	ugc_approved: false,
	aicte_approved: false,
	ownership: "government",
	academic_status: "regular"
});
var COLLEGES_QUERY_KEY$1 = ["colleges"];
function Colleges() {
	const queryClient = useQueryClient();
	const { data: profileData } = useProfile();
	const scopedCollegeId = profileData?.roles.includes("college_admin") ? profileData.profile?.college_id : null;
	const { setDepartmentFilters, setMainTab, setMetadataTab } = useAdminNavigationStore();
	const [search, setSearch] = (0, import_react.useState)("");
	const [drawerOpen, setDrawerOpen] = (0, import_react.useState)(false);
	const [isFormOpen, setIsFormOpen] = (0, import_react.useState)(false);
	const [initialForm, setInitialForm] = (0, import_react.useState)(createEmptyCollegeForm());
	const [editingCollege, setEditingCollege] = (0, import_react.useState)(null);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [selectedCollege, setSelectedCollege] = (0, import_react.useState)(null);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	const [deletingCollege, setDeletingCollege] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(createEmptyCollegeForm);
	const colleges = useQuery({
		queryKey: [...COLLEGES_QUERY_KEY$1, scopedCollegeId],
		queryFn: async () => {
			let query = supabase.from("colleges").select(`
                  *,
             university:universities (
                id,
                 name,
                 short_name
             )
             `).is("deleted_at", null);
			if (scopedCollegeId) query = query.eq("id", scopedCollegeId);
			const { data, error } = await query.order("name");
			if (error) throw error;
			return data;
		}
	});
	const universities = useQuery({
		queryKey: ["universities-dropdown"],
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("id, name").is("deleted_at", null).order("name");
			if (error) throw error;
			return data;
		}
	});
	const openCreateForm = () => {
		setEditingCollege(null);
		setForm(createEmptyCollegeForm());
		setIsFormOpen(true);
	};
	const openEditForm = (college) => {
		setEditingCollege(college);
		const formData = {
			university_id: college.university_id ?? "",
			name: college.name ?? "",
			short_name: college.short_name ?? "",
			code: college.code ?? "",
			is_independent: college.is_independent,
			college_type: college.college_type ?? "",
			ownership: college.ownership ?? "",
			academic_status: college.academic_status ?? "",
			state: college.state ?? "",
			city: college.city ?? "",
			address: college.address ?? "",
			pincode: college.pincode ?? "",
			website: college.website ?? "",
			email: college.email ?? "",
			phone: college.phone ?? "",
			description: college.description ?? "",
			established_year: college.established_year,
			logo_url: college.logo_url ?? "",
			cover_url: college.cover_url ?? "",
			naac_grade: "",
			nirf_rank: null,
			ugc_approved: false,
			aicte_approved: false
		};
		setForm(formData);
		setInitialForm(formData);
		setEditingCollege(college);
		setIsFormOpen(true);
	};
	const handleView = (college) => {
		setSelectedCollege(college);
		setDrawerOpen(true);
	};
	const handleEdit = (college) => {
		setDrawerOpen(false);
		openEditForm(college);
	};
	const handleDelete = (college) => {
		setDrawerOpen(false);
		setDeletingCollege(college);
		setDeleteOpen(true);
	};
	const handleFormOpenChange = (open) => {
		setIsFormOpen(open);
		if (!open) {
			setEditingCollege(null);
			setInitialForm(createEmptyCollegeForm());
		}
	};
	const saveCollege = async () => {
		if (isSaving) return;
		if (editingCollege && !hasFormChanged(form, initialForm)) {
			toast.info("No changes detected.");
			return;
		}
		if (!form.is_independent && !form.university_id) {
			toast.error("Please select a university.");
			return;
		}
		if (!form.name.trim()) {
			toast.error("College name is required.");
			return;
		}
		setIsSaving(true);
		const { data: existingCollege } = await supabase.from("colleges").select("id").eq("name", form.name.trim()).is("deleted_at", null).maybeSingle();
		if (existingCollege && existingCollege.id !== editingCollege?.id) {
			toast.error("A college with this name already exists.");
			return;
		}
		if (form.code.trim()) {
			const { data: existingCode } = await supabase.from("colleges").select("id").eq("code", form.code.trim()).is("deleted_at", null).maybeSingle();
			if (existingCode && existingCode.id !== editingCollege?.id) {
				toast.error("College code already exists.");
				return;
			}
		}
		const slug = form.name.trim().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
		const collegeValues = {
			university_id: form.is_independent ? null : form.university_id,
			name: form.name,
			short_name: form.short_name,
			code: form.code,
			is_independent: form.is_independent,
			college_type: form.college_type,
			ownership: form.ownership,
			academic_status: form.academic_status,
			state: form.state,
			city: form.city,
			address: form.address,
			pincode: form.pincode,
			website: form.website,
			email: form.email,
			phone: form.phone,
			description: form.description,
			established_year: form.established_year,
			logo_url: form.logo_url
		};
		try {
			const { error } = editingCollege ? await supabase.from("colleges").update(collegeValues).eq("id", editingCollege.id) : await supabase.from("colleges").insert({
				...collegeValues,
				slug,
				status: "active",
				is_verified: true
			});
			if (error) throw error;
			toast.success(editingCollege ? `${form.name} updated successfully.` : `${form.name} added successfully.`);
		} catch (error) {
			toast.error(error.message);
		} finally {
			setIsSaving(false);
		}
		handleFormOpenChange(false);
		setForm(createEmptyCollegeForm());
		await queryClient.invalidateQueries({ queryKey: COLLEGES_QUERY_KEY$1 });
	};
	const deleteCollege = async (id) => {
		const { error } = await supabase.from("colleges").update({
			deleted_at: (/* @__PURE__ */ new Date()).toISOString(),
			status: "inactive"
		}).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("College deleted successfully.");
		await queryClient.invalidateQueries({ queryKey: COLLEGES_QUERY_KEY$1 });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-bold",
					children: "Colleges"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Manage colleges registered in CampOne"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeForm, {
					open: isFormOpen,
					college: editingCollege,
					form,
					initialForm,
					universities: universities.data ?? [],
					onOpenChange: handleFormOpenChange,
					onFormChange: setForm,
					onCreate: openCreateForm,
					onSubmit: saveCollege
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeTable, {
				colleges: colleges.data ?? [],
				onView: handleView,
				onEdit: handleEdit,
				onDelete: handleDelete
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeDrawer, {
				open: drawerOpen,
				onOpenChange: setDrawerOpen,
				college: selectedCollege,
				onEdit: handleEdit,
				onDelete: handleDelete,
				onOpenDepartments: (universityId, collegeId) => {
					setDepartmentFilters(universityId, collegeId);
					setDrawerOpen(false);
					setMainTab("metadata");
					setMetadataTab("departments");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteDialog, {
				open: deleteOpen,
				onOpenChange: setDeleteOpen,
				title: "Delete College?",
				itemName: deletingCollege?.name ?? "",
				itemType: "College",
				onConfirm: async () => {
					if (!deletingCollege) return;
					await deleteCollege(deletingCollege.id);
					setDeleteOpen(false);
					setDeletingCollege(null);
				}
			})
		]
	});
}
function DepartmentTable({ departments, universities, colleges, search, selectedUniversity, selectedCollege, onSearchChange, onUniversityChange, onCollegeChange, onEdit, onDelete, onView, onPrint }) {
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (selectedUniversity === "all") return [];
		return colleges.filter((college) => college.university_id === selectedUniversity);
	}, [colleges, selectedUniversity]);
	const showUniversityColumn = selectedUniversity === "all";
	const showCollegeColumn = selectedUniversity === "all" || selectedCollege === "all";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-6 flex flex-wrap items-center gap-3 justify-between",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					placeholder: "Search Department...",
					value: search,
					onChange: (e) => onSearchChange(e.target.value),
					className: "w-72"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: selectedUniversity,
					onValueChange: onUniversityChange,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Universities" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "all",
						children: "All Universities"
					}), universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: university.id,
						children: university.name
					}, university.id))] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: selectedCollege,
					onValueChange: onCollegeChange,
					disabled: selectedUniversity === "all",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Colleges" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Colleges"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "university",
							children: "🏛 University Departments"
						}),
						filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: college.id,
							children: college.name
						}, college.id))
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onPrint,
						children: "🖨 Print"
					})
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "border shadow-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "Department"
				}),
				showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold",
					children: "College"
				}),
				showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 bg-muted/20 text-[15px] font-semibold",
					children: "University"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "h-14 text-right bg-muted/20 text-[15px] font-semibold text-black dark:text-white",
					children: "Actions"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: departments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 2 + (showCollegeColumn ? 1 : 0) + (showUniversityColumn ? 1 : 0),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [search || selectedUniversity !== "all" || selectedCollege !== "all" ? "No departments match the selected filters." : "No departments have been added yet.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Add your first department to get started."
					})] })
				})
			}) }) : departments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				className: "cursor-pointer h-20 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all",
				onClick: () => onView(department),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: department.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: department.code || "No code"
						})]
					}) }),
					showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: department.college?.name || "—" }),
					showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: department.university?.name || "—" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full",
									onClick: (e) => {
										e.stopPropagation();
										onView(department);
									},
									title: "View",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full",
									onClick: (e) => {
										e.stopPropagation();
										onEdit(department);
									},
									title: "Edit",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 rounded-full border-red-200 text-red-600 hover:bg-red-50",
									onClick: (e) => {
										e.stopPropagation();
										onDelete(department);
									},
									title: "Delete",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					})
				]
			}, department.id)) })] })
		})
	})] });
}
function DepartmentStatistics({ students, semesters, subjects, notes, pyqs, onStudents, onSemesters, onSubjects, onNotes, onPyqs }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3",
		children: [
			{
				title: "Students",
				value: students,
				icon: Users,
				click: onStudents
			},
			{
				title: "Semesters",
				value: semesters,
				icon: GraduationCap,
				click: onSemesters
			},
			{
				title: "Subjects",
				value: subjects,
				icon: BookOpen,
				click: onSubjects
			},
			{
				title: "Notes",
				value: notes,
				icon: NotebookPen,
				click: onNotes
			},
			{
				title: "PYQs",
				value: pyqs,
				icon: FileText,
				click: onPyqs
			}
		].map((card) => {
			const Icon = card.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "cursor-pointer p-4 hover:bg-muted transition",
				onClick: card.click,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: card.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-bold",
						children: card.value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-7 h-7" })]
				})
			}, card.title);
		})
	});
}
function DepartmentDrawer({ open, onOpenChange, department, onEdit, onDelete }) {
	if (!department) return null;
	console.log("Drawer opened:", department.name);
	const statistics = useQuery({
		queryKey: ["department-statistics", department.id],
		queryFn: async () => {
			const studentQuery = supabase.from("profiles").select("*", {
				count: "exact",
				head: true
			}).eq("department_id", department.id);
			if (department.college_id) studentQuery.eq("college_id", department.college_id);
			else studentQuery.is("college_id", null);
			const [students, semesters, subjects, notes, pyqs] = await Promise.all([
				studentQuery,
				supabase.from("semesters").select("*", {
					count: "exact",
					head: true
				}).eq("department_id", department.id),
				supabase.from("subjects").select("*", {
					count: "exact",
					head: true
				}).eq("department_id", department.id),
				supabase.from("notes").select("*", {
					count: "exact",
					head: true
				}).eq("department_id", department.id),
				supabase.from("pyqs").select("*", {
					count: "exact",
					head: true
				}).eq("department_id", department.id)
			]);
			return {
				students: students.count ?? 0,
				semesters: semesters.count ?? 0,
				subjects: subjects.count ?? 0,
				notes: notes.count ?? 0,
				pyqs: pyqs.count ?? 0
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "w-[520px] sm:max-w-[520px] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: department.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Department"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentStatistics, {
						students: statistics.data?.students ?? 0,
						semesters: statistics.data?.semesters ?? 0,
						subjects: statistics.data?.subjects ?? 0,
						notes: statistics.data?.notes ?? 0,
						pyqs: statistics.data?.pyqs ?? 0,
						onStudents: () => {},
						onSemesters: () => {},
						onSubjects: () => {},
						onNotes: () => {},
						onPyqs: () => {}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "w-full",
						onClick: () => onEdit(department),
						children: "Edit department"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "destructive",
						className: "w-full",
						onClick: () => {
							if (confirm(`Delete "${department.name}"?`)) {
								onDelete(department);
								onOpenChange(false);
							}
						},
						children: "Delete department"
					})]
				})
			]
		})
	});
}
function DepartmentForm({ open, department, form, initialForm, universities, colleges, onOpenChange, onFormChange, onSubmit }) {
	const isEditing = department !== null;
	const hasChanges = hasFormChanged(form, initialForm);
	const filteredColleges = (0, import_react.useMemo)(() => {
		return colleges.filter((college) => college.university_id === form.university_id);
	}, [colleges, form.university_id]);
	const [checkingName, setCheckingName] = (0, import_react.useState)(false);
	const [nameExists, setNameExists] = (0, import_react.useState)(false);
	const [existingDepartment, setExistingDepartment] = (0, import_react.useState)("");
	const [validationScope, setValidationScope] = (0, import_react.useState)(null);
	const [validationMessage, setValidationMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (form.name.trim().length < 2) {
			setCheckingName(false);
			setNameExists(false);
			setExistingDepartment("");
			setValidationScope(null);
			setValidationMessage("");
			return;
		}
		if (!form.university_id) {
			setCheckingName(false);
			setNameExists(false);
			setExistingDepartment("");
			setValidationScope(null);
			setValidationMessage("Select a university first.");
			return;
		}
		const timer = setTimeout(async () => {
			setCheckingName(true);
			if (form.college_id) {
				setValidationScope("college");
				const { data, error } = await supabase.from("departments").select("id,name").eq("college_id", form.college_id).ilike("name", form.name.trim()).maybeSingle();
				setCheckingName(false);
				if (error) return;
				if (department && data && data.id === department.id) {
					setNameExists(false);
					setValidationMessage("Department name is available.");
					return;
				}
				if (data) {
					setNameExists(true);
					setExistingDepartment(data.name);
					setValidationMessage(`Department already exists in this college.`);
				} else {
					setNameExists(false);
					setExistingDepartment("");
					setValidationMessage("Department name is available.");
				}
				return;
			}
			setValidationScope("university");
			const { data, error } = await supabase.from("departments").select("id").eq("university_id", form.university_id).ilike("name", form.name.trim()).limit(1);
			setCheckingName(false);
			if (error) return;
			if (data.length > 0) {
				setNameExists(false);
				setValidationMessage("Department already exists in this university.");
			} else {
				setNameExists(false);
				setValidationMessage("Department not found in this university.");
			}
		}, 500);
		return () => clearTimeout(timer);
	}, [
		form.name,
		form.university_id,
		form.college_id,
		department
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-3xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: department ? "Edit Department" : "Add Department" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					onSubmit();
				},
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.university_id,
								onValueChange: (value) => {
									onFormChange("university_id", value);
									onFormChange("college_id", "");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select University" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: university.id,
									children: university.name
								}, university.id)) })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.college_id,
								onValueChange: (value) => onFormChange("college_id", value),
								disabled: !form.university_id,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select College" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: college.id,
									children: college.name
								}, college.id)) })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "department-name",
								children: "Department Name *"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "department-name",
								value: form.name,
								onChange: (event) => onFormChange("name", event.target.value),
								placeholder: "Computer Science",
								required: true
							}),
							form.name.trim().length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm mt-2",
								children: checkingName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-amber-600",
									children: "⏳ Checking..."
								}) : validationScope === "university" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: validationMessage.includes("already") ? "text-orange-600 font-medium" : "text-green-600 font-medium",
									children: validationMessage
								}) : validationScope === "college" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: nameExists ? "text-red-600 font-medium" : "text-green-600 font-medium",
									children: [nameExists ? "❌ " : "✅ ", validationMessage]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: "ℹ️ Select a university first."
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Short Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: form.short_name,
							onChange: (e) => onFormChange("short_name", e.target.value),
							placeholder: "CSE"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "department-code",
							children: "Code"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "department-code",
							value: form.code,
							onChange: (event) => onFormChange("code", event.target.value),
							placeholder: "CSE"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !form.name || !form.university_id || !form.college_id || checkingName || nameExists || isEditing && !hasChanges,
						children: isEditing ? "Update Department" : "Save Department"
					})] })
				]
			})]
		})
	});
}
var DepartmentReport = (0, import_react.forwardRef)(({ title, university, college, generatedAt, departments }, ref) => {
	const showUniversityColumn = university === "All Universities";
	const showCollegeColumn = university === "All Universities" || college === "All Colleges";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "bg-white text-black p-10 min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b-2 border-black pb-6 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-4xl font-bold tracking-wide",
					children: "CAMPONE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xl mt-2",
					children: title
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-8 mt-8 mb-8 border p-5 rounded",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "University"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: university })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "College"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: college })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Generated"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: generatedAt })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Total Departments"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: departments.length })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full border-collapse border border-black",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "bg-slate-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "border border-black p-3 w-16",
							children: "Sl"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "border border-black p-3 text-left",
							children: "Department"
						}),
						showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "border border-black p-3 text-left",
							children: "College"
						}),
						showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "border border-black p-3 text-left",
							children: "University"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: departments.map((department, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "border border-black p-3 text-center",
						children: index + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "border border-black p-3",
						children: department.name
					}),
					showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "border border-black p-3",
						children: department.college?.name ?? "-"
					}),
					showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "border border-black p-3",
						children: department.university?.name ?? "-"
					})
				] }, department.id)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t-2 border-black mt-10 pt-5 flex justify-between text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["CampOne © ", (/* @__PURE__ */ new Date()).getFullYear()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Total Departments : ", departments.length] })]
			})
		]
	});
});
DepartmentReport.displayName = "DepartmentReport";
var createEmptyDepartmentForm = () => ({
	university_id: "",
	college_id: "",
	name: "",
	short_name: "",
	code: ""
});
var DEPARTMENTS_QUERY_KEY = ["departments"];
var UNIVERSITIES_QUERY_KEY = ["universities"];
var COLLEGES_QUERY_KEY = ["colleges"];
function Departments() {
	const queryClient = useQueryClient();
	const { universityId, collegeId, clearDepartmentFilters } = useAdminNavigationStore();
	const printRef = (0, import_react.useRef)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedUniversity, setSelectedUniversity] = (0, import_react.useState)(universityId);
	const [selectedCollege, setSelectedCollege] = (0, import_react.useState)(collegeId);
	const handleUniversityChange = (value) => {
		setSelectedUniversity(value);
		setSelectedCollege("all");
	};
	(0, import_react.useEffect)(() => {
		if (universityId !== "all" || collegeId !== "all") {
			setSelectedUniversity(universityId);
			setSelectedCollege(collegeId);
			clearDepartmentFilters();
		}
	}, [
		universityId,
		collegeId,
		clearDepartmentFilters
	]);
	const [drawerOpen, setDrawerOpen] = (0, import_react.useState)(false);
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	const [selectedDepartment, setSelectedDepartment] = (0, import_react.useState)(null);
	const [deletingDepartment, setDeletingDepartment] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(createEmptyDepartmentForm());
	const [initialForm, setInitialForm] = (0, import_react.useState)(createEmptyDepartmentForm());
	const onFormChange = (field, value) => {
		setForm((current) => ({
			...current,
			[field]: value
		}));
	};
	const universities = useQuery({
		queryKey: UNIVERSITIES_QUERY_KEY,
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("id, name").is("deleted_at", null).order("name");
			if (error) throw error;
			return data ?? [];
		}
	});
	const { data: profileData } = useProfile();
	const scopedCollegeId = profileData?.roles.includes("college_admin") ? profileData.profile?.college_id : null;
	const colleges = useQuery({
		queryKey: COLLEGES_QUERY_KEY,
		queryFn: async () => {
			const { data, error } = await supabase.from("colleges").select("id, name, university_id").is("deleted_at", null).order("name");
			if (error) throw error;
			return data ?? [];
		}
	});
	const departments = useQuery({
		queryKey: [...DEPARTMENTS_QUERY_KEY, scopedCollegeId],
		queryFn: async () => {
			let query = supabase.from("departments").select(`
                *,
                university:universities(
                    id,
                    name,
                    short_name
                ),
                college:colleges(
                    id,
                    name,
                    short_name
                )
            `).is("deleted_at", null);
			if (scopedCollegeId) query = query.eq("college_id", scopedCollegeId);
			const { data, error } = await query.order("name");
			if (error) throw error;
			return data ?? [];
		}
	});
	const filteredDepartments = (0, import_react.useMemo)(() => {
		let result = [...departments.data ?? []];
		if (selectedUniversity !== "all") result = result.filter((department) => department.university_id === selectedUniversity);
		if (selectedCollege === "university") result = result.filter((department) => !department.college_id);
		else if (selectedCollege !== "all") result = result.filter((department) => department.college_id === selectedCollege);
		const keyword = search.trim().toLowerCase();
		if (keyword) result = result.filter((department) => {
			return [
				department.name,
				department.short_name,
				department.code,
				department.college?.name,
				department.university?.name
			].filter(Boolean).join(" ").toLowerCase().includes(keyword);
		});
		return result;
	}, [
		departments.data,
		search,
		selectedUniversity,
		selectedCollege
	]);
	const handleView = (department) => {
		console.log("View clicked:", department);
		setSelectedDepartment(department);
		setDrawerOpen(true);
	};
	const handleEdit = (department) => {
		setSelectedDepartment(department);
		const formData = {
			university_id: department.university_id ?? "",
			college_id: department.college_id ?? "",
			name: department.name ?? "",
			short_name: department.short_name ?? "",
			code: department.code ?? ""
		};
		setForm(formData);
		setInitialForm(formData);
		setFormOpen(true);
	};
	const handleAdd = () => {
		setSelectedDepartment(null);
		const empty = createEmptyDepartmentForm();
		setForm(empty);
		setInitialForm(empty);
		setFormOpen(true);
	};
	const handleDelete = (department) => {
		setDrawerOpen(false);
		setDeletingDepartment(department);
		setDeleteOpen(true);
	};
	const handleSaveDepartment = async () => {
		try {
			if (selectedDepartment) {
				const { error } = await supabase.from("departments").update({
					university_id: form.university_id,
					college_id: form.college_id === "university" ? null : form.college_id,
					name: form.name,
					short_name: form.short_name,
					code: form.code
				}).eq("id", selectedDepartment.id);
				if (error) throw error;
				toast.success("Department updated successfully.");
			} else {
				const { error } = await supabase.from("departments").insert({
					university_id: form.university_id,
					college_id: form.college_id === "university" ? null : form.college_id,
					name: form.name,
					short_name: form.short_name,
					code: form.code
				});
				if (error) throw error;
				toast.success("Department created successfully.");
			}
			setFormOpen(false);
			queryClient.invalidateQueries({ queryKey: DEPARTMENTS_QUERY_KEY });
		} catch (error) {
			toast.error(error.message);
		}
	};
	const handlePrint = Z({
		contentRef: printRef,
		documentTitle: "Department Report"
	});
	const deleteDepartment = async (id) => {
		const { error } = await supabase.from("departments").update({
			deleted_at: (/* @__PURE__ */ new Date()).toISOString(),
			status: "inactive"
		}).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Department deleted successfully.");
		await queryClient.invalidateQueries({ queryKey: DEPARTMENTS_QUERY_KEY });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold",
					children: "Departments"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Manage all departments."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: handleAdd,
					children: "Add Department"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentTable, {
				departments: filteredDepartments,
				universities: universities.data ?? [],
				colleges: colleges.data ?? [],
				search,
				selectedUniversity,
				selectedCollege,
				onSearchChange: setSearch,
				onUniversityChange: handleUniversityChange,
				onCollegeChange: setSelectedCollege,
				onAdd: handleAdd,
				onView: handleView,
				onEdit: handleEdit,
				onDelete: handleDelete,
				onPrint: handlePrint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentDrawer, {
				open: drawerOpen,
				onOpenChange: setDrawerOpen,
				department: selectedDepartment,
				onEdit: handleEdit,
				onDelete: handleDelete
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteDialog, {
				open: deleteOpen,
				onOpenChange: setDeleteOpen,
				title: "Delete Department",
				itemName: deletingDepartment?.name ?? "",
				itemType: "Department",
				onConfirm: async () => {
					if (!deletingDepartment) return;
					await deleteDepartment(deletingDepartment.id);
					setDeleteOpen(false);
					setDeletingDepartment(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentForm, {
				open: formOpen,
				department: selectedDepartment,
				form,
				initialForm,
				universities: universities.data ?? [],
				colleges: colleges.data ?? [],
				onOpenChange: setFormOpen,
				onFormChange,
				onSubmit: handleSaveDepartment
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepartmentReport, {
					ref: printRef,
					title: "Department Report",
					university: selectedUniversity === "all" ? "All Universities" : universities.data?.find((u) => u.id === selectedUniversity)?.name ?? "",
					college: selectedCollege === "all" ? "All Colleges" : selectedCollege === "university" ? "University Departments" : colleges.data?.find((c) => c.id === selectedCollege)?.name ?? "",
					generatedAt: (/* @__PURE__ */ new Date()).toLocaleString(),
					departments: filteredDepartments
				})
			})
		]
	});
}
function SemesterTable({ departments, semesters, universities, colleges, search, selectedUniversity, selectedCollege, onSearchChange, onUniversityChange, onCollegeChange, onAdd, onEdit, onDelete, onPrint }) {
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (selectedUniversity === "all") return [];
		return colleges.filter((college) => college.university_id === selectedUniversity);
	}, [colleges, selectedUniversity]);
	const [selectedSemester, setSelectedSemester] = (0, import_react.useState)({});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-6 flex flex-wrap items-center gap-3 justify-between",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					placeholder: "Search Department...",
					value: search,
					onChange: (e) => onSearchChange(e.target.value),
					className: "w-72"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: selectedUniversity,
					onValueChange: onUniversityChange,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Universities" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "all",
						children: "All Universities"
					}), universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: university.id,
						children: university.name
					}, university.id))] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: selectedCollege,
					onValueChange: onCollegeChange,
					disabled: selectedUniversity === "all",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Colleges" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Colleges"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "university",
							children: "🏛 University Departments"
						}),
						filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: college.id,
							children: college.name
						}, college.id))
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "semester-no-print",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: onPrint,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-2 h-4 w-4" }), "Print"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: onAdd,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), "Add Semester"]
					})]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "border shadow-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "w-[35%]",
					children: "Department"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "w-[45%]",
					children: "Semester"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Actions"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: departments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 3,
				className: "text-center py-10",
				children: "No Department Found"
			}) }) : departments.map((department) => {
				const departmentSemesters = semesters.filter((semester) => semester.department_id === department.id).sort((a, b) => a.number - b.number);
				const selectedId = selectedSemester[department.id] ?? departmentSemesters[0]?.id ?? "";
				const currentSemester = departmentSemesters.find((semester) => semester.id === selectedId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-medium",
						children: department.name
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: selectedId,
						onValueChange: (value) => setSelectedSemester((prev) => ({
							...prev,
							[department.id]: value
						})),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select Semester" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: departmentSemesters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "no-semester",
							disabled: true,
							children: "No Semester Found"
						}) : departmentSemesters.map((semester) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: semester.id,
							children: ["Semester ", semester.number]
						}, semester.id)) })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								disabled: !currentSemester,
								onClick: () => {
									if (currentSemester) onEdit(currentSemester);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								disabled: !currentSemester,
								className: "border-red-200 text-red-600 hover:bg-red-50",
								onClick: () => {
									if (currentSemester) onDelete(currentSemester);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})]
						})
					})
				] }, department.id);
			}) })] })
		})
	})] });
}
function SemesterForm({ open, semester, form, initialForm, universities, colleges, departments, onOpenChange, onFormChange, onSubmit }) {
	const isEditing = semester !== null;
	const hasChanges = hasFormChanged(form, initialForm);
	const [checkingSemester, setCheckingSemester] = (0, import_react.useState)(false);
	const [semesterExists, setSemesterExists] = (0, import_react.useState)(false);
	const [validationMessage, setValidationMessage] = (0, import_react.useState)("");
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (!form.university_id) return [];
		return colleges.filter((college) => college.university_id === form.university_id);
	}, [colleges, form.university_id]);
	const filteredDepartments = (0, import_react.useMemo)(() => {
		if (!form.university_id || !form.college_id) return [];
		if (form.college_id === "university") return departments.filter((department) => department.university_id === form.university_id && department.college_id === null);
		return departments.filter((department) => department.university_id === form.university_id && department.college_id === form.college_id);
	}, [
		departments,
		form.university_id,
		form.college_id
	]);
	(0, import_react.useEffect)(() => {
		if (!form.department_id || !form.number) {
			setCheckingSemester(false);
			setSemesterExists(false);
			setValidationMessage("");
			return;
		}
		const number = Number(form.number);
		if (!Number.isInteger(number) || number < 1 || number > 12) {
			setCheckingSemester(false);
			setSemesterExists(true);
			setValidationMessage("Semester number must be between 1 and 12.");
			return;
		}
		const timer = setTimeout(async () => {
			setCheckingSemester(true);
			setSemesterExists(false);
			setValidationMessage("");
			let query = supabase.from("semesters").select("id").eq("department_id", form.department_id).eq("number", number).is("deleted_at", null);
			if (semester) query = query.neq("id", semester.id);
			const { data, error } = await query;
			setCheckingSemester(false);
			if (error) {
				console.error("Semester validation error:", error);
				setSemesterExists(false);
				setValidationMessage("Unable to check semester availability.");
				return;
			}
			if (data && data.length > 0) {
				setSemesterExists(true);
				setValidationMessage(`Semester ${number} already exists in this department.`);
			} else {
				setSemesterExists(false);
				setValidationMessage(`Semester ${number} is available.`);
			}
		}, 400);
		return () => clearTimeout(timer);
	}, [
		form.department_id,
		form.number,
		semester
	]);
	(0, import_react.useEffect)(() => {
		if (!open) {
			setCheckingSemester(false);
			setSemesterExists(false);
			setValidationMessage("");
		}
	}, [open]);
	const handleUniversityChange = (value) => {
		onFormChange("university_id", value);
		onFormChange("college_id", "");
		onFormChange("department_id", "");
		setSemesterExists(false);
		setValidationMessage("");
	};
	const handleCollegeChange = (value) => {
		onFormChange("college_id", value);
		onFormChange("department_id", "");
		setSemesterExists(false);
		setValidationMessage("");
	};
	const handleDepartmentChange = (value) => {
		onFormChange("department_id", value);
		setSemesterExists(false);
		setValidationMessage("");
	};
	const handleNumberChange = (value) => {
		if (value === "") {
			onFormChange("number", "");
			return;
		}
		const number = Number(value);
		if (!Number.isInteger(number)) return;
		if (number < 1) return;
		if (number > 12) return;
		onFormChange("number", value);
	};
	const handleSubmit = (event) => {
		event.preventDefault();
		if (!form.university_id || !form.college_id || !form.department_id || !form.number) return;
		if (checkingSemester) return;
		if (semesterExists) return;
		if (isEditing && !hasChanges) return;
		onSubmit();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: isEditing ? "Edit Semester" : "Add Semester" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.university_id,
							onValueChange: handleUniversityChange,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select University" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: universities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "no-university",
								disabled: true,
								children: "No universities found"
							}) : universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: university.id,
								children: university.name
							}, university.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.college_id,
							onValueChange: handleCollegeChange,
							disabled: !form.university_id,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: !form.university_id ? "Select University First" : "Select College" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "university",
								children: "🏛 University Departments"
							}), filteredColleges.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "no-college",
								disabled: true,
								children: "No colleges found"
							}) : filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: college.id,
								children: college.name
							}, college.id))] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.department_id,
							onValueChange: handleDepartmentChange,
							disabled: !form.college_id,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: !form.college_id ? "Select College First" : "Select Department" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: filteredDepartments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "no-department",
								disabled: true,
								children: "No departments found"
							}) : filteredDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: department.id,
								children: department.name
							}, department.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Semester Number *" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 1,
								max: 12,
								value: form.number,
								onChange: (event) => handleNumberChange(event.target.value),
								placeholder: "Enter semester number",
								disabled: !form.department_id
							}),
							form.number && form.department_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm",
								children: checkingSemester ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-amber-600",
									children: "⏳ Checking semester..."
								}) : semesterExists ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium text-red-600",
									children: [
										"❌",
										" ",
										validationMessage
									]
								}) : validationMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium text-green-600",
									children: [
										"✓",
										" ",
										validationMessage
									]
								}) : null
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !form.university_id || !form.college_id || !form.department_id || !form.number || checkingSemester || semesterExists || isEditing && !hasChanges,
						children: isEditing ? "Update Semester" : "Save Semester"
					})] })
				]
			})]
		})
	});
}
var SemesterReport = (0, import_react.forwardRef)(({ open, onOpenChange, semesters, departments }, ref) => {
	(0, import_react.useEffect)(() => {
		const style = document.createElement("style");
		style.innerHTML = `
            @media print {

                @page {
                    size: A4 portrait;
                    margin: 12mm;
                }

                html,
                body {
                    width: 210mm;
                    min-height: 297mm;
                    margin: 0;
                    padding: 0;
                    overflow: visible !important;
                }

                body * {
                    visibility: hidden;
                }

                .semester-print-area,
                .semester-print-area * {
                    visibility: visible;
                }

                .semester-print-area {
                    position: absolute !important;
                    left: 0 !important;
                    top: 0 !important;

                    width: 100% !important;
                    max-width: none !important;

                    margin: 0 !important;
                    padding: 0 !important;

                    overflow: visible !important;
                }

                .semester-print-card {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .semester-print-stats {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .semester-print-header {
                    page-break-after: avoid;
                    break-after: avoid;
                }

                /* Hide buttons/dialog controls when printing */
                .semester-no-print {
                    display: none !important;
                }
            }
        `;
		document.head.appendChild(style);
		return () => {
			document.head.removeChild(style);
		};
	}, []);
	const groupedDepartments = departments.map((department) => ({
		...department,
		semesters: semesters.filter((semester) => semester.department_id === department.id).sort((a, b) => a.number - b.number)
	})).filter((department) => department.semesters.length > 0);
	const totalDepartments = groupedDepartments.length;
	const totalSemesters = semesters.length;
	const generatedDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	});
	const handlePrint = () => {
		const printWindow = window.open("", "_blank", "width=1000,height=800");
		if (!printWindow) {
			alert("Please allow pop-ups for this website to print the report.");
			return;
		}
		const report = document.getElementById("semester-print-content");
		if (!report) {
			printWindow.close();
			alert("Semester report content was not found.");
			return;
		}
		printWindow.document.open();
		printWindow.document.write(`
        <!DOCTYPE html>

        <html>

        <head>

            <title>Semester Report</title>

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />

            <style>

                @page {
                    size: A4 portrait;
                    margin: 12mm;
                }

                * {
                    box-sizing: border-box;
                }

                html,
                body {
                    margin: 0;
                    padding: 0;
                    width: 100%;
                    background: white;
                    color: black;
                    font-family:
                        Arial,
                        Helvetica,
                        sans-serif;
                }

                body {
                    padding: 0;
                }

                .print-container {
                    width: 100%;
                    max-width: 186mm;
                    margin: 0 auto;
                }

                .print-header {
                    text-align: center;
                    border-bottom: 1px solid #d1d5db;
                    padding-bottom: 15px;
                    margin-bottom: 24px;
                }

                .print-header h1 {
                    margin: 0;
                    font-size: 28px;
                    font-weight: 700;
                }

                .print-header p {
                    margin-top: 8px;
                    font-size: 13px;
                    color: #555;
                }

                .department-card {
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    padding: 16px;
                    margin-bottom: 16px;

                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .department-name {
                    font-size: 17px;
                    font-weight: 700;
                    margin-bottom: 12px;
                }

                .semester-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .semester-badge {
                    display: inline-block;
                    border: 1px solid #9ca3af;
                    border-radius: 999px;
                    padding: 6px 12px;
                    font-size: 12px;
                }

                .statistics {
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    padding: 20px;
                    margin-top: 20px;

                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .statistics-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 30px;
                    text-align: center;
                }

                .stat-label {
                    font-size: 12px;
                    color: #666;
                    margin-bottom: 6px;
                }

                .stat-value {
                    font-size: 28px;
                    font-weight: 700;
                }

                @media print {

                    body {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }

                }

            </style>

        </head>

        <body>

            <div class="print-container">

                ${report.innerHTML}

            </div>

        </body>

        </html>
    `);
		printWindow.document.close();
		printWindow.focus();
		setTimeout(() => {
			printWindow.print();
			printWindow.close();
		}, 500);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "\n                        max-w-5xl\n                        max-h-[90vh]\n                        overflow-y-auto\n\n                        print:fixed\n                        print:inset-0\n                        print:z-[9999]\n\n                        print:w-full\n                        print:max-w-none\n                        print:h-auto\n                        print:max-h-none\n\n                        print:overflow-visible\n\n                        print:border-none\n                        print:shadow-none\n                        print:rounded-none\n                        print:p-0\n                    ",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Semester Report" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "semester-no-print",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: handlePrint,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-2 h-4 w-4" }), "Print"]
					})
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref,
				id: "semester-print-content",
				className: "semester-print-area w-full max-w-none space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "\n                                    semester-print-header\n                                    text-center\n                                    border-b\n                                    pb-5\n                                ",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-bold",
							children: "Semester Report"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground mt-2",
							children: ["Generated on ", generatedDate]
						})]
					}),
					groupedDepartments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "py-20 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold",
							children: "No Semester Found"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-2",
							children: "No semesters are available for the selected filters."
						})]
					}) }),
					groupedDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "semester-print-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "pt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-semibold",
								children: department.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2 mt-4",
								children: department.semesters.map((semester) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "\n                                                rounded-full\n                                                px-5\n                                                py-2\n                                                text-sm\n                                                font-medium\n                                            ",
									children: ["Semester ", semester.number]
								}, `semester-${department.id}-${semester.id}`))
							})]
						})
					}, `department-${department.id}`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "py-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Total Departments"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-4xl font-bold",
									children: totalDepartments
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Total Semesters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-4xl font-bold",
									children: totalSemesters
								})]
							})]
						})
					}) })
				]
			})]
		})
	});
});
SemesterReport.displayName = "SemesterReport";
var createEmptySemesterForm = () => ({
	university_id: "",
	college_id: "",
	department_id: "",
	number: ""
});
function Semesters() {
	const { data: profileData } = useProfile();
	const assignedCollegeId = profileData?.roles.includes("college_admin") ?? false ? profileData?.profile?.college_id ?? null : null;
	const queryClient = useQueryClient();
	const [deleteDialogOpen, setDeleteDialogOpen] = (0, import_react.useState)(false);
	const [semesterToDelete, setSemesterToDelete] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedUniversity, setSelectedUniversity] = (0, import_react.useState)("all");
	const [selectedCollege, setSelectedCollege] = (0, import_react.useState)("all");
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [editingSemester, setEditingSemester] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(createEmptySemesterForm());
	const [initialForm, setInitialForm] = (0, import_react.useState)(createEmptySemesterForm());
	const [printOpen, setPrintOpen] = (0, import_react.useState)(false);
	const { data: universities = [] } = useQuery({
		queryKey: ["universities"],
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("id,name").is("deleted_at", null).order("name");
			if (error) throw error;
			return (data ?? []).filter((university) => assignedCollegeId ? university.id === profileData?.profile?.university_id : true);
		}
	});
	const { data: colleges = [] } = useQuery({
		queryKey: ["colleges"],
		queryFn: async () => {
			const { data, error } = await supabase.from("colleges").select("id,name,university_id").is("deleted_at", null).order("name");
			if (error) throw error;
			return (data ?? []).filter((college) => assignedCollegeId ? college.id === assignedCollegeId : true);
		}
	});
	const { data: departments = [] } = useQuery({
		queryKey: [
			"departments",
			selectedUniversity,
			selectedCollege
		],
		queryFn: async () => {
			let query = supabase.from("departments").select(`
                id,
                name,
                university_id,
                college_id
            `).is("deleted_at", null);
			if (selectedUniversity !== "all") query = query.eq("university_id", selectedUniversity);
			if (selectedCollege === "university") query = query.is("college_id", null);
			else if (selectedCollege !== "all") query = query.eq("college_id", selectedCollege);
			const { data, error } = await query.order("name");
			if (error) throw error;
			return (data ?? []).filter((department) => assignedCollegeId ? department.college_id === assignedCollegeId : true);
		}
	});
	const { data: semesters = [] } = useQuery({
		queryKey: ["semesters"],
		queryFn: async () => {
			const { data, error } = await supabase.from("semesters").select("*").is("deleted_at", null).order("number");
			if (error) throw error;
			return data;
		}
	});
	const handleAdd = () => {
		setEditingSemester(null);
		const emptyForm = createEmptySemesterForm();
		setForm(emptyForm);
		setInitialForm(emptyForm);
		setFormOpen(true);
	};
	const handleEdit = (semester) => {
		const department = departments.find((item) => item.id === semester.department_id);
		if (!department) {
			console.error("Department not found for semester:", semester);
			return;
		}
		const formData = {
			university_id: department.university_id,
			college_id: department.college_id ?? "university",
			department_id: semester.department_id,
			number: semester.number.toString()
		};
		setEditingSemester(semester);
		setForm(formData);
		setInitialForm(formData);
		setFormOpen(true);
	};
	const handleDeleteClick = (semester) => {
		setSemesterToDelete(semester);
		setDeleteDialogOpen(true);
	};
	const handleConfirmDelete = async () => {
		if (!semesterToDelete) return;
		try {
			const { error } = await supabase.from("semesters").update({ deleted_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", semesterToDelete.id);
			if (error) throw error;
			toast.success("Semester deleted successfully", { description: `Semester ${semesterToDelete.number} has been deleted.` });
			await queryClient.invalidateQueries({ queryKey: ["semesters"] });
			setDeleteDialogOpen(false);
			setSemesterToDelete(null);
		} catch (error) {
			console.error("Delete semester error:", error);
			toast.error("Failed to delete semester", { description: error instanceof Error ? error.message : "Something went wrong." });
		}
	};
	const handlePrint = () => {
		setPrintOpen(true);
	};
	const handleSubmit = async () => {
		try {
			const payload = {
				department_id: form.department_id,
				number: Number(form.number)
			};
			if (editingSemester) {
				const { error } = await supabase.from("semesters").update(payload).eq("id", editingSemester.id);
				if (error) throw error;
				toast.success("Semester updated successfully", { description: `Semester ${form.number} has been updated.` });
			} else {
				const { error } = await supabase.from("semesters").insert(payload);
				if (error) throw error;
				toast.success("Semester saved successfully", { description: `Semester ${form.number} has been added.` });
			}
			await queryClient.invalidateQueries({ queryKey: ["semesters"] });
			setFormOpen(false);
			setEditingSemester(null);
			const empty = createEmptySemesterForm();
			setForm(empty);
			setInitialForm(empty);
		} catch (error) {
			console.error("Semester save error:", error);
			toast.error(editingSemester ? "Failed to update semester" : "Failed to save semester", { description: error instanceof Error ? error.message : "Something went wrong." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SemesterTable, {
			departments,
			semesters,
			universities,
			colleges,
			search,
			selectedUniversity,
			selectedCollege,
			onSearchChange: setSearch,
			onUniversityChange: setSelectedUniversity,
			onCollegeChange: setSelectedCollege,
			onAdd: handleAdd,
			onEdit: handleEdit,
			onDelete: handleDeleteClick,
			onPrint: handlePrint
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SemesterForm, {
			open: formOpen,
			semester: editingSemester,
			form,
			initialForm,
			universities,
			colleges,
			departments,
			onOpenChange: setFormOpen,
			onFormChange: (field, value) => setForm((prev) => ({
				...prev,
				[field]: value
			})),
			onSubmit: handleSubmit
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SemesterReport, {
			open: printOpen,
			onOpenChange: setPrintOpen,
			semesters,
			departments,
			universities,
			colleges
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: deleteDialogOpen,
			onOpenChange: setDeleteDialogOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Delete Semester" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Are you sure you want to delete",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-foreground",
									children: [
										"Semester",
										" ",
										semesterToDelete?.number
									]
								}),
								"?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"This will perform a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "soft delete"
								}),
								" ",
								"for this semester and it can be restored later."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => {
							setDeleteDialogOpen(false);
							setSemesterToDelete(null);
						},
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "destructive",
						onClick: handleConfirmDelete,
						children: "Delete"
					})] })
				]
			})
		})
	] });
}
function SubjectManageDialog({ open, onOpenChange, departmentName, subjects, onEdit, onDelete }) {
	const [search, setSearch] = (0, import_react.useState)("");
	const filteredSubjects = (0, import_react.useMemo)(() => {
		const query = search.trim().toLowerCase();
		if (!query) return subjects;
		return subjects.filter((subject) => subject.name.toLowerCase().includes(query));
	}, [subjects, search]);
	const handleEdit = (subject) => {
		onOpenChange(false);
		onEdit(subject);
	};
	const handleDelete = (subject) => {
		onOpenChange(false);
		onDelete(subject);
	};
	const handleOpenChange = (value) => {
		onOpenChange(value);
		if (!value) setSearch("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: handleOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "\n          w-[95vw]\n          max-w-3xl\n          max-h-[85vh]\n          overflow-hidden\n          p-0\n        ",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "\n            border-b\n            px-6\n            py-5\n          ",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "\n              text-lg\n              font-semibold\n            ",
					children: "Manage Subjects"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: departmentName })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "\n            flex\n            min-h-0\n            flex-col\n            gap-4\n            px-6\n            pb-6\n            pt-4\n          ",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: search,
					onChange: (event) => setSearch(event.target.value),
					placeholder: "Search subject...",
					className: "h-11",
					autoFocus: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "\n              min-h-0\n              max-h-[55vh]\n              overflow-y-auto\n              rounded-lg\n              border\n            ",
					children: filteredSubjects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "\n                  px-6\n                  py-12\n                  text-center\n                ",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "\n                    text-sm\n                    text-muted-foreground\n                  ",
							children: search.trim() ? "No matching subject found." : "No subjects found."
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: filteredSubjects.map((subject, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "\n                        flex\n                        items-center\n                        justify-between\n                        gap-5\n                        border-b\n                        px-5\n                        py-4\n                        last:border-b-0\n                        hover:bg-muted/30\n                      ",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "\n                          flex\n                          min-w-0\n                          flex-1\n                          items-start\n                          gap-3\n                        ",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "\n                            w-7\n                            shrink-0\n                            pt-0.5\n                            text-sm\n                            font-medium\n                            text-muted-foreground\n                          ",
								children: [index + 1, "."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "\n                            break-words\n                            text-sm\n                            font-medium\n                            leading-6\n                          ",
								children: subject.name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "\n                          flex\n                          shrink-0\n                          items-center\n                          gap-2\n                        ",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								size: "icon",
								title: "Edit subject",
								onClick: () => handleEdit(subject),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "\n                              h-4\n                              w-4\n                            " })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								size: "icon",
								title: "Delete subject",
								className: "\n                            text-destructive\n                            hover:bg-destructive/10\n                            hover:text-destructive\n                          ",
								onClick: () => handleDelete(subject),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "\n                              h-4\n                              w-4\n                            " })
							})]
						})]
					}, subject.id)) })
				})]
			})]
		})
	});
}
function SubjectTable({ subjects, universities, colleges, departments, searchTerm, universityFilter, collegeFilter, departmentFilter, onSearchChange, onUniversityFilterChange, onCollegeFilterChange, onDepartmentFilterChange, onEdit, onDelete }) {
	const [manageOpen, setManageOpen] = (0, import_react.useState)(false);
	const [selectedDepartment, setSelectedDepartment] = (0, import_react.useState)(null);
	const [selectedDepartmentSubjects, setSelectedDepartmentSubjects] = (0, import_react.useState)([]);
	const filteredColleges = universityFilter === "all" ? colleges : colleges.filter((college) => college.university_id === universityFilter);
	const filteredDepartments = departments.filter((department) => {
		if (universityFilter === "all") return department.college_id === null;
		if (department.university_id !== universityFilter) return false;
		if (collegeFilter !== "all") return department.college_id === collegeFilter;
		return department.college_id === null;
	});
	const visibleDepartments = departmentFilter === "all" ? filteredDepartments : filteredDepartments.filter((department) => department.id === departmentFilter);
	const filteredSubjects = subjects.filter((subject) => {
		if (searchTerm.trim() === "") return true;
		return subject.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
	});
	const groupedDepartments = visibleDepartments.map((department) => {
		return {
			department,
			subjects: filteredSubjects.filter((subject) => subject.department_id === department.id)
		};
	}).filter((group) => group.subjects.length > 0);
	const showUniversityColumn = collegeFilter === "all";
	const showCollegeColumn = collegeFilter !== "all";
	const handleUniversityChange = (value) => {
		onUniversityFilterChange(value);
		onCollegeFilterChange("all");
		onDepartmentFilterChange("all");
	};
	const handleCollegeChange = (value) => {
		onCollegeFilterChange(value);
		onDepartmentFilterChange("all");
	};
	const handleDepartmentAction = (department, departmentSubjects) => {
		setSelectedDepartment(department);
		setSelectedDepartmentSubjects(departmentSubjects);
		setManageOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "\r\n          grid\r\n          grid-cols-1\r\n          gap-3\r\n          md:grid-cols-4\r\n        ",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: searchTerm,
						onChange: (event) => onSearchChange(event.target.value),
						placeholder: "Search Subject...",
						className: "\r\n            h-11\r\n            w-full\r\n            rounded-lg\r\n            border\r\n            bg-background\r\n            px-4\r\n            text-sm\r\n            outline-none\r\n            transition\r\n            focus:ring-2\r\n            focus:ring-primary/20\r\n          "
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: universityFilter,
						onValueChange: handleUniversityChange,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-11",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Universities" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Universities"
						}), universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: university.id,
							children: university.name
						}, university.id))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: collegeFilter,
						onValueChange: handleCollegeChange,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-11",
							disabled: universityFilter === "all",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Colleges" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Colleges"
						}), filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: college.id,
							children: college.name
						}, college.id))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: departmentFilter,
						onValueChange: onDepartmentFilterChange,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-11",
							disabled: universityFilter === "all",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Departments" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Departments"
						}), filteredDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: department.id,
							children: department.name
						}, department.id))] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "\r\n          overflow-hidden\r\n          rounded-xl\r\n          border\r\n          bg-background\r\n        ",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "\r\n                  border-b\r\n                  bg-muted/30\r\n                ",
							children: [
								showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "\r\n                      px-4\r\n                      py-4\r\n                      text-left\r\n                      text-sm\r\n                      font-medium\r\n                    ",
									children: "University"
								}),
								showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "\r\n                      px-4\r\n                      py-4\r\n                      text-left\r\n                      text-sm\r\n                      font-medium\r\n                    ",
									children: "College"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "\r\n                    px-4\r\n                    py-4\r\n                    text-left\r\n                    text-sm\r\n                    font-medium\r\n                  ",
									children: "Department"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "\r\n                    px-4\r\n                    py-4\r\n                    text-left\r\n                    text-sm\r\n                    font-medium\r\n                  ",
									children: "Subjects"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "\r\n                    px-4\r\n                    py-4\r\n                    text-right\r\n                    text-sm\r\n                    font-medium\r\n                  ",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: groupedDepartments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: showUniversityColumn ? 4 : 4,
							className: "\r\n                      px-4\r\n                      py-12\r\n                      text-center\r\n                      text-sm\r\n                      text-muted-foreground\r\n                    ",
							children: "No subjects found."
						}) }) : groupedDepartments.map(({ department, subjects: departmentSubjects }) => {
							const university = universities.find((item) => item.id === department.university_id);
							const college = colleges.find((item) => item.id === department.college_id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "\r\n                          border-b\r\n                          align-top\r\n                          last:border-0\r\n                        ",
								children: [
									showUniversityColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\r\n                              px-4\r\n                              py-4\r\n                              text-sm\r\n                              font-medium\r\n                            ",
										children: university?.name ?? "—"
									}),
									showCollegeColumn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\r\n                              px-4\r\n                              py-4\r\n                              text-sm\r\n                              font-medium\r\n                            ",
										children: college?.name ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\r\n                            px-4\r\n                            py-4\r\n                            text-sm\r\n                            font-medium\r\n                          ",
										children: department.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\r\n                            px-4\r\n                            py-4\r\n                            text-sm\r\n                          ",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "\r\n                              space-y-2\r\n                            ",
											children: departmentSubjects.map((subject, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "\r\n                                    flex\r\n                                    items-start\r\n                                    gap-2\r\n                                  ",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "\r\n                                      min-w-[30px]\r\n                                      font-medium\r\n                                    ",
													children: [index + 1, ")"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subject.name })]
											}, subject.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\r\n                            px-4\r\n                            py-4\r\n                            text-right\r\n                          ",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											size: "icon",
											title: "Manage Subjects",
											onClick: () => handleDepartmentAction(department, departmentSubjects),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "\r\n                                h-4\r\n                                w-4\r\n                              " })
										})
									})
								]
							}, department.id);
						}) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectManageDialog, {
				open: manageOpen,
				onOpenChange: setManageOpen,
				departmentName: selectedDepartment?.name ?? "",
				subjects: selectedDepartmentSubjects,
				onEdit,
				onDelete
			})
		]
	});
}
var createEmptyForm = () => ({
	university_id: "",
	college_id: "",
	department_id: "",
	semester_id: "",
	name: ""
});
function SubjectForm({ open, onOpenChange, subject, universities, colleges, departments, semesters, subjects, onSubmit }) {
	const [form, setForm] = (0, import_react.useState)(createEmptyForm());
	const [subjectInput, setSubjectInput] = (0, import_react.useState)("");
	const [subjectNames, setSubjectNames] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (subject) {
			const department = departments.find((item) => item.id === subject.department_id);
			setForm({
				university_id: department?.university_id ?? "",
				college_id: department?.college_id ?? "",
				department_id: subject.department_id,
				semester_id: subject.semester_id,
				name: subject.name
			});
			setSubjectInput(subject.name);
			setSubjectNames([subject.name]);
			return;
		}
		setForm(createEmptyForm());
		setSubjectInput("");
		setSubjectNames([]);
	}, [
		open,
		subject,
		departments
	]);
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (!form.university_id) return [];
		return colleges.filter((college) => college.university_id === form.university_id);
	}, [colleges, form.university_id]);
	const filteredDepartments = (0, import_react.useMemo)(() => {
		if (!form.university_id) return [];
		return departments.filter((department) => {
			if (department.university_id !== form.university_id) return false;
			if (form.college_id === "university") return department.college_id === null;
			if (form.college_id) return department.college_id === form.college_id;
			return true;
		});
	}, [
		departments,
		form.university_id,
		form.college_id
	]);
	const filteredSemesters = (0, import_react.useMemo)(() => {
		if (!form.department_id) return [];
		return semesters.filter((semester) => semester.department_id === form.department_id).sort((a, b) => a.number - b.number);
	}, [semesters, form.department_id]);
	const subjectAlreadyExists = (0, import_react.useMemo)(() => {
		const name = subjectInput.trim().toLowerCase();
		if (!name || !form.department_id || !form.semester_id) return false;
		if (subjects.some((item) => item.id !== subject?.id && item.department_id === form.department_id && item.semester_id === form.semester_id && item.name.trim().toLowerCase() === name)) return true;
		return subjectNames.some((item) => item.trim().toLowerCase() === name);
	}, [
		subjectInput,
		form.department_id,
		form.semester_id,
		subjects,
		subject,
		subjectNames
	]);
	const handleUniversityChange = (value) => {
		setForm((previous) => ({
			...previous,
			university_id: value,
			college_id: "",
			department_id: "",
			semester_id: ""
		}));
		setSubjectNames([]);
		setSubjectInput("");
	};
	const handleCollegeChange = (value) => {
		setForm((previous) => ({
			...previous,
			college_id: value,
			department_id: "",
			semester_id: ""
		}));
		setSubjectNames([]);
		setSubjectInput("");
	};
	const handleDepartmentChange = (value) => {
		setForm((previous) => ({
			...previous,
			department_id: value,
			semester_id: ""
		}));
		setSubjectNames([]);
		setSubjectInput("");
	};
	const handleSemesterChange = (value) => {
		setForm((previous) => ({
			...previous,
			semester_id: value
		}));
		setSubjectNames([]);
		setSubjectInput("");
	};
	const handleAddSubject = () => {
		const name = subjectInput.trim();
		if (!name) return;
		if (subjectNames.some((item) => item.toLowerCase() === name.toLowerCase()) || subjectAlreadyExists) return;
		setSubjectNames((previous) => [...previous, name]);
		setSubjectInput("");
	};
	const handleSubjectKeyDown = (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			handleAddSubject();
		}
	};
	const handleRemoveSubject = (index) => {
		setSubjectNames((previous) => previous.filter((_, itemIndex) => itemIndex !== index));
	};
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (!form.department_id || !form.semester_id) return;
		if (subject) {
			const name = subjectInput.trim();
			if (!name) return;
			await onSubmit({
				...form,
				name
			});
			onOpenChange(false);
			return;
		}
		if (subjectNames.length === 0) {
			if (subjectInput.trim()) {
				const name = subjectInput.trim();
				if (subjectAlreadyExists) return;
				await onSubmit({
					...form,
					name
				});
				onOpenChange(false);
			}
			return;
		}
		for (const name of subjectNames) await onSubmit({
			...form,
			name: name.trim()
		});
		onOpenChange(false);
	};
	const canSave = Boolean(form.department_id && form.semester_id && (subject ? subjectInput.trim() : subjectNames.length > 0 || subjectInput.trim()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "\r\n                    max-h-[90vh]\r\n                    overflow-y-auto\r\n                    sm:max-w-lg\r\n                ",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: subject ? "Edit Subject" : "Add Subject" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5 py-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "University" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.university_id,
									onValueChange: handleUniversityChange,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select University" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: university.id,
										children: university.name
									}, university.id)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "College" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.college_id,
									onValueChange: handleCollegeChange,
									disabled: !form.university_id,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: form.university_id ? "Select College" : "Select University first" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "university",
										children: "University / Main Campus"
									}), filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: college.id,
										children: college.name
									}, college.id))] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.department_id,
									onValueChange: handleDepartmentChange,
									disabled: !form.university_id,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: form.university_id ? "Select Department" : "Select University first" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: filteredDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: department.id,
										children: department.name
									}, department.id)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Semester" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.semester_id,
									onValueChange: handleSemesterChange,
									disabled: !form.department_id,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: form.department_id ? "Select Semester" : "Select Department first" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: filteredSemesters.map((semester) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: semester.id,
										children: [
											"Semester",
											" ",
											semester.number
										]
									}, semester.id)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Subject" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "\r\n                                    flex\r\n                                    gap-2\r\n                                ",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: subjectInput,
											onChange: (event) => setSubjectInput(event.target.value),
											onKeyDown: handleSubjectKeyDown,
											placeholder: "Enter subject name",
											disabled: !form.semester_id
										}), !subject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											onClick: handleAddSubject,
											disabled: !form.semester_id || !subjectInput.trim() || subjectAlreadyExists,
											className: "\r\n                                            shrink-0\r\n                                        ",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "\r\n                                                mr-1\r\n                                                h-4\r\n                                                w-4\r\n                                            " }), "Add"]
										})]
									}),
									subjectAlreadyExists && !subject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "\r\n                                            text-sm\r\n                                            font-medium\r\n                                            text-destructive\r\n                                        ",
										children: "⚠ Subject already exists"
									}),
									!subject && subjectNames.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "\r\n                                            rounded-lg\r\n                                            border\r\n                                            bg-muted/20\r\n                                        ",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "\r\n                                                border-b\r\n                                                px-4\r\n                                                py-3\r\n                                                text-sm\r\n                                                font-medium\r\n                                            ",
											children: "Added Subjects"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: subjectNames.map((name, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "\r\n                                                            flex\r\n                                                            items-center\r\n                                                            justify-between\r\n                                                            gap-3\r\n                                                            border-b\r\n                                                            px-4\r\n                                                            py-3\r\n                                                            last:border-b-0\r\n                                                        ",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "\r\n                                                                flex\r\n                                                                min-w-0\r\n                                                                items-start\r\n                                                                gap-2\r\n                                                            ",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "\r\n                                                                    shrink-0\r\n                                                                    text-sm\r\n                                                                    font-medium\r\n                                                                    text-muted-foreground\r\n                                                                ",
													children: [index + 1, "."]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "\r\n                                                                    break-words\r\n                                                                    text-sm\r\n                                                                ",
													children: name
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												className: "\r\n                                                                shrink-0\r\n                                                                text-destructive\r\n                                                                hover:bg-destructive/10\r\n                                                                hover:text-destructive\r\n                                                            ",
												title: "Remove subject",
												onClick: () => handleRemoveSubject(index),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "\r\n                                                                    h-4\r\n                                                                    w-4\r\n                                                                " })
											})]
										}, `${name}-${index}`)) })]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !canSave,
						children: subject ? "Update Subject" : "Save Subjects"
					})] })
				]
			})
		})
	});
}
function Subjects() {
	const queryClient = useQueryClient();
	const { data: profileData } = useProfile();
	const assignedCollegeId = profileData?.roles.includes("college_admin") ?? false ? profileData?.profile?.college_id ?? null : null;
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [editingSubject, setEditingSubject] = (0, import_react.useState)(null);
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [universityFilter, setUniversityFilter] = (0, import_react.useState)("all");
	const [collegeFilter, setCollegeFilter] = (0, import_react.useState)("all");
	const [departmentFilter, setDepartmentFilter] = (0, import_react.useState)("all");
	const { data: universities = [] } = useQuery({
		queryKey: ["subject-universities"],
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("id, name").is("deleted_at", null).order("name");
			if (error) throw error;
			return (data ?? []).filter((university) => assignedCollegeId ? university.id === profileData?.profile?.university_id : true);
		}
	});
	const { data: colleges = [] } = useQuery({
		queryKey: ["subject-colleges"],
		queryFn: async () => {
			const { data, error } = await supabase.from("colleges").select("id, name, university_id").is("deleted_at", null).order("name");
			if (error) throw error;
			return (data ?? []).filter((college) => assignedCollegeId ? college.id === assignedCollegeId : true);
		}
	});
	const { data: departments = [] } = useQuery({
		queryKey: ["subject-departments"],
		queryFn: async () => {
			const { data, error } = await supabase.from("departments").select("id, name, university_id, college_id").is("deleted_at", null).order("name");
			if (error) throw error;
			return (data ?? []).filter((department) => assignedCollegeId ? department.college_id === assignedCollegeId : true);
		}
	});
	const { data: semesters = [] } = useQuery({
		queryKey: ["subject-semesters"],
		queryFn: async () => {
			const { data, error } = await supabase.from("semesters").select("id, number, department_id").is("deleted_at", null).order("number");
			if (error) throw error;
			return data;
		}
	});
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (universityFilter === "all") return [];
		return colleges.filter((college) => college.university_id === universityFilter);
	}, [colleges, universityFilter]);
	const filteredDepartments = (0, import_react.useMemo)(() => {
		return departments.filter((department) => {
			if (universityFilter !== "all" && department.university_id !== universityFilter) return false;
			if (collegeFilter !== "all" && department.college_id !== collegeFilter) return false;
			return true;
		});
	}, [
		departments,
		universityFilter,
		collegeFilter
	]);
	const { data: subjects = [], isLoading } = useQuery({
		queryKey: ["subjects"],
		queryFn: async () => {
			const { data, error } = await supabase.from("subjects").select("*").is("deleted_at", null).order("name");
			if (error) throw error;
			return data;
		}
	});
	const handleAdd = () => {
		setEditingSubject(null);
		setFormOpen(true);
	};
	const handleEdit = (subject) => {
		setEditingSubject(subject);
		setFormOpen(true);
	};
	const handleSubmit = async (form) => {
		try {
			const payload = {
				college_id: form.college_id === "university" ? null : form.college_id,
				department_id: form.department_id,
				semester_id: form.semester_id,
				name: form.name.trim()
			};
			if (editingSubject) {
				const { error } = await supabase.from("subjects").update(payload).eq("id", editingSubject.id);
				if (error) throw error;
				await queryClient.invalidateQueries({ queryKey: ["subjects"] });
				toast.success("Subject updated successfully", { description: `"${form.name}" has been updated.` });
				return;
			}
			const { data: existingSubject, error: checkError } = await supabase.from("subjects").select("id, name").eq("department_id", form.department_id).eq("semester_id", form.semester_id).is("deleted_at", null).ilike("name", form.name.trim()).maybeSingle();
			if (checkError) throw checkError;
			if (existingSubject) {
				toast.error("Subject already exists", { description: `"${form.name}" already exists for this department and semester.` });
				return;
			}
			const { error: insertError } = await supabase.from("subjects").insert({
				department_id: payload.department_id,
				semester_id: payload.semester_id,
				name: payload.name
			});
			if (insertError) throw insertError;
			await queryClient.invalidateQueries({ queryKey: ["subjects"] });
			toast.success("Subject saved successfully", { description: `"${form.name}" has been added.` });
		} catch (error) {
			console.error("Subject save error:", error);
			if (error?.code === "23505" || error?.message?.includes("subjects_unique_name_per_department_semester")) {
				toast.error("Subject already exists", { description: `"${form.name}" already exists for this department and semester.` });
				return;
			}
			toast.error(editingSubject ? "Failed to update subject" : "Failed to save subject", { description: error?.message ?? "Something went wrong while saving the subject." });
			throw error;
		}
	};
	const handleDelete = async (subject) => {
		if (!window.confirm(`Are you sure you want to delete "${subject.name}"?`)) return;
		try {
			const { error } = await supabase.from("subjects").update({ deleted_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", subject.id);
			if (error) throw error;
			toast.success("Subject deleted successfully", { description: `${subject.name} has been removed.` });
			await queryClient.invalidateQueries({ queryKey: ["subjects"] });
		} catch (error) {
			console.error("Subject delete error:", error);
			toast.error("Failed to delete subject", { description: error instanceof Error ? error.message : "Something went wrong." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Subjects"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Manage subjects by department."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleAdd,
					className: "\n            rounded-lg\n            bg-primary\n            px-4\n            py-2\n            text-sm\n            font-medium\n            text-primary-foreground\n            hover:bg-primary/90\n          ",
					children: "+ Add Subject"
				})]
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "\n            rounded-xl\n            border\n            p-10\n            text-center\n            text-sm\n            text-muted-foreground\n          ",
				children: "Loading subjects..."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectTable, {
				subjects,
				universities,
				colleges: filteredColleges,
				departments: filteredDepartments,
				searchTerm,
				universityFilter,
				collegeFilter,
				departmentFilter,
				onSearchChange: setSearchTerm,
				onUniversityFilterChange: (value) => {
					setUniversityFilter(value);
					setCollegeFilter("all");
					setDepartmentFilter("all");
				},
				onCollegeFilterChange: (value) => {
					setCollegeFilter(value);
					setDepartmentFilter("all");
				},
				onDepartmentFilterChange: setDepartmentFilter,
				onEdit: handleEdit,
				onDelete: handleDelete
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectForm, {
				open: formOpen,
				onOpenChange: (open) => {
					setFormOpen(open);
					if (!open) setEditingSubject(null);
				},
				subject: editingSubject,
				universities,
				colleges,
				departments,
				semesters,
				subjects,
				onSubmit: handleSubmit
			})
		]
	});
}
function Students() {
	const { data: profileData } = useProfile();
	const assignedCollegeId = profileData?.roles.includes("college_admin") ?? false ? profileData?.profile?.college_id ?? null : null;
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [universityFilter, setUniversityFilter] = (0, import_react.useState)("all");
	const [collegeFilter, setCollegeFilter] = (0, import_react.useState)("all");
	const [departmentFilter, setDepartmentFilter] = (0, import_react.useState)("all");
	const [semesterFilter, setSemesterFilter] = (0, import_react.useState)("all");
	const [selectedStudent, setSelectedStudent] = (0, import_react.useState)(null);
	const [profileOpen, setProfileOpen] = (0, import_react.useState)(false);
	const [editMode, setEditMode] = (0, import_react.useState)(false);
	const [editName, setEditName] = (0, import_react.useState)("");
	const [editEmail, setEditEmail] = (0, import_react.useState)("");
	const [editUniversity, setEditUniversity] = (0, import_react.useState)("all");
	const [editCollege, setEditCollege] = (0, import_react.useState)("all");
	const [editDepartment, setEditDepartment] = (0, import_react.useState)("all");
	const [editSemester, setEditSemester] = (0, import_react.useState)("all");
	const [savingStudent, setSavingStudent] = (0, import_react.useState)(false);
	const studentsQuery = useQuery({
		queryKey: ["admin-students", assignedCollegeId],
		queryFn: async () => {
			const { data: roleRows, error: roleError } = await supabase.from("user_roles").select("user_id, role").eq("role", "student");
			if (roleError) throw roleError;
			if (!roleRows || roleRows.length === 0) return [];
			const userIds = roleRows.map((row) => row.user_id);
			const { data: profiles, error: profileError } = await supabase.from("profiles").select(`
                        user_id,
                        full_name,
                        email,
                        university_id,
                        college_id,
                        department_id,
                        semester_id
                        `).in("user_id", userIds);
			if (profileError) throw profileError;
			const roleMap = new Map(roleRows.map((row) => [row.user_id, row.role]));
			return (profiles ?? []).filter((profile) => assignedCollegeId ? profile.college_id === assignedCollegeId : true).map((profile) => ({
				...profile,
				role: roleMap.get(profile.user_id) ?? "student"
			}));
		},
		staleTime: 3e4
	});
	const universitiesQuery = useQuery({
		queryKey: ["admin-student-universities", assignedCollegeId],
		queryFn: async () => {
			const { data, error } = await supabase.from("universities").select("id, name").order("name");
			if (error) throw error;
			return (data ?? []).filter((university) => assignedCollegeId ? university.id === profileData?.profile?.university_id : true);
		},
		staleTime: 6e4
	});
	const collegesQuery = useQuery({
		queryKey: ["admin-student-colleges", assignedCollegeId],
		queryFn: async () => {
			const { data, error } = await supabase.from("colleges").select(`
                        id,
                        name,
                        university_id
                        `).order("name");
			if (error) throw error;
			return (data ?? []).filter((college) => assignedCollegeId ? college.id === assignedCollegeId : true);
		},
		staleTime: 6e4
	});
	const departmentsQuery = useQuery({
		queryKey: ["admin-student-departments", assignedCollegeId],
		queryFn: async () => {
			const { data, error } = await supabase.from("departments").select(`
                        id,
                        name,
                        university_id,
                        college_id
                        `).order("name");
			if (error) throw error;
			return (data ?? []).filter((department) => assignedCollegeId ? department.college_id === assignedCollegeId : true);
		},
		staleTime: 6e4
	});
	const semestersQuery = useQuery({
		queryKey: ["admin-student-semesters", assignedCollegeId],
		queryFn: async () => {
			const { data, error } = await supabase.from("semesters").select(`
                        id,
                        number,
                        department_id
                        `).order("number", { ascending: true });
			if (error) throw error;
			return data ?? [];
		},
		staleTime: 6e4
	});
	const universityMap = (0, import_react.useMemo)(() => {
		return new Map((universitiesQuery.data ?? []).map((item) => [item.id, item.name]));
	}, [universitiesQuery.data]);
	const collegeMap = (0, import_react.useMemo)(() => {
		return new Map((collegesQuery.data ?? []).map((item) => [item.id, item.name]));
	}, [collegesQuery.data]);
	const departmentMap = (0, import_react.useMemo)(() => {
		return new Map((departmentsQuery.data ?? []).map((item) => [item.id, item.name]));
	}, [departmentsQuery.data]);
	const semesterMap = (0, import_react.useMemo)(() => {
		return new Map((semestersQuery.data ?? []).map((item) => [item.id, `Semester ${item.number}`]));
	}, [semestersQuery.data]);
	const filteredColleges = (0, import_react.useMemo)(() => {
		const colleges = collegesQuery.data ?? [];
		if (universityFilter === "all") return colleges;
		return colleges.filter((college) => college.university_id === universityFilter);
	}, [collegesQuery.data, universityFilter]);
	const filteredDepartments = (0, import_react.useMemo)(() => {
		return (departmentsQuery.data ?? []).filter((department) => {
			if (universityFilter === "all") return false;
			if (department.university_id !== universityFilter) return false;
			if (collegeFilter === "all") return department.college_id === null;
			return department.college_id === collegeFilter;
		});
	}, [
		departmentsQuery.data,
		universityFilter,
		collegeFilter
	]);
	const filteredSemesters = (0, import_react.useMemo)(() => {
		const semesters = semestersQuery.data ?? [];
		if (departmentFilter === "all") {
			const departmentIds = new Set(filteredDepartments.map((department) => department.id));
			return semesters.filter((semester) => semester.department_id && departmentIds.has(semester.department_id));
		}
		return semesters.filter((semester) => semester.department_id === departmentFilter);
	}, [
		semestersQuery.data,
		departmentFilter,
		filteredDepartments
	]);
	const filteredStudents = (0, import_react.useMemo)(() => {
		const students = studentsQuery.data ?? [];
		const search = searchTerm.trim().toLowerCase();
		return students.filter((student) => {
			if (universityFilter !== "all" && student.university_id !== universityFilter) return false;
			if (collegeFilter !== "all" && student.college_id !== collegeFilter) return false;
			if (departmentFilter !== "all" && student.department_id !== departmentFilter) return false;
			if (semesterFilter !== "all" && student.semester_id !== semesterFilter) return false;
			if (!search) return true;
			return `
                        ${student.full_name ?? ""}
                        ${student.email ?? ""}
                        ${student.university_id ? universityMap.get(student.university_id) ?? "" : ""}
                        ${student.college_id ? collegeMap.get(student.college_id) ?? "" : ""}
                        ${student.department_id ? departmentMap.get(student.department_id) ?? "" : ""}
                        ${student.semester_id ? semesterMap.get(student.semester_id) ?? "" : ""}
                        `.toLowerCase().includes(search);
		});
	}, [
		studentsQuery.data,
		searchTerm,
		universityFilter,
		collegeFilter,
		departmentFilter,
		semesterFilter,
		universityMap,
		collegeMap,
		departmentMap,
		semesterMap
	]);
	const handleUniversityChange = (value) => {
		setUniversityFilter(value);
		setCollegeFilter("all");
		setDepartmentFilter("all");
		setSemesterFilter("all");
	};
	const handleCollegeChange = (value) => {
		setCollegeFilter(value);
		setDepartmentFilter("all");
		setSemesterFilter("all");
	};
	const handleDepartmentChange = (value) => {
		setDepartmentFilter(value);
		setSemesterFilter("all");
	};
	const openStudentProfile = (student) => {
		setSelectedStudent(student);
		setProfileOpen(true);
	};
	const closeStudentProfile = () => {
		setProfileOpen(false);
		setEditMode(false);
		setSelectedStudent(null);
	};
	const startEditingStudent = (student) => {
		setEditName(student.full_name ?? "");
		setEditEmail(student.email ?? "");
		setEditUniversity(student.university_id ?? "all");
		setEditCollege(student.college_id ?? "all");
		setEditDepartment(student.department_id ?? "all");
		setEditSemester(student.semester_id ?? "all");
		setEditMode(true);
	};
	const editColleges = (0, import_react.useMemo)(() => {
		if (editUniversity === "all") return [];
		return (collegesQuery.data ?? []).filter((college) => college.university_id === editUniversity);
	}, [collegesQuery.data, editUniversity]);
	const editDepartments = (0, import_react.useMemo)(() => {
		if (editUniversity === "all") return [];
		return (departmentsQuery.data ?? []).filter((department) => {
			if (department.university_id !== editUniversity) return false;
			if (editCollege === "all") return department.college_id === null;
			return department.college_id === editCollege;
		});
	}, [
		departmentsQuery.data,
		editUniversity,
		editCollege
	]);
	const editSemesters = (0, import_react.useMemo)(() => {
		if (editDepartment === "all") return [];
		return (semestersQuery.data ?? []).filter((semester) => semester.department_id === editDepartment);
	}, [semestersQuery.data, editDepartment]);
	const saveStudentChanges = async () => {
		if (!selectedStudent) return;
		try {
			setSavingStudent(true);
			const { error } = await supabase.from("profiles").update({
				full_name: editName.trim() || null,
				email: editEmail.trim() || null,
				university_id: editUniversity === "all" ? null : editUniversity,
				college_id: editCollege === "all" ? null : editCollege,
				department_id: editDepartment === "all" ? null : editDepartment,
				semester_id: editSemester === "all" ? null : editSemester
			}).eq("user_id", selectedStudent.user_id);
			if (error) throw error;
			await studentsQuery.refetch();
			const updatedStudent = {
				...selectedStudent,
				full_name: editName.trim() || null,
				email: editEmail.trim() || null,
				university_id: editUniversity === "all" ? null : editUniversity,
				college_id: editCollege === "all" ? null : editCollege,
				department_id: editDepartment === "all" ? null : editDepartment,
				semester_id: editSemester === "all" ? null : editSemester
			};
			setSelectedStudent(updatedStudent);
			setEditMode(false);
		} catch (error) {
			console.error("Failed to save student:", error);
			alert("Failed to save student. Check the browser console for details.");
		} finally {
			setSavingStudent(false);
		}
	};
	if (studentsQuery.isLoading || universitiesQuery.isLoading || collegesQuery.isLoading || departmentsQuery.isLoading || semestersQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "py-10 text-center text-muted-foreground",
		children: "Loading students..."
	});
	if (studentsQuery.isError || universitiesQuery.isError || collegesQuery.isError || departmentsQuery.isError || semestersQuery.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-destructive",
			children: "Failed to load students."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted-foreground",
			children: "Please check your Supabase permissions and database columns, then try again."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight",
				children: "Students"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "View students registered on CampOne."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "\n                    grid\n                    gap-3\n                    md:grid-cols-2\n                    xl:grid-cols-4\n                ",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "\n                            absolute\n                            left-3\n                            top-1/2\n                            h-4\n                            w-4\n                            -translate-y-1/2\n                            text-muted-foreground\n                        " }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: searchTerm,
							onChange: (event) => setSearchTerm(event.target.value),
							placeholder: "Search Student...",
							className: "pl-10"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: universityFilter,
						onValueChange: handleUniversityChange,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All Universities" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "z-[100]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All Universities"
							}), (universitiesQuery.data ?? []).map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: university.id,
								children: university.name
							}, university.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: collegeFilter,
						onValueChange: handleCollegeChange,
						disabled: universityFilter === "all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: universityFilter === "all" ? "Select University first" : "All Colleges" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "z-[100]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All Colleges"
							}), filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: college.id,
								children: college.name
							}, college.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: departmentFilter,
						onValueChange: handleDepartmentChange,
						disabled: universityFilter === "all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: universityFilter === "all" ? "Select University first" : "All Departments" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "z-[100]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All Departments"
							}), filteredDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: department.id,
								children: department.name
							}, department.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: semesterFilter,
						onValueChange: setSemesterFilter,
						disabled: departmentFilter === "all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: departmentFilter === "all" ? "Select Department first" : "All Semesters" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							className: "z-[100]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All Semesters"
							}), filteredSemesters.map((semester) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: semester.id,
								children: [
									"Semester",
									" ",
									semester.number
								]
							}, semester.id))]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "\n                    overflow-hidden\n                    rounded-xl\n                    border\n                    bg-background\n                ",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "\n                            w-full\n                            text-sm\n                        ",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "\n                                border-b\n                                bg-muted/40\n                            ",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "University"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "College"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "Dept"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "Semester"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-left font-semibold",
									children: "Role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 text-right font-semibold",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredStudents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 8,
							className: "\n                                            px-6\n                                            py-12\n                                            text-center\n                                            text-muted-foreground\n                                        ",
							children: searchTerm || universityFilter !== "all" || collegeFilter !== "all" || departmentFilter !== "all" || semesterFilter !== "all" ? "No students found for the selected filters." : "No students registered yet."
						}) }) : filteredStudents.map((student) => {
							const university = student.university_id ? universityMap.get(student.university_id) : null;
							const college = student.college_id ? collegeMap.get(student.college_id) : null;
							const department = student.department_id ? departmentMap.get(student.department_id) : null;
							const semester = student.semester_id ? semesterMap.get(student.semester_id) : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "\n                                                    border-b\n                                                    last:border-b-0\n                                                    hover:bg-muted/30\n                                                ",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: student.full_name ?? "—"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\n                                                        px-6\n                                                        py-4\n                                                        text-muted-foreground\n                                                    ",
										children: student.email ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: university ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: college ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: department ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: semester ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "\n                                                            inline-flex\n                                                            rounded-full\n                                                            bg-muted\n                                                            px-3\n                                                            py-1\n                                                            text-xs\n                                                            font-medium\n                                                        ",
											children: "Student"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "\n                                                        px-6\n                                                        py-4\n                                                        text-right\n                                                    ",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "ghost",
											size: "icon",
											title: "View student",
											onClick: () => openStudentProfile(student),
											children: "View"
										})
									})
								]
							}, student.user_id);
						}) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "\n                    text-sm\n                    text-muted-foreground\n                ",
				children: [
					"Showing",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "\n                        font-medium\n                        text-foreground\n                    ",
						children: filteredStudents.length
					}),
					" ",
					"student",
					filteredStudents.length === 1 ? "" : "s"
				]
			}),
			profileOpen && selectedStudent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "\n                            fixed\n                            inset-0\n                            z-50\n                            flex\n                            items-center\n                            justify-center\n                            bg-black/50\n                            p-4\n                        ",
				onClick: closeStudentProfile,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "\n                                w-full\n                                max-w-lg\n                                max-h-[90vh]\n                                overflow-y-auto\n                                rounded-xl\n                                border\n                                bg-background\n                                p-6\n                                shadow-2xl\n                            ",
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "\n                                    mb-6\n                                    flex\n                                    items-start\n                                    justify-between\n                                    gap-4\n                                ",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "\n                                            text-xl\n                                            font-semibold\n                                        ",
								children: editMode ? "Edit Student" : "Student Profile"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "\n                                            mt-1\n                                            text-sm\n                                            text-muted-foreground\n                                        ",
								children: editMode ? "Update student information." : "Student account and academic information."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								onClick: closeStudentProfile,
								children: "×"
							})]
						}),
						editMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: editName,
									onChange: (event) => setEditName(event.target.value),
									placeholder: "Enter student name"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									value: editEmail,
									onChange: (event) => setEditEmail(event.target.value),
									placeholder: "Enter email"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "University"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: editUniversity,
									onValueChange: (value) => {
										setEditUniversity(value);
										setEditCollege("all");
										setEditDepartment("all");
										setEditSemester("all");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select University" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
										className: "z-[100]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "all",
											children: "Select University"
										}), (universitiesQuery.data ?? []).map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: university.id,
											children: university.name
										}, university.id))]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "College"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: editCollege,
									onValueChange: (value) => {
										setEditCollege(value);
										setEditDepartment("all");
										setEditSemester("all");
									},
									disabled: editUniversity === "all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: editUniversity === "all" ? "Select University first" : "Select College" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
										className: "z-[100]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "all",
											children: "University Level / No College"
										}), editColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: college.id,
											children: college.name
										}, college.id))]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "Department"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: editDepartment,
									onValueChange: (value) => {
										setEditDepartment(value);
										setEditSemester("all");
									},
									disabled: editUniversity === "all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: editUniversity === "all" ? "Select University first" : "Select Department" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
										className: "z-[100]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "all",
											children: "Select Department"
										}), editDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: department.id,
											children: department.name
										}, department.id))]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "\n                                                mb-2\n                                                block\n                                                text-sm\n                                                font-medium\n                                            ",
									children: "Semester"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: editSemester,
									onValueChange: setEditSemester,
									disabled: editDepartment === "all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: editDepartment === "all" ? "Select Department first" : "Select Semester" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
										className: "z-[100]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "all",
											children: "Select Semester"
										}), editSemesters.map((semester) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: semester.id,
											children: [
												"Semester",
												" ",
												semester.number
											]
										}, semester.id))]
									})]
								})] })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: selectedStudent.full_name ?? "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 break-all font-medium",
										children: selectedStudent.email ?? "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "University"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: selectedStudent.university_id ? universityMap.get(selectedStudent.university_id) ?? "—" : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "College"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: selectedStudent.college_id ? collegeMap.get(selectedStudent.college_id) ?? "—" : "University Level"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Department"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: selectedStudent.department_id ? departmentMap.get(selectedStudent.department_id) ?? "—" : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Semester"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: selectedStudent.semester_id ? semesterMap.get(selectedStudent.semester_id) ?? "—" : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "\n                                            rounded-lg\n                                            border\n                                            p-3\n                                        ",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Role"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "\n                                                mt-1\n                                                inline-flex\n                                                rounded-full\n                                                bg-muted\n                                                px-3\n                                                py-1\n                                                text-xs\n                                                font-medium\n                                            ",
										children: "Student"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "\n                                    mt-8\n                                    flex\n                                    justify-end\n                                    gap-2\n                                ",
							children: editMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								disabled: savingStudent,
								onClick: () => setEditMode(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								disabled: savingStudent,
								onClick: saveStudentChanges,
								children: savingStudent ? "Saving..." : "Save Changes"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								onClick: () => startEditingStudent(selectedStudent),
								children: "Edit Student"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								onClick: closeStudentProfile,
								children: "Close"
							})] })
						})
					]
				})
			})
		]
	});
}
var ROLE_LABELS = {
	admin: "Admin",
	student: "Student",
	university_admin: "University Admin",
	college_admin: "College Admin",
	dept_moderator: "Department Moderator",
	content_contributor: "Content Contributor"
};
var ROLE_INFO = {
	admin: {
		title: "Admin — full system access",
		description: "Admin has complete access to the CampOne administration system.",
		permissions: [
			"Manage universities, colleges and departments",
			"Manage students and user roles",
			"Manage subjects and semesters",
			"Manage notes, PYQs and academic content",
			"Access all administrative features"
		]
	},
	student: {
		title: "Student — student access",
		description: "Student accounts can use the normal CampOne student features.",
		permissions: [
			"Access notes and study materials",
			"View and download PYQs",
			"View internships, projects and events",
			"Use the student dashboard",
			"Cannot modify administrative data"
		]
	},
	university_admin: {
		title: "University Admin — university permissions",
		description: "University Admin manages one selected university and its academic structure.",
		permissions: [
			"Manage the assigned university",
			"Manage colleges under the university",
			"Manage departments and semesters",
			"Manage university academic content",
			"Cannot manage another university"
		]
	},
	college_admin: {
		title: "College Admin — college permissions",
		description: "College Admin manages one selected college and its academic structure.",
		permissions: [
			"Manage the assigned college",
			"Manage departments under the college",
			"Manage semesters and subjects",
			"Manage college notes, PYQs and routines",
			"Manage students belonging to the assigned college",
			"Cannot manage another college"
		]
	},
	dept_moderator: {
		title: "Department Moderator — department permissions",
		description: "Department Moderator manages academic content for one selected department.",
		permissions: [
			"Manage content for the assigned department",
			"Edit and delete notes, PYQs and routines",
			"Manage department subjects",
			"Manage department academic content",
			"Cannot modify other departments"
		]
	},
	content_contributor: {
		title: "Content Contributor — content permissions",
		description: "Content Contributor can add and update academic content within the assigned scope.",
		permissions: [
			"Add academic content",
			"Upload notes and PYQs",
			"Update assigned content",
			"Manage content within the assigned scope",
			"Cannot manage users or administrative settings"
		]
	}
};
function getRoleScope(role) {
	return {
		university: role === "university_admin" || role === "college_admin" || role === "dept_moderator",
		college: role === "college_admin" || role === "dept_moderator",
		department: role === "dept_moderator"
	};
}
function Roles() {
	const { data: profileData } = useProfile();
	const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
	const assignedCollegeId = isCollegeAdmin ? profileData?.profile?.college_id ?? null : null;
	const assignedUniversityId = isCollegeAdmin ? profileData?.profile?.university_id ?? null : null;
	const [search, setSearch] = (0, import_react.useState)("");
	const [searchResults, setSearchResults] = (0, import_react.useState)([]);
	const [selectedUser, setSelectedUser] = (0, import_react.useState)(null);
	const [role, setRole] = (0, import_react.useState)("dept_moderator");
	const [universityId, setUniversityId] = (0, import_react.useState)("");
	const [collegeId, setCollegeId] = (0, import_react.useState)("");
	const [departmentId, setDepartmentId] = (0, import_react.useState)("");
	const [universities, setUniversities] = (0, import_react.useState)([]);
	const [colleges, setColleges] = (0, import_react.useState)([]);
	const [departments, setDepartments] = (0, import_react.useState)([]);
	const [userRoles, setUserRoles] = (0, import_react.useState)([]);
	const [profiles, setProfiles] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const scope = getRoleScope(role);
	const availableRoles = isCollegeAdmin ? [
		"student",
		"dept_moderator",
		"content_contributor"
	] : Object.keys(ROLE_LABELS);
	(0, import_react.useEffect)(() => {
		loadMetadata();
		loadRoles();
	}, [
		isCollegeAdmin,
		assignedCollegeId,
		assignedUniversityId
	]);
	(0, import_react.useEffect)(() => {
		if (!isCollegeAdmin) return;
		setUniversityId(assignedUniversityId ?? "");
		setCollegeId(assignedCollegeId ?? "");
		setDepartmentId("");
	}, [
		isCollegeAdmin,
		assignedCollegeId,
		assignedUniversityId
	]);
	async function loadMetadata() {
		setLoading(true);
		const [universitiesResult, collegesResult, departmentsResult] = await Promise.all([
			supabase.from("universities").select("id, name").order("name"),
			supabase.from("colleges").select("id, name, university_id").order("name"),
			supabase.from("departments").select("id, name, university_id, college_id").order("name")
		]);
		if (assignedUniversityId) setUniversities((universitiesResult.data ?? []).filter((university) => university.id === assignedUniversityId));
		else if (universitiesResult.error) setError(universitiesResult.error.message);
		else setUniversities(universitiesResult.data ?? []);
		if (assignedCollegeId) setColleges((collegesResult.data ?? []).filter((college) => college.id === assignedCollegeId));
		else if (collegesResult.error) setError(collegesResult.error.message);
		else setColleges(collegesResult.data ?? []);
		if (departmentsResult.error) setError(departmentsResult.error.message);
		else setDepartments((departmentsResult.data ?? []).filter((department) => assignedCollegeId ? department.college_id === assignedCollegeId : true));
		setLoading(false);
	}
	async function loadRoles() {
		const { data, error: rolesError } = await supabase.from("role_assignments").select(`
          id,
          user_id,
          role,
          university_id,
          college_id,
          department_id,
          created_at
        `).order("created_at", { ascending: false });
		if (rolesError) {
			setError(rolesError.message);
			return;
		}
		const roles = data ?? [];
		setUserRoles(roles);
		const userIds = [...new Set(roles.map((item) => item.user_id))];
		if (userIds.length === 0) {
			setProfiles([]);
			return;
		}
		const { data: profileData, error: profileError } = await supabase.from("profiles").select("user_id, full_name, email, university_id, college_id").in("user_id", userIds);
		if (profileError) {
			setError(profileError.message);
			return;
		}
		setProfiles(profileData ?? []);
	}
	(0, import_react.useEffect)(() => {
		const value = search.trim();
		if (!value) {
			setSearchResults([]);
			setSearching(false);
			return;
		}
		const timer = window.setTimeout(() => {
			searchUsers(value);
		}, 300);
		return () => {
			window.clearTimeout(timer);
		};
	}, [search]);
	async function searchUsers(searchValue) {
		setSearching(true);
		setError("");
		setMessage("");
		const safeValue = searchValue.replace(/[%_,]/g, "");
		if (!safeValue) {
			setSearchResults([]);
			setSearching(false);
			return;
		}
		const { data, error: searchError } = await supabase.from("profiles").select("user_id, full_name, email, university_id, college_id").or(`full_name.ilike.%${safeValue}%,email.ilike.%${safeValue}%`).limit(10);
		if (searchError) {
			setError(searchError.message);
			setSearchResults([]);
		} else setSearchResults((data ?? []).filter((profile) => assignedCollegeId ? profile.college_id === assignedCollegeId : true));
		setSearching(false);
	}
	function selectUser(user) {
		setSelectedUser(user);
		setSearchResults([]);
		setSearch("");
		setMessage("");
		setError("");
	}
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (!universityId) return [];
		return colleges.filter((college) => college.university_id === universityId);
	}, [colleges, universityId]);
	const filteredDepartments = (0, import_react.useMemo)(() => {
		if (!universityId) return [];
		return departments.filter((department) => {
			if (department.university_id && department.university_id !== universityId) return false;
			if (collegeId) return department.college_id === collegeId;
			return true;
		});
	}, [
		departments,
		universityId,
		collegeId
	]);
	function handleRoleChange(nextRole) {
		setRole(nextRole);
		const nextScope = getRoleScope(nextRole);
		if (!nextScope.university) {
			setUniversityId("");
			setCollegeId("");
			setDepartmentId("");
			return;
		}
		if (!nextScope.college) {
			setCollegeId("");
			setDepartmentId("");
		}
		if (!nextScope.department) setDepartmentId("");
		setMessage("");
		setError("");
	}
	function handleUniversityChange(value) {
		setUniversityId(value);
		setCollegeId("");
		setDepartmentId("");
		setMessage("");
		setError("");
	}
	function handleCollegeChange(value) {
		setCollegeId(value);
		setDepartmentId("");
		setMessage("");
		setError("");
	}
	function validateRole() {
		if (!selectedUser?.user_id) {
			setError("Please search and select a user first.");
			return false;
		}
		if (scope.university && !universityId) {
			setError("Please select a university.");
			return false;
		}
		if (scope.college && !collegeId) {
			setError("Please select a college.");
			return false;
		}
		if (scope.department && !departmentId) {
			setError("Please select a department.");
			return false;
		}
		return true;
	}
	async function saveRole() {
		if (!validateRole()) return;
		if (!selectedUser?.user_id) return;
		if (isCollegeAdmin && (!assignedCollegeId || selectedUser.college_id !== assignedCollegeId)) {
			setError("You can only grant roles to users from your assigned college.");
			return;
		}
		setSaving(true);
		setError("");
		setMessage("");
		const existingRole = userRoles.find((item) => item.user_id === selectedUser.user_id);
		const payload = {
			user_id: selectedUser.user_id,
			role,
			university_id: isCollegeAdmin ? assignedUniversityId : scope.university ? universityId : null,
			college_id: isCollegeAdmin ? assignedCollegeId : scope.college ? collegeId : null,
			department_id: scope.department ? departmentId : null
		};
		let saveError = null;
		if (existingRole) {
			const { error } = await supabase.from("role_assignments").update(payload).eq("id", existingRole.id);
			saveError = error;
		} else {
			const { error } = await supabase.from("role_assignments").insert(payload);
			saveError = error;
		}
		if (saveError) {
			setError(`Failed to save role: ${saveError.message}`);
			setSaving(false);
			return;
		}
		setMessage(`${ROLE_LABELS[role]} assigned to ${selectedUser.full_name || selectedUser.email || "selected user"}.`);
		setSelectedUser(null);
		setSearch("");
		setSearchResults([]);
		setRole("dept_moderator");
		setUniversityId("");
		setCollegeId("");
		setDepartmentId("");
		await loadRoles();
		setSaving(false);
	}
	async function removeRole(assignment) {
		if (!window.confirm("Are you sure you want to remove this role?")) return;
		const { error: deleteError } = await supabase.from("role_assignments").delete().eq("id", assignment.id);
		if (deleteError) {
			setError(deleteError.message);
			return;
		}
		setMessage("Role removed successfully.");
		await loadRoles();
	}
	function getProfile(userId) {
		return profiles.find((profile) => profile.user_id === userId);
	}
	function getUniversityName(id) {
		if (!id) return "—";
		return universities.find((item) => item.id === id)?.name || "—";
	}
	function getCollegeName(id) {
		if (!id) return "—";
		return colleges.find((item) => item.id === id)?.name || "—";
	}
	function getDepartmentName(id) {
		if (!id) return "—";
		return departments.find((item) => item.id === id)?.name || "—";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold text-slate-900",
				children: "Roles"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-slate-500",
				children: "Manage user roles and permissions across CampOne."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-semibold text-slate-900",
							children: "Grant Role"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-slate-500",
							children: "Search for a user and assign a role with the required scope."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-2 block text-sm font-medium text-slate-700",
							children: "Find user by email or name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search,
								onChange: (event) => setSearch(event.target.value),
								placeholder: "Start typing name or email...",
								className: "h-12 w-full rounded-xl border border-slate-200 px-4 pr-28 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
							}), searching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400",
								children: "Searching..."
							})]
						}),
						searchResults.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg",
							children: searchResults.map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => selectUser(user),
								className: "block w-full border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-medium text-slate-900",
									children: user.full_name || "Unnamed user"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-slate-500",
									children: user.email || "No email"
								})]
							}, user.user_id))
						}),
						search.trim() && !searching && searchResults.length === 0 && !selectedUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500",
							children: "No users found."
						}),
						selectedUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium uppercase tracking-wide text-blue-600",
									children: "Selected User"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-medium text-slate-900",
									children: selectedUser.full_name || "Unnamed user"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-500",
									children: selectedUser.email || "No email"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSelectedUser(null);
									setSearch("");
									setSearchResults([]);
								},
								className: "text-sm font-medium text-blue-700 hover:underline",
								children: "Change"
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-slate-700",
								children: "Role"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: role,
								onChange: (event) => handleRoleChange(event.target.value),
								className: "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100",
								children: availableRoles.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value,
									children: ROLE_LABELS[value]
								}, value))
							})] }),
							scope.university && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-slate-700",
								children: "University"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: universityId,
								onChange: (event) => handleUniversityChange(event.target.value),
								className: "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Choose university"
								}), universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: university.id,
									children: university.name
								}, university.id))]
							})] }),
							scope.college && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-slate-700",
								children: "College"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: collegeId,
								onChange: (event) => handleCollegeChange(event.target.value),
								disabled: !universityId,
								className: "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none disabled:bg-slate-50 disabled:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: universityId ? "Choose college" : "Choose university first"
								}), filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: college.id,
									children: college.name
								}, college.id))]
							})] }),
							scope.department && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-slate-700",
								children: "Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: departmentId,
								onChange: (event) => setDepartmentId(event.target.value),
								disabled: !collegeId,
								className: "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none disabled:bg-slate-50 disabled:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: collegeId ? "Choose department" : "Choose college first"
								}), filteredDepartments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: department.id,
									children: department.name
								}, department.id))]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 text-lg",
								children: "ⓘ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold",
										children: ROLE_INFO[role].title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm",
										children: ROLE_INFO[role].description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 space-y-1 text-sm",
										children: ROLE_INFO[role].permissions.map((permission) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", permission] }, permission))
									})
								]
							})]
						})
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
						children: error
					}),
					message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700",
						children: message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: saveRole,
							disabled: saving || loading || !selectedUser,
							className: "rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300",
							children: saving ? "Saving..." : selectedUser ? `Grant ${ROLE_LABELS[role]} to ${selectedUser.full_name || selectedUser.email || "Selected User"}` : `Grant ${ROLE_LABELS[role]}`
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xl font-semibold text-slate-900",
						children: "Current Role Assignments"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-slate-500",
						children: "View and manage existing role assignments."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-xl border border-slate-200",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "min-w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-slate-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "User"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "Role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "University"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "College"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "Department"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-left font-semibold text-slate-700",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 text-right font-semibold text-slate-700",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-slate-100",
							children: [userRoles.map((assignment) => {
								const profile = getProfile(assignment.user_id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-slate-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-4 py-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-slate-900",
												children: profile?.full_name || "Unnamed user"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500",
												children: profile?.email || assignment.user_id
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700",
												children: ROLE_LABELS[assignment.role] || assignment.role
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4 text-slate-700",
											children: getUniversityName(assignment.university_id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4 text-slate-700",
											children: getCollegeName(assignment.college_id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4 text-slate-700",
											children: getDepartmentName(assignment.department_id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700",
												children: "Active"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end gap-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => removeRole(assignment),
													className: "rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50",
													children: "Remove"
												})
											})
										})
									]
								}, assignment.id);
							}), userRoles.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "px-4 py-10 text-center text-sm text-slate-500",
								children: "No role assignments found."
							}) })]
						})]
					})
				})]
			})
		]
	});
}
var CATEGORY_OPTIONS = [
	{
		value: "Resources",
		label: "Resources",
		icon: "Library"
	},
	{
		value: "Website",
		label: "Website",
		icon: "Globe"
	},
	{
		value: "Admissions",
		label: "Admissions",
		icon: "ClipboardPenLine"
	},
	{
		value: "Examinations",
		label: "Examinations",
		icon: "ClipboardCheck"
	},
	{
		value: "Results",
		label: "Results",
		icon: "Trophy"
	},
	{
		value: "Academic",
		label: "Academic",
		icon: "GraduationCap"
	},
	{
		value: "Student Portal",
		label: "Student Portal",
		icon: "UserRound"
	},
	{
		value: "Faculty Portal",
		label: "Faculty Portal",
		icon: "UsersRound"
	},
	{
		value: "Notice / Announcements",
		label: "Notice / Announcements",
		icon: "Megaphone"
	},
	{
		value: "Scholarship",
		label: "Scholarship",
		icon: "BadgeIndianRupee"
	},
	{
		value: "Registration",
		label: "Registration",
		icon: "FilePenLine"
	},
	{
		value: "Fees",
		label: "Fees",
		icon: "CreditCard"
	},
	{
		value: "Library",
		label: "Library",
		icon: "BookOpen"
	},
	{
		value: "Time Table",
		label: "Time Table",
		icon: "CalendarClock"
	},
	{
		value: "Syllabus",
		label: "Syllabus",
		icon: "BookMarked"
	},
	{
		value: "Placement",
		label: "Placement",
		icon: "Briefcase"
	},
	{
		value: "Alumni",
		label: "Alumni",
		icon: "Handshake"
	},
	{
		value: "Contact",
		label: "Contact",
		icon: "Phone"
	},
	{
		value: "Other",
		label: "Other",
		icon: "Link"
	}
];
var emptyForm = {
	type: "university",
	university_id: "",
	college_id: "",
	title: "",
	url: "",
	category: "",
	description: "",
	icon: "Link"
};
function getCategoryOption(category) {
	return CATEGORY_OPTIONS.find((item) => item.value === category);
}
function getCategoryIconName(category) {
	if (!category) return "Link";
	return getCategoryOption(category)?.icon || "Link";
}
function CategoryIcon({ category, size = 17 }) {
	switch (getCategoryIconName(category)) {
		case "Library": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { size });
		case "Globe": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size });
		case "ClipboardPenLine": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPenLine, { size });
		case "ClipboardCheck": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { size });
		case "Trophy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size });
		case "GraduationCap": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size });
		case "UserRound": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size });
		case "UsersRound": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { size });
		case "Megaphone": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { size });
		case "BadgeIndianRupee": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeIndianRupee, { size });
		case "FilePenLine": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePenLine, { size });
		case "CreditCard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { size });
		case "BookOpen": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size });
		case "CalendarClock": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { size });
		case "BookMarked": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { size });
		case "Briefcase": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size });
		case "Handshake": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { size });
		case "Phone": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { size });
	}
}
function InstitutionLinks() {
	const { data: profileData } = useProfile();
	const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
	const assignedUniversityId = isCollegeAdmin ? profileData?.profile?.university_id ?? null : null;
	const assignedCollegeId = isCollegeAdmin ? profileData?.profile?.college_id ?? null : null;
	const [universities, setUniversities] = (0, import_react.useState)([]);
	const [colleges, setColleges] = (0, import_react.useState)([]);
	const [links, setLinks] = (0, import_react.useState)([]);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [showForm, setShowForm] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [filterType, setFilterType] = (0, import_react.useState)("all");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const loadData = async () => {
		setLoading(true);
		setError("");
		try {
			const [universitiesResult, collegesResult, linksResult] = await Promise.all([
				supabase.from("universities").select("id, name").order("name"),
				supabase.from("colleges").select("id, name, university_id").order("name"),
				supabase.from("university_links").select("*").order("created_at", { ascending: false })
			]);
			if (universitiesResult.error) throw universitiesResult.error;
			if (collegesResult.error) throw collegesResult.error;
			if (linksResult.error) throw linksResult.error;
			const scopedUniversities = assignedUniversityId ? (universitiesResult.data ?? []).filter((university) => university.id === assignedUniversityId) : universitiesResult.data ?? [];
			const scopedColleges = assignedCollegeId ? (collegesResult.data ?? []).filter((college) => college.id === assignedCollegeId) : collegesResult.data ?? [];
			const scopedLinks = isCollegeAdmin ? (linksResult.data ?? []).filter((link) => link.college_id === assignedCollegeId) : linksResult.data ?? [];
			setUniversities(scopedUniversities);
			setColleges(scopedColleges);
			setLinks(scopedLinks);
			if (isCollegeAdmin && assignedUniversityId && assignedCollegeId) setForm((current) => ({
				...current,
				type: "college",
				university_id: assignedUniversityId,
				college_id: assignedCollegeId
			}));
		} catch (err) {
			console.error(err);
			setError(err?.message || "Failed to load institution links.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [
		isCollegeAdmin,
		assignedUniversityId,
		assignedCollegeId
	]);
	const filteredColleges = (0, import_react.useMemo)(() => {
		if (!form.university_id) return [];
		return colleges.filter((college) => college.university_id === form.university_id);
	}, [colleges, form.university_id]);
	const getUniversityName = (id) => {
		if (!id) return "—";
		return universities.find((university) => university.id === id)?.name || "Unknown";
	};
	const getCollegeName = (id) => {
		if (!id) return "—";
		return colleges.find((college) => college.id === id)?.name || "Unknown";
	};
	const openAddForm = () => {
		setEditingId(null);
		setForm(isCollegeAdmin ? {
			...emptyForm,
			type: "college",
			university_id: assignedUniversityId ?? "",
			college_id: assignedCollegeId ?? ""
		} : emptyForm);
		setMessage("");
		setError("");
		setShowForm(true);
	};
	const closeForm = () => {
		setShowForm(false);
		setEditingId(null);
		setForm(emptyForm);
		setMessage("");
		setError("");
	};
	const handleTypeChange = (type) => {
		setForm((prev) => ({
			...prev,
			type,
			college_id: ""
		}));
		setError("");
	};
	const handleUniversityChange = (universityId) => {
		setForm((prev) => ({
			...prev,
			university_id: universityId,
			college_id: ""
		}));
		setError("");
	};
	const handleCategoryChange = (category) => {
		const selected = CATEGORY_OPTIONS.find((item) => item.value === category);
		setForm((prev) => ({
			...prev,
			category,
			icon: selected?.icon || "Link"
		}));
		setError("");
	};
	const handleEdit = (link) => {
		const type = link.college_id ? "college" : "university";
		setEditingId(link.id);
		const category = link.category || "";
		setForm({
			type,
			university_id: link.university_id || "",
			college_id: link.college_id || "",
			title: link.title || "",
			url: link.url || "",
			category,
			description: link.description || "",
			icon: getCategoryIconName(category)
		});
		setMessage("");
		setError("");
		setShowForm(true);
	};
	const handleSave = async () => {
		setMessage("");
		setError("");
		if (isCollegeAdmin && (!assignedUniversityId || !assignedCollegeId)) {
			setError("Your college or university assignment is missing.");
			return;
		}
		if (!form.university_id) {
			setError("Please select a university.");
			return;
		}
		if (form.type === "college" && !form.college_id) {
			setError("Please select a college.");
			return;
		}
		if (!form.title.trim()) {
			setError("Please enter a title.");
			return;
		}
		if (!form.url.trim()) {
			setError("Please enter the website URL.");
			return;
		}
		if (!form.category) {
			setError("Please select a category.");
			return;
		}
		try {
			new URL(form.url.trim());
		} catch {
			setError("Please enter a valid URL, for example https://example.com");
			return;
		}
		if (form.type === "college") {
			const selectedCollege = colleges.find((college) => college.id === form.college_id);
			if (!selectedCollege) {
				setError("Selected college was not found.");
				return;
			}
			if (selectedCollege.university_id !== form.university_id) {
				setError("This college does not belong to the selected university.");
				return;
			}
		}
		setSaving(true);
		try {
			const { data: { user } } = await supabase.auth.getUser();
			const selectedCategory = CATEGORY_OPTIONS.find((item) => item.value === form.category);
			const universityId = isCollegeAdmin ? assignedUniversityId : form.university_id;
			const collegeId = isCollegeAdmin ? assignedCollegeId : form.type === "college" ? form.college_id : null;
			const payload = {
				university_id: universityId ?? "",
				college_id: collegeId,
				title: form.title.trim(),
				url: form.url.trim(),
				category: form.category,
				description: form.description.trim() || null,
				icon: selectedCategory?.icon || "Link",
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			};
			if (editingId) {
				const { error: updateError } = await supabase.from("university_links").update(payload).eq("id", editingId);
				if (updateError) throw updateError;
				setMessage("Institution link updated successfully.");
			} else {
				const { error: insertError } = await supabase.from("university_links").insert({
					...payload,
					added_by: user?.id ?? null
				});
				if (insertError) throw insertError;
				setMessage("Institution link added successfully.");
			}
			await loadData();
			setForm(emptyForm);
			setEditingId(null);
			setTimeout(() => {
				setShowForm(false);
				setMessage("");
			}, 800);
		} catch (err) {
			console.error(err);
			setError(err?.message || "Failed to save institution link.");
		} finally {
			setSaving(false);
		}
	};
	const handleDelete = async (id) => {
		if (!window.confirm("Are you sure you want to delete this institution link?")) return;
		setError("");
		setMessage("");
		try {
			const { error: deleteError } = await supabase.from("university_links").delete().eq("id", id);
			if (deleteError) throw deleteError;
			setLinks((prev) => prev.filter((link) => link.id !== id));
			setMessage("Institution link deleted successfully.");
			setTimeout(() => {
				setMessage("");
			}, 2e3);
		} catch (err) {
			console.error(err);
			setError(err?.message || "Failed to delete institution link.");
		}
	};
	const visibleLinks = (0, import_react.useMemo)(() => {
		const query = search.trim().toLowerCase();
		return links.filter((link) => {
			const isCollege = !!link.college_id;
			if (filterType === "university" && isCollege) return false;
			if (filterType === "college" && !isCollege) return false;
			if (!query) return true;
			const universityName = getUniversityName(link.university_id);
			const collegeName = getCollegeName(link.college_id);
			return link.title?.toLowerCase().includes(query) || link.url?.toLowerCase().includes(query) || link.category?.toLowerCase().includes(query) || link.description?.toLowerCase().includes(query) || universityName.toLowerCase().includes(query) || collegeName.toLowerCase().includes(query);
		});
	}, [
		links,
		search,
		filterType,
		universities,
		colleges
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-gray-900",
					children: "Institution Links"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-gray-500",
					children: "Manage official university and college links shown to users."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openAddForm,
					className: "inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), "Add Link"]
				})]
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700",
				children: message
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
				children: error
			}),
			showForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold text-gray-900",
							children: editingId ? "Edit Institution Link" : "Add Institution Link"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-gray-500",
							children: "Add an official link for a university or college."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeForm,
							className: "rounded-lg p-2 text-gray-500 hover:bg-gray-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { size: 18 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-semibold text-blue-900",
								children: "Institution Link Rules"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 space-y-1 text-sm text-blue-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "University:" }),
										" ",
										"The link is available to university users."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "College:" }),
										" ",
										"The link is available only to the selected college."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Category:" }),
										" ",
										"Selecting a category automatically assigns its icon."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Important:" }),
										" ",
										"A college can only be selected from the selected university."
									] })
								]
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-5 md:grid-cols-2",
						children: [
							!isCollegeAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "Institution Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.type,
									onChange: (e) => handleTypeChange(e.target.value),
									className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "university",
										children: "University"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "college",
										children: "College"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-gray-500",
									children: "Choose whether this link belongs to the university or a specific college."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "University"
								}),
								isCollegeAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700",
									children: universities.find((university) => university.id === assignedUniversityId)?.name ?? "Assigned university"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.university_id,
									onChange: (e) => handleUniversityChange(e.target.value),
									className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose university"
									}), universities.map((university) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: university.id,
										children: university.name
									}, university.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-gray-500",
									children: "Select the university this link belongs to."
								})
							] }),
							form.type === "college" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "College"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.college_id,
									onChange: (e) => setForm((prev) => ({
										...prev,
										college_id: e.target.value
									})),
									disabled: !form.university_id,
									className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none disabled:cursor-not-allowed disabled:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: form.university_id ? "Choose college" : "Choose university first"
									}), filteredColleges.map((college) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: college.id,
										children: college.name
									}, college.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-gray-500",
									children: "Only colleges belonging to the selected university are shown."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-gray-700",
								children: "Link Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.title,
								onChange: (e) => setForm((prev) => ({
									...prev,
									title: e.target.value
								})),
								placeholder: "Official Website",
								className: "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "Website URL"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: form.url,
									onChange: (e) => setForm((prev) => ({
										...prev,
										url: e.target.value
									})),
									placeholder: "https://example.com",
									className: "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "Category"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: form.category,
										onChange: (e) => handleCategoryChange(e.target.value),
										className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Select category"
										}), CATEGORY_OPTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.value,
											children: item.label
										}, item.value))]
									})
								}),
								form.category && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center gap-2 text-xs text-gray-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-blue-600",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
											category: form.category,
											size: 15
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Icon automatically set to",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: form.icon })
									] })]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "Icon Preview"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-[42px] items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
											category: form.category,
											size: 17
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-gray-700",
										children: form.category || "Select a category"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-gray-500",
									children: "The icon is automatically selected from the category."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-gray-700",
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: form.description,
									onChange: (e) => setForm((prev) => ({
										...prev,
										description: e.target.value
									})),
									rows: 3,
									placeholder: "Official website of the institution...",
									className: "w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex justify-end gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeForm,
							disabled: saving,
							className: "rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSave,
							disabled: saving,
							className: "rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60",
							children: saving ? "Saving..." : editingId ? "Update Link" : "Save Link"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						size: 18,
						className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						placeholder: "Search institution, title, category or URL...",
						className: "w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: filterType,
					onChange: (e) => setFilterType(e.target.value),
					className: "rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "All Institutions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "university",
							children: "Universities"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "college",
							children: "Colleges"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-10 text-center text-sm text-gray-500",
					children: "Loading institution links..."
				}) : visibleLinks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-10 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-medium text-gray-700",
						children: "No institution links found"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-gray-500",
						children: "Add a university or college link to get started."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[1050px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-gray-200 bg-gray-50 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-sm font-semibold text-gray-700",
									children: "Type"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-sm font-semibold text-gray-700",
									children: "University"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-sm font-semibold text-gray-700",
									children: "College"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-sm font-semibold text-gray-700",
									children: "Link"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-sm font-semibold text-gray-700",
									children: "Category"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-4 text-right text-sm font-semibold text-gray-700",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: visibleLinks.map((link) => {
							const isCollege = !!link.college_id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-gray-100 last:border-b-0 hover:bg-gray-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${isCollege ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`,
											children: isCollege ? "College" : "University"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-sm text-gray-800",
										children: getUniversityName(link.university_id)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4 text-sm text-gray-800",
										children: getCollegeName(link.college_id)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "max-w-[280px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-gray-900",
												children: link.title || "Untitled"
											}), link.url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: link.url,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "mt-1 flex items-center gap-1 truncate text-xs text-blue-600 hover:underline",
												children: [link.url, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 12 })]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
													category: link.category,
													size: 17
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-medium text-gray-800",
												children: link.category || "Other"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-gray-400",
												children: getCategoryIconName(link.category)
											})] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-end gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleEdit(link),
												className: "rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600",
												title: "Edit",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 17 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDelete(link.id),
												className: "rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600",
												title: "Delete",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 })
											})]
										})
									})
								]
							}, link.id);
						}) })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-blue-200 bg-blue-50 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { size: 18 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-semibold text-blue-900",
						children: "How Institution Links work"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 space-y-1.5 text-sm text-blue-800",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "University:" }),
								" ",
								"The link is stored with the selected university and",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " college_id is NULL" }),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "College:" }),
								" ",
								"The link is stored with both the university and selected college."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Category:" }),
								" ",
								"Selecting a category automatically assigns the matching icon."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "College filtering:" }),
								" ",
								"Only colleges belonging to the selected university are available."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "User dashboard:" }),
								" ",
								"University users receive university links, while college users receive links belonging to their college."
							] })
						]
					})] })]
				})
			})
		]
	});
}
function Moderation() {
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const stats = [
		{
			title: "Pending Review",
			value: "0",
			description: "Waiting for moderation",
			icon: Clock3
		},
		{
			title: "Approved",
			value: "0",
			description: "Approved content",
			icon: CircleCheck
		},
		{
			title: "Rejected",
			value: "0",
			description: "Rejected submissions",
			icon: CircleX
		},
		{
			title: "Reports",
			value: "0",
			description: "Reported content",
			icon: Flag
		}
	];
	const contentTypes = [
		{
			title: "Notes",
			description: "Review uploaded study notes",
			icon: FileText
		},
		{
			title: "PYQ",
			description: "Review previous year questions",
			icon: ClipboardList
		},
		{
			title: "Events",
			description: "Review college and university events",
			icon: CalendarDays
		},
		{
			title: "Institution Links",
			description: "Review submitted institution links",
			icon: Link2
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 p-6 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight",
				children: "Moderation"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mt-1",
				children: "Review, approve, reject and manage submitted content."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: stats.map((stat) => {
					const Icon = stat.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border bg-card p-5 shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-muted-foreground",
									children: stat.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 text-3xl font-bold",
									children: stat.value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: stat.description
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							})]
						})
					}, stat.title);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "Content Moderation"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mt-1",
				children: "Select the type of content you want to review."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: contentTypes.map((item) => {
					const Icon = item.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "group rounded-xl border bg-card p-5 text-left shadow-sm transition hover:border-primary/40 hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-5 w-5 text-muted-foreground opacity-0 transition group-hover:opacity-100" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-semibold",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: item.description
							})
						]
					}, item.title);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border bg-card shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Review Queue"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: "Content waiting for moderation."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full lg:w-72",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search content...",
								className: "h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setStatus("all"),
								className: `inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${status === "all" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4" }), "All"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStatus("pending"),
								className: `rounded-lg border px-3 py-2 text-sm transition ${status === "pending" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`,
								children: "Pending"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStatus("approved"),
								className: `rounded-lg border px-3 py-2 text-sm transition ${status === "approved" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`,
								children: "Approved"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStatus("rejected"),
								className: `rounded-lg border px-3 py-2 text-sm transition ${status === "rejected" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`,
								children: "Rejected"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setStatus("reported"),
								className: `inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${status === "reported" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" }), "Reports"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-[280px] flex-col items-center justify-center p-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-14 w-14 items-center justify-center rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6 text-muted-foreground" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-semibold",
							children: "No content to review"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-md text-sm text-muted-foreground",
							children: "There are currently no submissions matching your selected filters."
						}),
						(search || status !== "all") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSearch("");
								setStatus("all");
							},
							className: "mt-4 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted",
							children: "Clear filters"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border bg-card p-5 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: "How Moderation Works"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Submitted content will appear in the review queue. Moderators can inspect the content, approve it for publication, or reject it with a reason."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), "Review"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), "Approve"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4" }), "Reject"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" }), "Handle Report"]
								})
							]
						})
					] })]
				})
			})
		]
	});
}
function Dashboard() {
	const stats = useQuery({
		queryKey: ["admin-dashboard"],
		queryFn: async () => {
			const [universities, colleges, students, notes] = await Promise.all([
				supabase.from("universities").select("id", {
					head: true,
					count: "exact"
				}),
				supabase.from("colleges").select("id", {
					head: true,
					count: "exact"
				}),
				supabase.from("profiles").select("user_id", {
					head: true,
					count: "exact"
				}),
				supabase.from("notes").select("id", {
					head: true,
					count: "exact"
				})
			]);
			return {
				universities: universities.count ?? 0,
				colleges: colleges.count ?? 0,
				students: students.count ?? 0,
				notes: notes.count ?? 0
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-0 overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white shadow-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm uppercase tracking-widest font-semibold",
									children: "CampOne Administration"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-4xl font-bold",
								children: "Welcome Back 👋"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-blue-100 text-lg",
								children: "Manage your universities, colleges, students and resources from one place."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-6 mt-6 text-sm text-blue-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["📅 ", (/* @__PURE__ */ new Date()).toLocaleDateString()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🕒 Last Login: Today" })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "hidden lg:block h-32 w-32 opacity-20" })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "hover:shadow-lg transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm font-medium",
								children: "Universities"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5 text-blue-600" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-3xl font-bold",
							children: stats.data?.universities ?? 0
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Registered Universities"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "hover:shadow-lg transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm font-medium",
								children: "Colleges"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-5 w-5 text-green-600" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-3xl font-bold",
							children: stats.data?.colleges ?? 0
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Affiliated & Autonomous"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "hover:shadow-lg transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm font-medium",
								children: "Students"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5 text-orange-600" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-3xl font-bold",
							children: stats.data?.students ?? 0
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Registered Students"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "hover:shadow-lg transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-sm font-medium",
								children: "Notes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5 text-purple-600" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-3xl font-bold",
							children: stats.data?.notes ?? 0
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Uploaded Notes"
						})] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quick Actions" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), "Add University"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(School, { className: "mr-2 h-4 w-4" }), "Add College"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "mr-2 h-4 w-4" }), "Add Department"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "mr-2 h-4 w-4" }), "Upload Notes"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-2 h-4 w-4" }), "Upload PYQ"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "mr-2 h-4 w-4" }), "Add Event"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "mr-2 h-4 w-4" }), "Add Internship"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "justify-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), "Add Download"]
					})
				]
			}) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Recent Activity" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-l-4 border-blue-500 pl-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Operating System Notes uploaded"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Computer Science • Today"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-l-4 border-green-500 pl-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Internship added"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Placement Cell"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-l-4 border-orange-500 pl-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "New Event Created"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Digboi College"
							})]
						})
					]
				}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Pending Approvals" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Notes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "4"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PYQs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "2"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Projects" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "6"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Marketplace" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "3"
							})]
						})
					]
				}) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Latest Registered Users" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Debojeet Das"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Computer Science"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs bg-green-100 text-green-700 rounded-full px-2 py-1",
								children: "Student"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Rahul Sharma"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Mechanical Engineering"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-1",
								children: "Moderator"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Priya Das"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Civil Engineering"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs bg-purple-100 text-purple-700 rounded-full px-2 py-1",
								children: "Admin"
							})]
						})
					]
				}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Platform Health" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Server" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-green-600 font-semibold",
								children: "Online"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Database" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-green-600 font-semibold",
								children: "Connected"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Storage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-green-600 font-semibold",
								children: "Healthy"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Authentication" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-green-600 font-semibold",
								children: "Active"
							})]
						})
					]
				}) })] })]
			})
		]
	});
}
function BusinessHubAdmin() {
	const [view, setView] = (0, import_react.useState)("submissions");
	const queryClient = useQueryClient();
	const invalidateAll = async () => {
		await queryClient.invalidateQueries({ queryKey: ["business-hub", "admin"] });
	};
	const businesses = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"businesses"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("businesses").select("id,owner_id,name,slug,business_type,description,city,state,logo_path,website_url,whatsapp_url,instagram_url,university_id,college_id,status,created_at,business_categories(name),universities(name),colleges(name)").order("created_at", { ascending: false }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const products = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"products"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_products").select("id,business_id,owner_id,title,description,price_minor,status,listing_type,seller_feedback,created_at").in("status", ["pending_review", "changes_requested"]).order("created_at", { ascending: true }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const payments = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"payments"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_payments").select("id,business_id,owner_id,plan_id,promotion_id,amount_minor,currency,claimed_reference,confirmed_reference,status,failure_reason,created_at").order("created_at", { ascending: false }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const promotions = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"promotions"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_promotions").select("id,business_id,owner_id,is_plan_benefit,price_minor,status,starts_at,ends_at,seller_feedback,created_at").order("created_at", { ascending: false }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const verification = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"verification"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_verification_documents").select("id,business_id,owner_id,verification_type,storage_path,status,seller_feedback,created_at").eq("status", "pending").order("created_at", { ascending: true }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const reports = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"reports"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_reports").select("id,business_id,product_id,reporter_id,reason,description,status,resolution_notes,created_at").in("status", ["open", "reviewing"]).order("created_at", { ascending: true }).limit(500);
			if (error) throw error;
			return data ?? [];
		}
	});
	const categories = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"categories"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_categories").select("id,name,slug,description,sort_order,is_active").order("sort_order");
			if (error) throw error;
			return data ?? [];
		}
	});
	const plans = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"plans"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_plans").select("id,code,name,price_monthly_minor,currency,active_listing_limit,gallery_image_limit,featured_placements_per_month,featured_duration_days,benefits,is_active").order("price_monthly_minor");
			if (error) throw error;
			return data ?? [];
		}
	});
	const settings = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"settings"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_settings").select("key,value").in("key", ["promotion_price_minor", "promotion_duration_days"]);
			if (error) throw error;
			return Object.fromEntries((data ?? []).map((row) => [row.key, Number(row.value)]));
		}
	});
	const audit = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"audit"
		],
		queryFn: async () => {
			const { data, error } = await businessDb.from("business_audit_logs").select("id,business_id,actor_id,action,target_type,target_id,previous_status,new_status,reason,metadata,created_at").order("created_at", { ascending: false }).limit(200);
			if (error) throw error;
			return data ?? [];
		}
	});
	const allBusiness = businesses.data ?? [];
	const ownerIds = [.../* @__PURE__ */ new Set([
		...allBusiness.map((item) => item.owner_id),
		...(payments.data ?? []).map((item) => item.owner_id),
		...(promotions.data ?? []).map((item) => item.owner_id),
		...(verification.data ?? []).map((item) => item.owner_id)
	])];
	const owners = useQuery({
		queryKey: [
			"business-hub",
			"admin",
			"owners",
			ownerIds.join(",")
		],
		enabled: ownerIds.length > 0,
		queryFn: async () => {
			const { data, error } = await supabase.from("profiles").select("user_id,full_name,email").in("user_id", ownerIds);
			if (error) throw error;
			return data ?? [];
		}
	});
	const ownerMap = new Map((owners.data ?? []).map((profile) => [profile.user_id, profile.full_name || profile.email || profile.user_id]));
	const businessMap = new Map(allBusiness.map((item) => [item.id, item]));
	const submitBusinessDecision = async (business, status, reason) => {
		if ([
			"changes_requested",
			"rejected",
			"suspended"
		].includes(status) && !reason.trim()) {
			toast.error("Add an explanation for the seller before continuing.");
			return;
		}
		try {
			if (reason.trim() || ["approved"].includes(status)) {
				const { data: existingDetails, error: lookupError } = await businessDb.from("business_private_details").select("business_id").eq("business_id", business.id).maybeSingle();
				if (lookupError) throw lookupError;
				const result = existingDetails ? await businessDb.from("business_private_details").update({ moderation_feedback: reason.trim() || null }).eq("business_id", business.id) : await businessDb.from("business_private_details").insert({
					business_id: business.id,
					owner_id: business.owner_id,
					moderation_feedback: reason.trim() || null
				});
				if (result.error) throw result.error;
			}
			const { error } = await businessDb.from("businesses").update({ status }).eq("id", business.id);
			if (error) throw error;
			await notifySeller(business, status === "approved" ? "Business approved" : status === "changes_requested" ? "More information requested" : status === "rejected" ? "Business submission declined" : status === "suspended" ? "Business suspended" : "Business restored", reason.trim() || statusNotification(status));
			await invalidateAll();
			toast.success(`Business marked ${status.replaceAll("_", " ")}.`);
		} catch (error) {
			toast.error(errorMessage(error, "The review action could not be saved."));
		}
	};
	const markPayment = async (payment, status, reference, reason) => {
		if (status === "verified" && !reference.trim() && !payment.claimed_reference?.trim()) {
			toast.error("Enter the reference checked against payment evidence.");
			return;
		}
		if (status !== "verified" && !reason.trim()) {
			toast.error("Enter the reason before updating this payment.");
			return;
		}
		const { error } = await businessDb.from("business_payments").update({
			status,
			confirmed_reference: status === "verified" ? reference.trim() || payment.claimed_reference : payment.confirmed_reference,
			failure_reason: status === "verified" ? null : reason.trim()
		}).eq("id", payment.id);
		if (error) {
			toast.error(errorMessage(error, "The payment review could not be saved."));
			return;
		}
		const linked = businessMap.get(payment.business_id);
		if (linked) await notifySeller(linked, status === "verified" ? "Payment confirmed" : status === "refunded" ? "Payment refunded" : "Payment needs attention", status === "verified" ? "CampOne confirmed your payment. Plan access is reflected in your seller dashboard." : reason.trim());
		await invalidateAll();
		toast.success(status === "verified" ? "Payment verified and entitlements updated." : `Payment marked ${status}.`);
	};
	const actOnPromotion = async (campaign, status, reason) => {
		if (status === "cancelled" && !reason.trim()) {
			toast.error("Add a reason before cancelling this campaign.");
			return;
		}
		const { error } = await businessDb.from("business_promotions").update({
			status,
			seller_feedback: status === "cancelled" ? reason.trim() : null
		}).eq("id", campaign.id);
		if (error) {
			toast.error(errorMessage(error, "The campaign could not be updated."));
			return;
		}
		const linked = businessMap.get(campaign.business_id);
		if (linked) await notifySeller(linked, status === "active" ? "Promotion activated" : "Promotion not activated", status === "active" ? "Your time-limited placement is now active." : reason.trim());
		await invalidateAll();
		toast.success(status === "active" ? "Campaign approved and started." : "Campaign cancelled.");
	};
	const reviewVerification = async (document, status, feedback, notes) => {
		if (status === "rejected" && !feedback.trim()) {
			toast.error("Give the seller a reason for the rejection.");
			return;
		}
		try {
			const { error } = await businessDb.from("business_verification_documents").update({
				status,
				seller_feedback: status === "rejected" ? feedback.trim() : null
			}).eq("id", document.id);
			if (error) throw error;
			const { error: noteError } = await businessDb.from("business_verification_reviews").upsert({
				document_id: document.id,
				reviewer_id: (await supabase.auth.getUser()).data.user.id,
				internal_notes: notes.trim() || null
			}, { onConflict: "document_id" });
			if (noteError) throw noteError;
			const linked = businessMap.get(document.business_id);
			if (linked) await notifySeller(linked, status === "verified" ? "Verification completed" : "Verification needs attention", status === "verified" ? "Your submitted evidence has been reviewed." : feedback.trim());
			await invalidateAll();
			toast.success(`Verification marked ${status}.`);
		} catch (error) {
			toast.error(errorMessage(error, "The verification review could not be saved."));
		}
	};
	const updateReport = async (report, status, notes) => {
		const { data: userData } = await supabase.auth.getUser();
		const { error } = await businessDb.from("business_reports").update({
			status,
			resolution_notes: notes.trim() || null,
			resolved_by: status === "resolved" || status === "dismissed" ? userData.user?.id ?? null : null,
			resolved_at: status === "resolved" || status === "dismissed" ? (/* @__PURE__ */ new Date()).toISOString() : null
		}).eq("id", report.id);
		if (error) {
			toast.error(errorMessage(error));
			return;
		}
		await invalidateAll();
		toast.success("Report updated.");
	};
	if (businesses.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-28 rounded-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 rounded-2xl" })]
	});
	if (businesses.error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: "rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm",
		children: errorMessage(businesses.error, "Business Hub admin data could not be loaded.")
	});
	const pendingBusinessCount = allBusiness.filter((item) => item.status === "pending_review").length;
	const pendingListingCount = (products.data ?? []).filter((item) => item.status === "pending_review").length;
	const pendingPaymentCount = (payments.data ?? []).filter((item) => item.status === "submitted").length;
	const pendingVerificationCount = verification.data?.length ?? 0;
	const pendingCampaignCount = (promotions.data ?? []).filter((item) => item.status === "pending_review").length;
	const openReportCount = reports.data?.length ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Businesses",
						value: allBusiness.length,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Submissions",
						value: pendingBusinessCount,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Listings",
						value: pendingListingCount,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Payments",
						value: pendingPaymentCount,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Verification",
						value: pendingVerificationCount,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCard, {
						title: "Reports",
						value: openReportCount,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				value: view,
				onValueChange: (value) => setView(value),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl bg-muted/70 p-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "submissions",
								className: "shrink-0 rounded-lg",
								children: ["Submissions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: pendingBusinessCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "listings",
								className: "shrink-0 rounded-lg",
								children: ["Listings ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: pendingListingCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "payments",
								className: "shrink-0 rounded-lg",
								children: ["Payments ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: pendingPaymentCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "verification",
								className: "shrink-0 rounded-lg",
								children: ["Verification ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: pendingVerificationCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "campaigns",
								className: "shrink-0 rounded-lg",
								children: ["Campaigns ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: pendingCampaignCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "reports",
								className: "shrink-0 rounded-lg",
								children: ["Reports ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountDot, { value: openReportCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "categories-plans",
								className: "shrink-0 rounded-lg",
								children: "Categories & plans"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "audit",
								className: "shrink-0 rounded-lg",
								children: "Audit history"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "submissions",
						className: "mt-4 space-y-3",
						children: allBusiness.filter((item) => [
							"pending_review",
							"changes_requested",
							"rejected",
							"suspended"
						].includes(item.status)).length ? allBusiness.filter((item) => [
							"pending_review",
							"changes_requested",
							"rejected",
							"suspended"
						].includes(item.status)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessReviewCard, {
							business: item,
							sellerName: ownerMap.get(item.owner_id) ?? item.owner_id,
							onDecision: (status, reason) => void submitBusinessDecision(item, status, reason)
						}, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-5 w-5" }),
							title: "No business reviews waiting",
							message: "New seller submissions appear here after they submit their draft."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "listings",
						className: "mt-4 space-y-3",
						children: products.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40 rounded-2xl" }) : (products.data ?? []).filter((item) => ["pending_review", "changes_requested"].includes(item.status)).length ? (products.data ?? []).filter((item) => ["pending_review", "changes_requested"].includes(item.status)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductReviewCard, {
							product: item,
							business: businessMap.get(item.business_id),
							sellerName: ownerMap.get(item.owner_id) ?? item.owner_id,
							onReview: async (status, reason) => {
								if (["changes_requested", "removed"].includes(status) && !reason.trim()) {
									toast.error("Explain the reason to the seller.");
									return;
								}
								const { error } = await businessDb.from("business_products").update({
									status,
									seller_feedback: status === "changes_requested" || status === "removed" ? reason.trim() : null
								}).eq("id", item.id);
								if (error) {
									toast.error(errorMessage(error));
									return;
								}
								await invalidateAll();
								toast.success(`Listing marked ${status.replaceAll("_", " ")}.`);
							}
						}, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-5 w-5" }),
							title: "No catalogue reviews waiting",
							message: "Submitted product and service listings appear here."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "payments",
						className: "mt-4 space-y-3",
						children: (payments.data ?? []).filter((payment) => payment.status === "submitted" || payment.status === "verified").length ? (payments.data ?? []).filter((payment) => payment.status === "submitted" || payment.status === "verified").map((payment) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentReviewCard, {
							payment,
							business: businessMap.get(payment.business_id),
							sellerName: ownerMap.get(payment.owner_id) ?? payment.owner_id,
							plans: plans.data ?? [],
							onAction: (status, reference, reason) => void markPayment(payment, status, reference, reason)
						}, payment.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-5 w-5" }),
							title: "No payment requests",
							message: "Seller-submitted manual payment requests will appear here."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "verification",
						className: "mt-4 space-y-3",
						children: verification.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-48 rounded-2xl" }) : (verification.data ?? []).length ? (verification.data ?? []).map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationReviewCard, {
							document: doc,
							business: businessMap.get(doc.business_id),
							sellerName: ownerMap.get(doc.owner_id) ?? doc.owner_id,
							onReview: (status, feedback, notes) => void reviewVerification(doc, status, feedback, notes)
						}, doc.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }),
							title: "No verification evidence waiting",
							message: "Private evidence remains separate from public business approval."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "campaigns",
						className: "mt-4 space-y-3",
						children: (promotions.data ?? []).filter((item) => item.status === "pending_payment" || item.status === "pending_review" || item.status === "active").length ? (promotions.data ?? []).filter((item) => item.status === "pending_payment" || item.status === "pending_review" || item.status === "active").map((campaign) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampaignReviewCard, {
							campaign,
							business: businessMap.get(campaign.business_id),
							onAction: (status, reason) => void actOnPromotion(campaign, status, reason)
						}, campaign.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5" }),
							title: "No campaigns to review",
							message: "Paid and Premium featured placements appear here for activation and expiration review."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "reports",
						className: "mt-4 space-y-3",
						children: (reports.data ?? []).length ? (reports.data ?? []).map((report) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportReviewCard, {
							report,
							business: report.business_id ? businessMap.get(report.business_id) : report.product_id ? businessMap.get((products.data ?? []).find((item) => item.id === report.product_id)?.business_id ?? "") : void 0,
							onAction: (status, notes) => void updateReport(report, status, notes)
						}, report.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-5 w-5" }),
							title: "No open reports",
							message: "Reports submitted by visitors appear here."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "categories-plans",
						className: "mt-4 grid gap-4 xl:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryManager, {
							categories: categories.data ?? [],
							loading: categories.isLoading,
							onChanged: invalidateAll
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromotionSettings, {
								settings: settings.data ?? {},
								loading: settings.isLoading,
								onChanged: invalidateAll
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanManager, {
								plans: plans.data ?? [],
								loading: plans.isLoading,
								onChanged: invalidateAll
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "audit",
						className: "mt-4",
						children: audit.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-60 rounded-2xl" }) : (audit.data ?? []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: (audit.data ?? []).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditCard, {
								entry,
								business: entry.business_id ? businessMap.get(entry.business_id) : void 0
							}, entry.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyAdmin, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-5 w-5" }),
							title: "No audit records yet",
							message: "Sensitive review, payment, promotion, verification, and plan changes are recorded here."
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Business approval, verification, plan entitlements, manual payment status, and paid placement are stored as separate records. This dashboard never grants itself administrative access; database policies check the CampOne site-admin role."
			})
		]
	});
	async function notifySeller(business, title, body) {
		try {
			const { error } = await supabase.from("notifications").insert({
				user_id: business.owner_id,
				university_id: business.university_id,
				title: `Business Hub: ${title}`,
				body
			});
			if (error) toast.error("Saved successfully, but the in-app notification could not be delivered.");
		} catch {
			toast.error("Saved successfully, but the in-app notification could not be delivered.");
		}
	}
}
function CountCard({ title, value, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex items-center justify-between p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-2xl font-semibold",
				children: value
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
				children: icon
			})]
		})
	});
}
function CountDot({ value }) {
	return value > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "ml-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] leading-none text-primary-foreground",
		children: value
	}) : null;
}
function relationName(relation) {
	return Array.isArray(relation) ? relation[0]?.name : relation?.name;
}
function BusinessReviewCard({ business, sellerName, onDecision }) {
	const [reason, setReason] = (0, import_react.useState)("");
	const image = publicBusinessImage(business.logo_path);
	const category = relationName(business.business_categories);
	const college = relationName(business.colleges);
	const university = relationName(business.universities);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 lg:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted",
						children: image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image,
							alt: "",
							className: "h-full w-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "h-6 w-6 text-muted-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold",
										children: business.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: business.status }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "rounded-full capitalize",
										children: business.business_type
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"Submitted by ",
									sellerName,
									" ·",
									" ",
									new Date(business.created_at).toLocaleDateString("en-IN")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground",
								children: business.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: category ?? ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									business.city,
									", ",
									business.state,
									college ? ` · ${college}` : "",
									university ? ` · ${university}` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-3 text-xs",
								children: [
									business.website_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: business.website_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "text-primary underline",
										children: "Website"
									}),
									business.whatsapp_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: business.whatsapp_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "text-primary underline",
										children: "WhatsApp"
									}),
									business.instagram_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: business.instagram_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "text-primary underline",
										children: "Instagram"
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full space-y-2 lg:w-72",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: reason,
						onChange: (event) => setReason(event.target.value),
						rows: 3,
						maxLength: 2e3,
						placeholder: "Seller feedback (required for changes, rejection, or suspension)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								className: "rounded-lg",
								onClick: () => onDecision("approved", reason),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1.5 h-3.5 w-3.5" }), "Approve"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-lg",
								onClick: () => onDecision("changes_requested", reason),
								children: "Request changes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								className: "rounded-lg",
								onClick: () => onDecision("rejected", reason),
								children: "Reject"
							}),
							business.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								className: "rounded-lg",
								onClick: () => onDecision("suspended", reason),
								children: "Suspend"
							}) : null,
							business.status === "suspended" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-lg",
								onClick: () => onDecision("approved", ""),
								children: "Restore"
							})
						]
					})]
				})]
			})
		})
	});
}
function ProductReviewCard({ product, business, sellerName, onReview }) {
	const [reason, setReason] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-semibold",
									children: product.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: product.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									className: "rounded-full capitalize",
									children: product.listing_type
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								business?.name ?? "Business",
								" · ",
								sellerName,
								" · ",
								formatRupees(product.price_minor)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground",
							children: product.description
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full space-y-2 md:max-w-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: reason,
						onChange: (event) => setReason(event.target.value),
						rows: 2,
						placeholder: "Reason for requesting changes or removing a listing"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "rounded-lg",
								onClick: () => onReview("published", ""),
								children: "Approve listing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-lg",
								onClick: () => onReview("changes_requested", reason),
								children: "Request changes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								className: "rounded-lg",
								onClick: () => onReview("removed", reason),
								children: "Remove"
							})
						]
					})]
				})]
			})
		})
	});
}
function PaymentReviewCard({ payment, business, sellerName, plans, onAction }) {
	const [reference, setReference] = (0, import_react.useState)(payment.confirmed_reference ?? payment.claimed_reference ?? "");
	const [reason, setReason] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const plan = plans.find((item) => item.id === payment.plan_id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-semibold",
							children: business?.name ?? "Business"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: payment.status })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							sellerName,
							" ·",
							" ",
							payment.plan_id ? plan?.name ?? "Plan payment" : "Promotion campaign",
							" ·",
							" ",
							formatRupees(payment.amount_minor)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							"Seller reference: ",
							payment.claimed_reference || "Not provided",
							" · Submitted",
							" ",
							new Date(payment.created_at).toLocaleString("en-IN")
						]
					}),
					payment.confirmed_reference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: ["Confirmed reference: ", payment.confirmed_reference]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full space-y-2 lg:max-w-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: reference,
							onChange: (event) => setReference(event.target.value),
							maxLength: 200,
							placeholder: "Reference checked against payment evidence",
							disabled: payment.status === "verified"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: reason,
							onChange: (event) => setReason(event.target.value),
							rows: 2,
							placeholder: "Reason for failure or refund"
						}),
						payment.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "rounded-lg",
								onClick: () => {
									setBusy(true);
									onAction("verified", reference, "");
									setBusy(false);
								},
								disabled: busy,
								children: "Verify payment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								className: "rounded-lg",
								onClick: () => onAction("failed", reference, reason),
								children: "Mark failed"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "destructive",
							className: "rounded-lg",
							onClick: () => onAction("refunded", reference, reason),
							children: "Record refund"
						})
					]
				})]
			})
		})
	});
}
function VerificationReviewCard({ document, business, sellerName, onReview }) {
	const [feedback, setFeedback] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [signedUrl, setSignedUrl] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const openDocument = async () => {
		setLoading(true);
		const { data, error } = await businessDb.storage.from(BUSINESS_VERIFICATION_BUCKET).createSignedUrl(document.storage_path, 60);
		setLoading(false);
		if (error) {
			toast.error(errorMessage(error, "Private document could not be opened."));
			return;
		}
		setSignedUrl(data.signedUrl);
		window.open(data.signedUrl, "_blank", "noopener,noreferrer");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 xl:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-semibold",
								children: business?.name ?? "Business"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: document.verification_type })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								sellerName,
								" · ",
								document.verification_type.replaceAll("_", " "),
								" · submitted",
								" ",
								new Date(document.created_at).toLocaleDateString("en-IN")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-lg",
								onClick: () => void openDocument(),
								disabled: loading,
								children: [loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-1.5 h-3.5 w-3.5 animate-spin" }), "Open private file"]
							}), signedUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: signedUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-xs text-primary underline",
								children: "Open signed link"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: "The signed link expires after one minute. Do not copy it into public content."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid w-full gap-2 md:grid-cols-2 xl:max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: feedback,
							onChange: (event) => setFeedback(event.target.value),
							rows: 3,
							placeholder: "Seller-facing explanation (required on rejection)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: notes,
							onChange: (event) => setNotes(event.target.value),
							rows: 3,
							placeholder: "Private reviewer notes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "rounded-lg",
								onClick: () => onReview("verified", "", notes),
								children: "Verify this evidence"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								className: "rounded-lg",
								onClick: () => onReview("rejected", feedback, notes),
								children: "Reject"
							})]
						})
					]
				})]
			})
		})
	});
}
function CampaignReviewCard({ campaign, business, onAction }) {
	const [reason, setReason] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-semibold",
							children: business?.name ?? "Business"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: campaign.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "rounded-full",
							children: campaign.is_plan_benefit ? "Premium benefit" : "Paid campaign"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						formatRupees(campaign.price_minor),
						" · submitted",
						" ",
						new Date(campaign.created_at).toLocaleDateString("en-IN")
					]
				}),
				campaign.status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: [
						campaign.starts_at ? new Date(campaign.starts_at).toLocaleString("en-IN") : "",
						" –",
						" ",
						campaign.ends_at ? new Date(campaign.ends_at).toLocaleString("en-IN") : ""
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row lg:max-w-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: reason,
					onChange: (event) => setReason(event.target.value),
					maxLength: 2e3,
					placeholder: "Reason if cancelling"
				}), campaign.status === "pending_review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					className: "rounded-lg",
					onClick: () => onAction("active", ""),
					children: "Approve placement"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "destructive",
					className: "rounded-lg",
					onClick: () => onAction("cancelled", reason),
					children: "Cancel"
				})] }) : campaign.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "destructive",
					className: "rounded-lg",
					onClick: () => onAction("cancelled", reason),
					children: "End campaign"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "secondary",
					className: "self-center rounded-full",
					children: "Payment pending"
				})]
			})]
		})
	});
}
function ReportReviewCard({ report, business, onAction }) {
	const [notes, setNotes] = (0, import_react.useState)(report.resolution_notes ?? "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-semibold",
								children: business?.name ?? "Reported listing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: report.status }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "rounded-full capitalize",
								children: report.reason
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							"Reported ",
							new Date(report.created_at).toLocaleString("en-IN"),
							report.reporter_id ? ` · User ${report.reporter_id}` : " · Anonymous report"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground",
						children: report.description
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full space-y-2 lg:max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: notes,
					onChange: (event) => setNotes(event.target.value),
					rows: 2,
					placeholder: "Resolution notes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							className: "rounded-lg",
							onClick: () => onAction("reviewing", notes),
							children: "Mark reviewing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "rounded-lg",
							onClick: () => onAction("resolved", notes),
							children: "Resolve"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "destructive",
							className: "rounded-lg",
							onClick: () => onAction("dismissed", notes),
							children: "Dismiss"
						})
					]
				})]
			})]
		})
	});
}
function CategoryManager({ categories, loading, onChanged }) {
	const [name, setName] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const save = async () => {
		const trimmed = name.trim();
		if (trimmed.length < 2) {
			toast.error("Category name must contain at least two characters.");
			return;
		}
		const slug = trimmed.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
		setBusy(true);
		const { error } = await businessDb.from("business_categories").insert({
			name: trimmed,
			slug,
			sort_order: categories.length * 10
		});
		setBusy(false);
		if (error) {
			toast.error(errorMessage(error));
			return;
		}
		setName("");
		await onChanged();
		toast.success("Category added.");
	};
	const change = async (category) => {
		const { error } = await businessDb.from("business_categories").update({ is_active: !category.is_active }).eq("id", category.id);
		if (error) {
			toast.error(errorMessage(error));
			return;
		}
		await onChanged();
		toast.success(category.is_active ? "Category hidden from public filters." : "Category made available.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "rounded-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-lg",
			children: "Business categories"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Categories are stored in the database and can be changed without a frontend release." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: name,
				onChange: (event) => setName(event.target.value),
				maxLength: 60,
				placeholder: "New category"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "shrink-0 rounded-xl",
				onClick: () => void save(),
				disabled: busy,
				children: "Add"
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-4 h-40" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-2",
			children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: category.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: ["/", category.slug]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: category.is_active ? "outline" : "secondary",
					className: "rounded-lg",
					onClick: () => void change(category),
					children: category.is_active ? "Hide" : "Restore"
				})]
			}, category.id))
		})] })]
	});
}
function PromotionSettings({ settings, loading, onChanged }) {
	const [price, setPrice] = (0, import_react.useState)("");
	const [days, setDays] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const save = async () => {
		const priceMinor = Math.round(Number(price) * 100);
		const duration = Number(days);
		if (!Number.isFinite(priceMinor) || priceMinor < 9900 || !Number.isInteger(duration) || duration < 1 || duration > 31) {
			toast.error("Enter a campaign price of at least ₹99 and a duration from 1 to 31 days.");
			return;
		}
		setBusy(true);
		const updates = await Promise.all([businessDb.from("business_settings").update({ value: priceMinor }).eq("key", "promotion_price_minor"), businessDb.from("business_settings").update({ value: duration }).eq("key", "promotion_duration_days")]);
		setBusy(false);
		const error = updates.find((result) => result.error)?.error;
		if (error) {
			toast.error(errorMessage(error));
			return;
		}
		await onChanged();
		toast.success("Promotion pricing updated.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "rounded-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-lg",
			children: "Promotion terms"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Changing these values affects new campaigns. Existing campaign terms remain recorded." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "space-y-1.5 text-sm font-medium",
				children: ["Campaign price (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: "number",
					min: "99",
					step: "1",
					value: price || (settings.promotion_price_minor ? String(settings.promotion_price_minor / 100) : "199"),
					onChange: (event) => setPrice(event.target.value),
					disabled: loading
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "space-y-1.5 text-sm font-medium",
				children: ["Duration (days)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: "number",
					min: "1",
					max: "31",
					value: days || String(settings.promotion_duration_days || 7),
					onChange: (event) => setDays(event.target.value),
					disabled: loading
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4 rounded-xl",
			disabled: busy || loading,
			onClick: () => void save(),
			children: busy ? "Saving..." : "Save terms"
		})] })]
	});
}
function PlanManager({ plans, loading, onChanged }) {
	const [values, setValues] = (0, import_react.useState)({});
	const [busyId, setBusyId] = (0, import_react.useState)("");
	const updateField = (plan, field, value) => setValues((current) => ({
		...current,
		[plan.id]: {
			...current[plan.id] ?? {
				price: String(plan.price_monthly_minor / 100),
				listings: String(plan.active_listing_limit),
				gallery: String(plan.gallery_image_limit),
				placements: String(plan.featured_placements_per_month),
				days: String(plan.featured_duration_days)
			},
			[field]: value
		}
	}));
	const save = async (plan) => {
		const fields = values[plan.id] ?? {
			price: String(plan.price_monthly_minor / 100),
			listings: String(plan.active_listing_limit),
			gallery: String(plan.gallery_image_limit),
			placements: String(plan.featured_placements_per_month),
			days: String(plan.featured_duration_days)
		};
		const payload = {
			price_monthly_minor: Math.round(Number(fields.price) * 100),
			active_listing_limit: Number(fields.listings),
			gallery_image_limit: Number(fields.gallery),
			featured_placements_per_month: Number(fields.placements),
			featured_duration_days: Number(fields.days)
		};
		if (!Number.isInteger(payload.price_monthly_minor) || payload.price_monthly_minor < 0 || !Number.isInteger(payload.active_listing_limit) || payload.active_listing_limit < 1 || !Number.isInteger(payload.gallery_image_limit) || payload.gallery_image_limit < 1 || payload.gallery_image_limit > 20 || !Number.isInteger(payload.featured_placements_per_month) || payload.featured_placements_per_month < 0 || payload.featured_placements_per_month > 10 || !Number.isInteger(payload.featured_duration_days) || payload.featured_duration_days < 0 || payload.featured_duration_days > 31) {
			toast.error("Review the plan price and entitlement limits.");
			return;
		}
		setBusyId(plan.id);
		const { error } = await businessDb.from("business_plans").update(payload).eq("id", plan.id);
		setBusyId("");
		if (error) {
			toast.error(errorMessage(error));
			return;
		}
		await onChanged();
		toast.success(`${plan.name} plan updated.`);
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-32" })]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "rounded-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "font-display text-lg",
			children: "Plans & entitlements"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Price is in INR/month. Changes apply at the database layer." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "space-y-4",
			children: plans.map((plan) => {
				const current = values[plan.id] ?? {
					price: String(plan.price_monthly_minor / 100),
					listings: String(plan.active_listing_limit),
					gallery: String(plan.gallery_image_limit),
					placements: String(plan.featured_placements_per_month),
					days: String(plan.featured_duration_days)
				};
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: plan.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: plan.code
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminStatus, { status: plan.is_active ? "active" : "inactive" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
									label: "Monthly price (₹)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: "0",
										step: "1",
										value: current.price,
										onChange: (event) => updateField(plan, "price", event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
									label: "Active listings",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: "1",
										value: current.listings,
										onChange: (event) => updateField(plan, "listings", event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
									label: "Images per listing",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: "1",
										max: "20",
										value: current.gallery,
										onChange: (event) => updateField(plan, "gallery", event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
									label: "Placements per term",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: "0",
										max: "10",
										value: current.placements,
										onChange: (event) => updateField(plan, "placements", event.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminField, {
									label: "Placement duration (days)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: "0",
										max: "31",
										value: current.days,
										onChange: (event) => updateField(plan, "days", event.target.value)
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "mt-3 rounded-lg",
							disabled: busyId === plan.id,
							onClick: () => void save(plan),
							children: busyId === plan.id ? "Saving..." : "Save plan"
						})
					]
				}, plan.id);
			})
		})]
	});
}
function AuditCard({ entry, business }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-medium",
					children: [
						entry.action.replaceAll("_", " "),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-normal text-muted-foreground",
							children: ["· ", entry.target_type]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: [
						business?.name ?? (entry.business_id ? "Business" : "Business Hub settings"),
						" · actor",
						" ",
						entry.actor_id ?? "system",
						" · ",
						new Date(entry.created_at).toLocaleString("en-IN")
					]
				}),
				entry.previous_status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: [
						entry.previous_status,
						" → ",
						entry.new_status
					]
				}),
				entry.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: entry.reason
				})
			] }), entry.metadata && Object.keys(entry.metadata).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "max-w-full overflow-auto rounded-lg bg-muted/50 p-2 text-[10px] text-muted-foreground",
				children: JSON.stringify(entry.metadata, null, 2)
			})]
		})
	});
}
function AdminStatus({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: [
			"approved",
			"verified",
			"published",
			"active",
			"resolved"
		].includes(status) ? "default" : [
			"rejected",
			"failed",
			"suspended",
			"removed",
			"refunded",
			"dismissed"
		].includes(status) ? "destructive" : "secondary",
		className: "rounded-full capitalize",
		children: status.replaceAll("_", " ")
	});
}
function EmptyAdmin({ icon, title, message }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-5 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-display font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-md text-sm text-muted-foreground",
				children: message
			})
		]
	});
}
function AdminField({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block space-y-1.5 text-xs font-medium text-muted-foreground",
		children: [label, children]
	});
}
function statusNotification(status) {
	return `Your business review status is now ${status.replaceAll("_", " ")}. Open My Business for details.`;
}
function AdminV2() {
	const { data: profileData, isLoading } = useProfile();
	const isSiteAdmin = profileData?.roles.includes("admin") ?? false;
	const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
	const canUseMetadata = isSiteAdmin || isCollegeAdmin;
	const { activeMainTab, activeMetadataTab, setMainTab, setMetadataTab } = useAdminNavigationStore();
	(0, import_react.useEffect)(() => {
		if (isCollegeAdmin && !isSiteAdmin && activeMetadataTab === "universities") setMetadataTab("departments");
	}, [
		activeMetadataTab,
		isCollegeAdmin,
		isSiteAdmin,
		setMetadataTab
	]);
	(0, import_react.useEffect)(() => {
		if (!isSiteAdmin && activeMainTab === "business-hub") setMainTab("dashboard");
	}, [
		activeMainTab,
		isSiteAdmin,
		setMainTab
	]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Admin",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-muted-foreground",
			children: "Checking access..."
		})
	});
	if (!profileData?.isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Admin",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-muted-foreground",
			children: "You do not have admin access."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Admin",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				value: activeMainTab,
				onValueChange: setMainTab,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "dashboard",
							children: "Dashboard"
						}),
						canUseMetadata && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "metadata",
							children: "Metadata"
						}),
						(isSiteAdmin || isCollegeAdmin) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "roles",
							children: "Roles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "links",
							children: "Institution Links"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "moderation",
							children: "Moderation"
						}),
						isSiteAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "business-hub",
							children: "Business Hub"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "dashboard",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "metadata",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
							value: activeMetadataTab,
							onValueChange: setMetadataTab,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
									isSiteAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "universities",
										children: "Universities"
									}),
									isSiteAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "colleges",
										children: "Colleges"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "departments",
										children: "Departments"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "semesters",
										children: "Semesters"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "subjects",
										children: "Subjects"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "students",
										children: "Students"
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "universities",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Universities, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "colleges",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Colleges, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "departments",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Departments, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "semesters",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Semesters, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "subjects",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Subjects, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "students",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Students, {})
								})
							]
						})
					}),
					(isSiteAdmin || isCollegeAdmin) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "roles",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Roles, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "links",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstitutionLinks, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "moderation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moderation, {})
					}),
					isSiteAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "business-hub",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessHubAdmin, {})
					})
				]
			})
		})
	});
}
//#endregion
export { AdminV2 as component };
