import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { E as Search, W as LoaderCircle, bt as Download, ct as FolderOpen, ht as Eye, l as Upload, p as Trash2, t as X, ut as FileText } from "../_libs/lucide-react.mjs";
import { v as useProfile } from "./command-aCykkyjh.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { t as Label } from "./label-BeT0bXvu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/documents-BHqO_eo8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FONT_STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=DM+Sans:wght@400;500;600&display=swap');
.docs-page{font-family:'DM Sans',sans-serif}
.docs-page .docs-title{font-family:'Sora',sans-serif}
`;
var DOCUMENT_TYPES = [
	"Marksheet",
	"Certificate",
	"Admit Card",
	"Resume",
	"ID Card",
	"Other"
];
function DocumentsPage() {
	const { data: profileData, isLoading: profileLoading } = useProfile();
	const queryClient = useQueryClient();
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [documentType, setDocumentType] = (0, import_react.useState)("Marksheet");
	const [otherDocumentType, setOtherDocumentType] = (0, import_react.useState)("");
	const [file, setFile] = (0, import_react.useState)(null);
	const [showUpload, setShowUpload] = (0, import_react.useState)(false);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [preview, setPreview] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!preview) return;
		const onKey = (e) => {
			if (e.key === "Escape") setPreview(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [preview]);
	const userId = profileData?.profile?.user_id ?? null;
	const documentsQuery = useQuery({
		queryKey: ["student-documents", userId],
		enabled: !!userId,
		queryFn: async () => {
			if (!userId) throw new Error("User profile not found.");
			const { data, error } = await supabase.from("student_documents").select(`
            id,
            user_id,
            document_type,
            title,
            file_name,
            file_path,
            file_size,
            mime_type,
            created_at
          `).eq("user_id", userId).order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	async function handleUpload() {
		if (!userId) {
			alert("User profile not found. Please log out and log in again.");
			return;
		}
		if (!file) {
			alert("Please select a file.");
			return;
		}
		const selectedDocumentType = documentType === "Other" ? otherDocumentType.trim() : documentType;
		if (!selectedDocumentType) {
			alert("Please specify the document type.");
			return;
		}
		if (file.size > 10 * 1024 * 1024) {
			alert("File size must be less than 10 MB.");
			return;
		}
		if (![
			"application/pdf",
			"image/jpeg",
			"image/png",
			"image/webp"
		].includes(file.type)) {
			alert("Only PDF, JPG, PNG and WEBP files are allowed.");
			return;
		}
		setUploading(true);
		try {
			const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();
			const folderName = selectedDocumentType.toLowerCase().replace(/\s+/g, "-");
			const filePath = `${userId}/${folderName}/${crypto.randomUUID()}-${safeName}`;
			const { error: uploadError } = await supabase.storage.from("student-documents").upload(filePath, file, {
				cacheControl: "3600",
				upsert: false,
				contentType: file.type
			});
			if (uploadError) throw uploadError;
			const { error: insertError } = await supabase.from("student_documents").insert({
				user_id: userId,
				document_type: selectedDocumentType,
				title: selectedDocumentType,
				file_name: file.name,
				file_path: filePath,
				file_size: file.size,
				mime_type: file.type
			});
			if (insertError) {
				await supabase.storage.from("student-documents").remove([filePath]);
				throw insertError;
			}
			setOtherDocumentType("");
			setFile(null);
			setShowUpload(false);
			const fileInput = document.getElementById("document-file");
			if (fileInput) fileInput.value = "";
			await queryClient.invalidateQueries({ queryKey: ["student-documents"] });
			alert("Document uploaded successfully.");
		} catch (error) {
			console.error("Document upload error:", error);
			alert(error?.message || "Failed to upload document. Please try again.");
		} finally {
			setUploading(false);
		}
	}
	async function viewDocument(item) {
		try {
			const { data, error } = await supabase.storage.from("student-documents").createSignedUrl(item.file_path, 300);
			if (error) throw error;
			if (!data?.signedUrl) throw new Error("Could not create document URL.");
			setPreview({
				item,
				url: data.signedUrl
			});
		} catch (error) {
			console.error(error);
			alert(error?.message || "Unable to open this document.");
		}
	}
	async function downloadDocument(document) {
		try {
			const { data, error } = await supabase.storage.from("student-documents").createSignedUrl(document.file_path, 300, { download: document.file_name });
			if (error) throw error;
			if (!data?.signedUrl) throw new Error("Could not create download URL.");
			window.open(data.signedUrl, "_blank", "noopener,noreferrer");
		} catch (error) {
			console.error(error);
			alert(error?.message || "Unable to download this document.");
		}
	}
	async function deleteDocument(item) {
		if (!userId) {
			alert("User profile not found.");
			return false;
		}
		if (!window.confirm(`Are you sure you want to delete "${item.title}"?`)) return false;
		try {
			const { error: storageError } = await supabase.storage.from("student-documents").remove([item.file_path]);
			if (storageError) throw storageError;
			const { error: databaseError } = await supabase.from("student_documents").delete().eq("id", item.id).eq("user_id", userId);
			if (databaseError) throw databaseError;
			await queryClient.invalidateQueries({ queryKey: ["student-documents"] });
			return true;
		} catch (error) {
			console.error("Delete document error:", error);
			alert(error?.message || "Failed to delete document.");
			return false;
		}
	}
	function formatFileSize(bytes) {
		if (!bytes) return "Unknown size";
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}
	function formatDate(value) {
		return new Date(value).toLocaleDateString("en-IN", {
			day: "numeric",
			month: "short",
			year: "numeric"
		});
	}
	function formatType(mime) {
		if (!mime) return "File";
		return (mime.split("/")[1] ?? "File").toUpperCase();
	}
	const documents = documentsQuery.data ?? [];
	const uploadedTypes = Array.from(new Set(documents.map((d) => d.document_type)));
	const visibleDocuments = documents.filter((d) => {
		const matchesFilter = filter === "All" || d.document_type === filter;
		const q = search.trim().toLowerCase();
		const matchesSearch = !q || d.title.toLowerCase().includes(q) || d.file_name.toLowerCase().includes(q) || d.document_type.toLowerCase().includes(q);
		return matchesFilter && matchesSearch;
	});
	const chipClass = (active) => `h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${active ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted"}`;
	const iconTile = "flex shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary";
	if (profileLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONT_STYLE }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "docs-page flex min-h-[400px] items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-primary" })
	})] });
	if (!userId) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONT_STYLE }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "docs-page p-4 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border bg-card p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mx-auto mb-3 h-10 w-10 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "docs-title text-lg font-semibold",
					children: "Profile not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "We couldn't find your CampOne profile. Please log out and log in again."
				})
			]
		})
	})] });
	const hasDocuments = documents.length > 0;
	const panelOpen = showUpload || !hasDocuments;
	const uploadPanel = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `${iconTile} h-10 w-10`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "docs-title text-lg font-semibold",
						children: "Upload document"
					})]
				}), hasDocuments && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					className: "h-11 w-11 rounded-xl",
					"aria-label": "Close upload",
					onClick: () => setShowUpload(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "text-sm text-muted-foreground",
				children: "Document type"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap",
				children: DOCUMENT_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": documentType === type,
					className: chipClass(documentType === type),
					onClick: () => setDocumentType(type),
					children: type
				}, type))
			}),
			documentType === "Other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-sm text-muted-foreground",
					children: "Specify document type"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "mt-2 h-11 rounded-xl",
					value: otherDocumentType,
					onChange: (e) => setOtherDocumentType(e.target.value),
					placeholder: "Example: Internship Certificate"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: "document-file",
				onDragOver: (e) => {
					e.preventDefault();
					setDragging(true);
				},
				onDragLeave: () => setDragging(false),
				onDrop: (e) => {
					e.preventDefault();
					setDragging(false);
					setFile(e.dataTransfer.files?.[0] ?? null);
				},
				className: `mt-5 flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${dragging ? "border-primary bg-primary/10" : "border-border bg-muted/40 hover:border-primary"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `${iconTile} h-12 w-12`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-6 w-6" })
					}),
					file ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "max-w-full truncate font-medium",
						children: file.name
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium",
						children: [
							"Drag & drop your file here, or",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary underline",
								children: "browse"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "PDF, JPG, PNG or WEBP • Maximum 10 MB"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "document-file",
						className: "sr-only",
						type: "file",
						accept: ".pdf,.jpg,.jpeg,.png,.webp",
						onChange: (e) => setFile(e.target.files?.[0] ?? null)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-5 h-12 w-full rounded-xl font-semibold sm:w-auto sm:px-8",
				onClick: handleUpload,
				disabled: uploading,
				children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }), "Uploading..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 h-4 w-4" }), "Upload Document"] })
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONT_STYLE }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "docs-page mx-auto w-full max-w-5xl space-y-5 p-4 sm:p-6 md:space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "docs-title text-3xl font-bold tracking-tight",
						children: "My Documents"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: "Securely store and manage your marksheets, certificates and academic documents."
					})] }), hasDocuments && !showUpload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "h-12 w-full rounded-xl px-6 font-semibold sm:w-auto",
						onClick: () => setShowUpload(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 h-4 w-4" }), "Upload document"]
					})]
				}),
				!documentsQuery.isLoading && !documentsQuery.error && !hasDocuments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `${iconTile} mx-auto mb-5 h-20 w-20 rounded-3xl`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "h-9 w-9" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "docs-title text-2xl font-semibold",
							children: "No documents yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-2 max-w-sm text-muted-foreground",
							children: "Upload your first marksheet or certificate and keep it safe and ready to download anytime."
						})
					]
				}),
				panelOpen && uploadPanel,
				hasDocuments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 md:flex md:items-center md:gap-3 md:space-y-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative md:flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "search",
							"aria-label": "Search documents",
							placeholder: "Search documents",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							className: "h-11 rounded-xl pl-9"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0",
						children: ["All", ...uploadedTypes].map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": filter === type,
							className: chipClass(filter === type),
							onClick: () => setFilter(type),
							children: type
						}, type))
					})]
				}),
				uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-primary bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: "Uploading…"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-muted-foreground",
							children: file?.name
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-2 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-3/5 animate-pulse rounded-full bg-primary" })
					})]
				}),
				documentsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center py-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
				}) : documentsQuery.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-destructive/40 bg-destructive/10 p-5 text-sm text-destructive",
					children: [
						"Failed to load documents:",
						" ",
						documentsQuery.error.message
					]
				}) : hasDocuments ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "overflow-hidden rounded-2xl border bg-card",
					children: [visibleDocuments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "p-8 text-center text-sm text-muted-foreground",
						children: "No documents match your search."
					}), visibleDocuments.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-4 border-b p-4 last:border-b-0 md:flex-row md:items-center md:px-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 flex-1 items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `${iconTile} h-12 w-12`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-6 w-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "docs-title truncate font-semibold",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: item.file_name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground md:hidden",
											children: [
												formatFileSize(item.file_size),
												" • ",
												formatDate(item.created_at)
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden w-28 text-sm text-muted-foreground md:block",
								children: formatFileSize(item.file_size)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden w-28 text-sm text-muted-foreground md:block",
								children: formatDate(item.created_at)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										"aria-label": "View",
										className: "h-11 flex-1 rounded-xl md:w-11 md:flex-none md:px-0",
										onClick: () => viewDocument(item),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 md:sr-only",
											children: "View"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										"aria-label": "Download",
										className: "h-11 flex-1 rounded-xl md:w-11 md:flex-none md:px-0",
										onClick: () => downloadDocument(item),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 md:sr-only",
											children: "Save"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										"aria-label": "Delete",
										className: "h-11 w-11 rounded-xl border-destructive/40 px-0 text-destructive hover:bg-destructive/10 hover:text-destructive",
										onClick: () => deleteDocument(item),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})
								]
							})
						]
					}, item.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowUpload(true),
					onDragOver: (e) => e.preventDefault(),
					onDrop: (e) => {
						e.preventDefault();
						setFile(e.dataTransfer.files?.[0] ?? null);
						setShowUpload(true);
					},
					className: "w-full rounded-2xl border-2 border-dashed bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:border-primary",
					children: "Drop files here to upload • PDF, JPG, PNG or WEBP • up to 10 MB"
				})] }) : null
			]
		}),
		preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "docs-page fixed inset-0 z-50 flex items-stretch justify-center bg-black/70 sm:items-center sm:p-6",
			onClick: () => setPreview(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": preview.item.title,
				onClick: (e) => e.stopPropagation(),
				className: "flex h-full w-full max-w-4xl flex-col overflow-hidden border bg-card text-card-foreground shadow-2xl sm:h-auto sm:max-h-full sm:rounded-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b px-5 py-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "docs-title truncate text-lg font-semibold",
						children: preview.item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						className: "h-11 w-11 shrink-0 rounded-xl",
						"aria-label": "Close preview",
						onClick: () => setPreview(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col overflow-y-auto md:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-h-[260px] flex-[1.5] items-center justify-center bg-muted/50 p-4 md:p-7",
						children: preview.item.mime_type?.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: preview.url,
							alt: preview.item.file_name,
							className: "max-h-[60vh] max-w-full rounded-lg object-contain"
						}) : preview.item.mime_type === "application/pdf" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							src: preview.url,
							title: preview.item.file_name,
							className: "h-[60vh] w-full rounded-lg bg-white"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-16 w-16 text-muted-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-5 p-5 sm:p-6 md:w-80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground",
								children: preview.item.document_type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "File name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 break-words",
								children: preview.item.file_name
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: formatFileSize(preview.item.file_size)
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Format"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: formatType(preview.item.mime_type)
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Uploaded"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: formatDate(preview.item.created_at)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto flex flex-col gap-3 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "h-12 rounded-xl font-semibold",
									onClick: () => downloadDocument(preview.item),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), "Download"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "h-12 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive",
									onClick: async () => {
										if (await deleteDocument(preview.item)) setPreview(null);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), "Delete document"]
								})]
							})
						]
					})]
				})]
			})
		})
	] });
}
//#endregion
export { DocumentsPage as component };
