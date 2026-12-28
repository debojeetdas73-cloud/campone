import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";

import {
    FileText,
    Upload,
    Download,
    Eye,
    Trash2,
    Loader2,
    FolderOpen,
    Search,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Fonts only (colors come from your theme tokens, so light/dark just works)
const FONT_STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=DM+Sans:wght@400;500;600&display=swap');
.docs-page{font-family:'DM Sans',sans-serif}
.docs-page .docs-title{font-family:'Sora',sans-serif}
`;

const DOCUMENT_TYPES = [
    "Marksheet",
    "Certificate",
    "Admit Card",
    "Resume",
    "ID Card",
    "Other",
];

export const Route = createFileRoute("/_authenticated/documents")({
    component: DocumentsPage,
});

type DocumentItem = {
    id: string;
    user_id: string;
    document_type: string;
    title: string;
    file_name: string;
    file_path: string;
    file_size: number | null;
    mime_type: string | null;
    created_at: string;
};

function DocumentsPage() {
    const { data: profileData, isLoading: profileLoading } = useProfile();

    const queryClient = useQueryClient();

    const [uploading, setUploading] = useState(false);
    const [documentType, setDocumentType] = useState("Marksheet");
    const [otherDocumentType, setOtherDocumentType] = useState("");
    const [file, setFile] = useState<File | null>(null);

    // UI state (design only)
    const [showUpload, setShowUpload] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [preview, setPreview] = useState<{
        item: DocumentItem;
        url: string;
    } | null>(null);

    // Close preview with the Escape key
    useEffect(() => {
        if (!preview) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setPreview(null);
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [preview]);

    /*
     * Your useProfile() returns:
     *
     * {
     *   profile: Profile | null,
     *   university: ...,
     *   college: ...,
    *   department: ...
     * }
     *
     * So we use profileData.profile.user_id
     */

    const userId = profileData?.profile?.user_id ?? null;

    // --------------------------------------------------
    // Load student's documents
    // --------------------------------------------------

    const documentsQuery = useQuery({
        queryKey: ["student-documents", userId],

        enabled: !!userId,

        queryFn: async () => {
            if (!userId) {
                throw new Error("User profile not found.");
            }

            const { data, error } = await supabase
                .from("student_documents")
                .select(
                    `
            id,
            user_id,
            document_type,
            title,
            file_name,
            file_path,
            file_size,
            mime_type,
            created_at
          `,
                )
                .eq("user_id", userId)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            return (data ?? []) as DocumentItem[];
        },
    });

    // --------------------------------------------------
    // Upload document
    // --------------------------------------------------

    async function handleUpload() {
        if (!userId) {
            alert("User profile not found. Please log out and log in again.");
            return;
        }

        if (!file) {
            alert("Please select a file.");
            return;
        }

        const selectedDocumentType =
            documentType === "Other" ? otherDocumentType.trim() : documentType;

        if (!selectedDocumentType) {
            alert("Please specify the document type.");
            return;
        }

        // Maximum 10 MB
        const maxSize = 10 * 1024 * 1024;

        if (file.size > maxSize) {
            alert("File size must be less than 10 MB.");
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Only PDF, JPG, PNG and WEBP files are allowed.");
            return;
        }

        setUploading(true);

        try {
            // Clean filename
            const safeName = file.name
                .replace(/[^a-zA-Z0-9._-]/g, "_")
                .toLowerCase();

            // Example:
            //
            // USER_ID/marksheet/random-file-name.pdf
            //
            const folderName = selectedDocumentType
                .toLowerCase()
                .replace(/\s+/g, "-");

            const filePath = `${userId}/${folderName}/${crypto.randomUUID()}-${safeName}`;

            // ----------------------------------------------
            // Upload actual file to Supabase Storage
            // ----------------------------------------------

            const { error: uploadError } = await supabase.storage
                .from("student-documents")
                .upload(filePath, file, {
                    cacheControl: "3600",
                    upsert: false,
                    contentType: file.type,
                });

            if (uploadError) {
                throw uploadError;
            }

            // ----------------------------------------------
            // Save file information in database
            // ----------------------------------------------

            const { error: insertError } = await supabase
                .from("student_documents")
                .insert({
                    user_id: userId,
                    document_type: selectedDocumentType,
                    title: selectedDocumentType,
                    file_name: file.name,
                    file_path: filePath,
                    file_size: file.size,
                    mime_type: file.type,
                });

            // If database insert fails, remove uploaded file
            if (insertError) {
                await supabase.storage
                    .from("student-documents")
                    .remove([filePath]);

                throw insertError;
            }

            // Reset form
            setOtherDocumentType("");
            setFile(null);
            setShowUpload(false);

            const fileInput = document.getElementById(
                "document-file",
            ) as HTMLInputElement | null;

            if (fileInput) {
                fileInput.value = "";
            }

            // Refresh documents
            await queryClient.invalidateQueries({
                queryKey: ["student-documents"],
            });

            alert("Document uploaded successfully.");
        } catch (error: any) {
            console.error("Document upload error:", error);

            alert(
                error?.message ||
                "Failed to upload document. Please try again.",
            );
        } finally {
            setUploading(false);
        }
    }

    // --------------------------------------------------
    // View document (opens the preview popup)
    // --------------------------------------------------

    async function viewDocument(item: DocumentItem) {
        try {
            const { data, error } = await supabase.storage
                .from("student-documents")
                .createSignedUrl(item.file_path, 300);

            if (error) {
                throw error;
            }

            if (!data?.signedUrl) {
                throw new Error("Could not create document URL.");
            }

            setPreview({ item, url: data.signedUrl });
        } catch (error: any) {
            console.error(error);

            alert(
                error?.message ||
                "Unable to open this document.",
            );
        }
    }

    // --------------------------------------------------
    // Download document
    // --------------------------------------------------

    async function downloadDocument(document: DocumentItem) {
        try {
            const { data, error } = await supabase.storage
                .from("student-documents")
                .createSignedUrl(document.file_path, 300, {
                    download: document.file_name,
                });

            if (error) {
                throw error;
            }

            if (!data?.signedUrl) {
                throw new Error("Could not create download URL.");
            }

            window.open(
                data.signedUrl,
                "_blank",
                "noopener,noreferrer",
            );
        } catch (error: any) {
            console.error(error);

            alert(
                error?.message ||
                "Unable to download this document.",
            );
        }
    }

    // --------------------------------------------------
    // Delete document
    // --------------------------------------------------

    async function deleteDocument(item: DocumentItem): Promise<boolean> {
        if (!userId) {
            alert("User profile not found.");
            return false;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.title}"?`,
        );

        if (!confirmed) {
            return false;
        }

        try {
            // Delete file from Storage
            const { error: storageError } = await supabase.storage
                .from("student-documents")
                .remove([item.file_path]);

            if (storageError) {
                throw storageError;
            }

            // Delete database record
            const { error: databaseError } = await supabase
                .from("student_documents")
                .delete()
                .eq("id", item.id)
                .eq("user_id", userId);

            if (databaseError) {
                throw databaseError;
            }

            await queryClient.invalidateQueries({
                queryKey: ["student-documents"],
            });

            return true;
        } catch (error: any) {
            console.error("Delete document error:", error);

            alert(
                error?.message ||
                "Failed to delete document.",
            );

            return false;
        }
    }

    // --------------------------------------------------
    // File size formatter
    // --------------------------------------------------

    function formatFileSize(bytes: number | null) {
        if (!bytes) {
            return "Unknown size";
        }

        if (bytes < 1024) {
            return `${bytes} B`;
        }

        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1)} KB`;
        }

        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    function formatDate(value: string) {
        return new Date(value).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    }

    function formatType(mime: string | null) {
        if (!mime) return "File";
        return (mime.split("/")[1] ?? "File").toUpperCase();
    }

    // --------------------------------------------------
    // Derived data
    // --------------------------------------------------

    const documents = documentsQuery.data ?? [];
    const uploadedTypes = Array.from(
        new Set(documents.map((d) => d.document_type)),
    );

    const visibleDocuments = documents.filter((d) => {
        const matchesFilter = filter === "All" || d.document_type === filter;
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            d.title.toLowerCase().includes(q) ||
            d.file_name.toLowerCase().includes(q) ||
            d.document_type.toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
    });

    const chipClass = (active: boolean) =>
        `h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${active
            ? "border-primary bg-primary/10 text-foreground"
            : "border-border bg-card text-muted-foreground hover:bg-muted"
        }`;

    const iconTile =
        "flex shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary";

    // --------------------------------------------------
    // Loading profile
    // --------------------------------------------------

    if (profileLoading) {
        return (
            <AppShell>
                <style>{FONT_STYLE}</style>
                <div className="docs-page flex min-h-[400px] items-center justify-center">
                    <Loader2 className="h-7 w-7 animate-spin text-primary" />
                </div>
            </AppShell>
        );
    }

    // --------------------------------------------------
    // Profile not found
    // --------------------------------------------------

    if (!userId) {
        return (
            <AppShell>
                <style>{FONT_STYLE}</style>
                <div className="docs-page p-4 sm:p-6">
                    <div className="rounded-2xl border bg-card p-8 text-center">
                        <FileText className="mx-auto mb-3 h-10 w-10 text-primary" />

                        <h2 className="docs-title text-lg font-semibold">
                            Profile not found
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            We couldn't find your CampOne profile.
                            Please log out and log in again.
                        </p>
                    </div>
                </div>
            </AppShell>
        );
    }

    // --------------------------------------------------
    // Upload panel (same fields + same handleUpload as before)
    // --------------------------------------------------

    const hasDocuments = documents.length > 0;
    const panelOpen = showUpload || !hasDocuments;

    const uploadPanel = (
        <div className="rounded-2xl border bg-card p-4 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span className={`${iconTile} h-10 w-10`}>
                        <Upload className="h-5 w-5" />
                    </span>
                    <h2 className="docs-title text-lg font-semibold">
                        Upload document
                    </h2>
                </div>

                {hasDocuments && (
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-11 w-11 rounded-xl"
                        aria-label="Close upload"
                        onClick={() => setShowUpload(false)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            {/* Document Type */}
            <Label className="text-sm text-muted-foreground">
                Document type
            </Label>

            <div className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap">
                {DOCUMENT_TYPES.map((type) => (
                    <button
                        key={type}
                        type="button"
                        aria-pressed={documentType === type}
                        className={chipClass(documentType === type)}
                        onClick={() => setDocumentType(type)}
                    >
                        {type}
                    </button>
                ))}
            </div>

            {documentType === "Other" && (
                <div className="mt-4">
                    <Label className="text-sm text-muted-foreground">
                        Specify document type
                    </Label>

                    <Input
                        className="mt-2 h-11 rounded-xl"
                        value={otherDocumentType}
                        onChange={(e) =>
                            setOtherDocumentType(e.target.value)
                        }
                        placeholder="Example: Internship Certificate"
                    />
                </div>
            )}

            {/* File */}
            <label
                htmlFor="document-file"
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    setFile(e.dataTransfer.files?.[0] ?? null);
                }}
                className={`mt-5 flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${dragging
                        ? "border-primary bg-primary/10"
                        : "border-border bg-muted/40 hover:border-primary"
                    }`}
            >
                <span className={`${iconTile} h-12 w-12`}>
                    <Upload className="h-6 w-6" />
                </span>

                {file ? (
                    <span className="max-w-full truncate font-medium">
                        {file.name}
                    </span>
                ) : (
                    <span className="font-medium">
                        Drag &amp; drop your file here, or{" "}
                        <span className="text-primary underline">
                            browse
                        </span>
                    </span>
                )}

                <span className="text-xs text-muted-foreground">
                    PDF, JPG, PNG or WEBP • Maximum 10 MB
                </span>

                <input
                    id="document-file"
                    className="sr-only"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={(e) =>
                        setFile(e.target.files?.[0] ?? null)
                    }
                />
            </label>

            <Button
                className="mt-5 h-12 w-full rounded-xl font-semibold sm:w-auto sm:px-8"
                onClick={handleUpload}
                disabled={uploading}
            >
                {uploading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Uploading...
                    </>
                ) : (
                    <>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Document
                    </>
                )}
            </Button>
        </div>
    );

    // --------------------------------------------------
    // Page
    // --------------------------------------------------

    return (
        <AppShell>
            <style>{FONT_STYLE}</style>

            <div className="docs-page mx-auto w-full max-w-5xl space-y-5 p-4 sm:p-6 md:space-y-6">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="docs-title text-3xl font-bold tracking-tight">
                            My Documents
                        </h1>

                        <p className="mt-2 text-muted-foreground">
                            Securely store and manage your marksheets,
                            certificates and academic documents.
                        </p>
                    </div>

                    {hasDocuments && !showUpload && (
                        <Button
                            className="h-12 w-full rounded-xl px-6 font-semibold sm:w-auto"
                            onClick={() => setShowUpload(true)}
                        >
                            <Upload className="mr-2 h-4 w-4" />
                            Upload document
                        </Button>
                    )}
                </div>

                {/* Empty state */}
                {!documentsQuery.isLoading &&
                    !documentsQuery.error &&
                    !hasDocuments && (
                        <div className="py-6 text-center">
                            <span className={`${iconTile} mx-auto mb-5 h-20 w-20 rounded-3xl`}>
                                <FolderOpen className="h-9 w-9" />
                            </span>

                            <h2 className="docs-title text-2xl font-semibold">
                                No documents yet
                            </h2>

                            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
                                Upload your first marksheet or certificate
                                and keep it safe and ready to download anytime.
                            </p>
                        </div>
                    )}

                {panelOpen && uploadPanel}

                {/* Search + filters */}
                {hasDocuments && (
                    <div className="space-y-3 md:flex md:items-center md:gap-3 md:space-y-0">
                        <div className="relative md:flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                aria-label="Search documents"
                                placeholder="Search documents"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-11 rounded-xl pl-9"
                            />
                        </div>

                        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
                            {["All", ...uploadedTypes].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    aria-pressed={filter === type}
                                    className={chipClass(filter === type)}
                                    onClick={() => setFilter(type)}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Uploading card */}
                {uploading && (
                    <div className="rounded-2xl border border-primary bg-card p-4">
                        <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="font-semibold">Uploading…</span>
                            <span className="truncate text-muted-foreground">
                                {file?.name}
                            </span>
                        </div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                            <div className="h-2 w-3/5 animate-pulse rounded-full bg-primary" />
                        </div>
                    </div>
                )}

                {/* Documents */}
                {documentsQuery.isLoading ? (
                    <div className="flex items-center justify-center py-10">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                ) : documentsQuery.error ? (
                    <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-5 text-sm text-destructive">
                        Failed to load documents:
                        {" "}
                        {(documentsQuery.error as Error).message}
                    </div>
                ) : hasDocuments ? (
                    <>
                        <ul className="overflow-hidden rounded-2xl border bg-card">
                            {visibleDocuments.length === 0 && (
                                <li className="p-8 text-center text-sm text-muted-foreground">
                                    No documents match your search.
                                </li>
                            )}

                            {visibleDocuments.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex flex-col gap-4 border-b p-4 last:border-b-0 md:flex-row md:items-center md:px-5"
                                >
                                    <div className="flex min-w-0 flex-1 items-center gap-4">
                                        <span className={`${iconTile} h-12 w-12`}>
                                            <FileText className="h-6 w-6" />
                                        </span>

                                        <div className="min-w-0">
                                            <p className="docs-title truncate font-semibold">
                                                {item.title}
                                            </p>

                                            <p className="truncate text-xs text-muted-foreground">
                                                {item.file_name}
                                            </p>

                                            <p className="text-xs text-muted-foreground md:hidden">
                                                {formatFileSize(item.file_size)} • {formatDate(item.created_at)}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="hidden w-28 text-sm text-muted-foreground md:block">
                                        {formatFileSize(item.file_size)}
                                    </span>

                                    <span className="hidden w-28 text-sm text-muted-foreground md:block">
                                        {formatDate(item.created_at)}
                                    </span>

                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            aria-label="View"
                                            className="h-11 flex-1 rounded-xl md:w-11 md:flex-none md:px-0"
                                            onClick={() => viewDocument(item)}
                                        >
                                            <Eye className="h-4 w-4" />
                                            <span className="ml-2 md:sr-only">View</span>
                                        </Button>

                                        <Button
                                            variant="outline"
                                            aria-label="Download"
                                            className="h-11 flex-1 rounded-xl md:w-11 md:flex-none md:px-0"
                                            onClick={() => downloadDocument(item)}
                                        >
                                            <Download className="h-4 w-4" />
                                            <span className="ml-2 md:sr-only">Save</span>
                                        </Button>

                                        <Button
                                            variant="outline"
                                            aria-label="Delete"
                                            className="h-11 w-11 rounded-xl border-destructive/40 px-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                            onClick={() => deleteDocument(item)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {/* Drop strip */}
                        <button
                            type="button"
                            onClick={() => setShowUpload(true)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                                e.preventDefault();
                                setFile(e.dataTransfer.files?.[0] ?? null);
                                setShowUpload(true);
                            }}
                            className="w-full rounded-2xl border-2 border-dashed bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:border-primary"
                        >
                            Drop files here to upload • PDF, JPG, PNG or WEBP • up to 10 MB
                        </button>
                    </>
                ) : null}
            </div>

            {/* Preview popup */}
            {preview && (
                <div
                    className="docs-page fixed inset-0 z-50 flex items-stretch justify-center bg-black/70 sm:items-center sm:p-6"
                    onClick={() => setPreview(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={preview.item.title}
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-full w-full max-w-4xl flex-col overflow-hidden border bg-card text-card-foreground shadow-2xl sm:h-auto sm:max-h-full sm:rounded-3xl"
                    >
                        <div className="flex items-center justify-between border-b px-5 py-4 sm:px-6">
                            <h2 className="docs-title truncate text-lg font-semibold">
                                {preview.item.title}
                            </h2>

                            <Button
                                variant="outline"
                                size="icon"
                                className="h-11 w-11 shrink-0 rounded-xl"
                                aria-label="Close preview"
                                onClick={() => setPreview(null)}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="flex flex-1 flex-col overflow-y-auto md:flex-row">
                            <div className="flex min-h-[260px] flex-[1.5] items-center justify-center bg-muted/50 p-4 md:p-7">
                                {preview.item.mime_type?.startsWith("image/") ? (
                                    <img
                                        src={preview.url}
                                        alt={preview.item.file_name}
                                        className="max-h-[60vh] max-w-full rounded-lg object-contain"
                                    />
                                ) : preview.item.mime_type === "application/pdf" ? (
                                    <iframe
                                        src={preview.url}
                                        title={preview.item.file_name}
                                        className="h-[60vh] w-full rounded-lg bg-white"
                                    />
                                ) : (
                                    <FileText className="h-16 w-16 text-muted-foreground" />
                                )}
                            </div>

                            <div className="flex flex-col gap-5 p-5 sm:p-6 md:w-80">
                                <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                                    {preview.item.document_type}
                                </span>

                                <div>
                                    <p className="text-xs text-muted-foreground">File name</p>
                                    <p className="mt-1 break-words">{preview.item.file_name}</p>
                                </div>

                                <div className="flex gap-8">
                                    <div>
                                        <p className="text-xs text-muted-foreground">Size</p>
                                        <p className="mt-1">{formatFileSize(preview.item.file_size)}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground">Format</p>
                                        <p className="mt-1">{formatType(preview.item.mime_type)}</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">Uploaded</p>
                                    <p className="mt-1">{formatDate(preview.item.created_at)}</p>
                                </div>

                                <div className="mt-auto flex flex-col gap-3 pt-2">
                                    <Button
                                        className="h-12 rounded-xl font-semibold"
                                        onClick={() => downloadDocument(preview.item)}
                                    >
                                        <Download className="mr-2 h-4 w-4" />
                                        Download
                                    </Button>

                                    <Button
                                        variant="outline"
                                        className="h-12 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                        onClick={async () => {
                                            if (await deleteDocument(preview.item)) {
                                                setPreview(null);
                                            }
                                        }}
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete document
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppShell>
    );
}