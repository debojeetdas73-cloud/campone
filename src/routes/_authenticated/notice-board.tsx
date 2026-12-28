import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    Banknote,
    Bell,
    CalendarDays,
    Check,
    ClipboardCheck,
    ExternalLink,
    Eye,
    GraduationCap,
    Link2,
    Loader2,
    Megaphone,
    Pencil,
    Plus,
    Search,
    Share2,
    Sun,
    Trash2,
    Upload,
    Users,
    X,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/notice-board")({
    component: NoticeBoard,
});

/* =========================================================
   TYPES
========================================================= */

type NoticeCategory =
    | "General"
    | "Exam"
    | "Class"
    | "Fees"
    | "Holiday";

type Notice = {
    id: string;
    title: string;
    description: string | null;
    category: NoticeCategory;
    department_id: string | null;
    created_by: string | null;
    attachment_url: string | null;
    created_at: string;
    updated_at: string;
    is_active: boolean;
};

const categories: NoticeCategory[] = [
    "General",
    "Exam",
    "Class",
    "Fees",
    "Holiday",
];

/* =========================================================
   CATEGORY ICON
========================================================= */

function CategoryIcon({
    category,
    className = "h-4 w-4",
}: {
    category: NoticeCategory;
    className?: string;
}) {
    switch (category) {
        case "Exam":
            return <ClipboardCheck className={className} />;

        case "Class":
            return <GraduationCap className={className} />;

        case "Fees":
            return <Banknote className={className} />;

        case "Holiday":
            return <Sun className={className} />;

        default:
            return <Megaphone className={className} />;
    }
}

/* =========================================================
   CATEGORY STYLE
   Light + dark variants, so the section follows the
   profile's light / dark setting automatically.
========================================================= */

function categoryClass(category: NoticeCategory) {
    switch (category) {
        case "Exam":
            return "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300";

        case "Class":
            return "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300";

        case "Fees":
            return "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300";

        case "Holiday":
            return "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";

        default:
            return "bg-primary/10 text-primary";
    }
}

function categoryText(category: NoticeCategory) {
    switch (category) {
        case "Exam":
            return "text-rose-600 dark:text-rose-300";

        case "Class":
            return "text-violet-600 dark:text-violet-300";

        case "Fees":
            return "text-amber-700 dark:text-amber-300";

        case "Holiday":
            return "text-emerald-600 dark:text-emerald-300";

        default:
            return "text-primary";
    }
}

/* =========================================================
   FILE HELPERS (display only)
========================================================= */

function fileInfo(url: string) {
    let name = "Attachment";
    let host = "";

    try {
        const parsed = new URL(url);
        host = parsed.hostname.replace(/^www\./, "");

        const last = parsed.pathname
            .split("/")
            .filter(Boolean)
            .pop();

        if (last) {
            name = decodeURIComponent(last).replace(
                /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-/i,
                ""
            );
        }
    } catch {
        /* not a valid URL - keep the fallback name */
    }

    const match = name.match(/\.([a-z0-9]{2,5})$/i);

    return {
        name: match ? name : host || name,
        ext: match ? match[1].toUpperCase() : "LINK",
    };
}

function formatBytes(bytes: number) {
    if (bytes < 1024 * 1024) {
        return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileBadge({
    ext,
    className = "",
}: {
    ext: string;
    className?: string;
}) {
    return (
        <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold tracking-wide ${className}`}
        >
            {ext.slice(0, 4)}
        </span>
    );
}

function AttachmentTile({
    url,
    category,
}: {
    url: string;
    category: NoticeCategory;
}) {
    const file = fileInfo(url);

    return (
        <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="group/file flex items-center gap-3 rounded-2xl border bg-muted/40 p-2.5 transition hover:border-primary/40 hover:bg-muted"
        >
            <FileBadge
                ext={file.ext}
                className={categoryClass(category)}
            />

            <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">
                    {file.name}
                </div>
                <div className="text-xs text-muted-foreground">
                    Attached document
                </div>
            </div>

            <span className="inline-flex h-10 items-center gap-1.5 rounded-xl border bg-card px-3 text-xs font-semibold">
                <Eye className="h-4 w-4" />
                View
            </span>
        </a>
    );
}

function StepLabel({
    step,
    htmlFor,
    hint,
    children,
}: {
    step: number;
    htmlFor?: string;
    hint?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="mb-2.5 flex items-center gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-extrabold text-primary">
                {step}
            </span>

            <label
                htmlFor={htmlFor}
                className="text-sm font-bold"
            >
                {children}
            </label>

            {hint && (
                <span className="ml-auto text-xs text-muted-foreground">
                    {hint}
                </span>
            )}
        </div>
    );
}

/* =========================================================
   DATE FORMAT
========================================================= */

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

/* =========================================================
   WHATSAPP
========================================================= */

function createWhatsAppMessage(notice: Notice) {
    const title = notice.title || "Your Notice Title";
    const description = notice.description || "Notice details will appear here.";

    return [
        "📢 *CampOne Official Notice*",
        "",
        `*${title}*`,
        "",
        description,
        "",
        `📌 Category: ${notice.category}`,
        `📅 Published: ${formatDate(notice.created_at)}`,
        notice.attachment_url
            ? `📎 Attachment: ${notice.attachment_url}`
            : "",
        "",
        "Please check CampOne for complete details.",
        "",
        "— Department Office",
        "🎓 CampOne",
    ].filter(Boolean).join("\n");
}

function openWhatsApp(notice: Notice) {
    const message = createWhatsAppMessage(notice);

    // api.whatsapp.com works reliably on both desktop and mobile.
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, "_blank", "noopener,noreferrer");

    if (!popup) {
        window.location.href = url;
    }
}

/* =========================================================
   MAIN PAGE
========================================================= */

function NoticeBoard() {
    const { data: profileData, isLoading: profileLoading } =
        useProfile();

    const queryClient = useQueryClient();

    const [activeCategory, setActiveCategory] =
        useState<"All" | NoticeCategory>("All");

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingNotice, setEditingNotice] =
        useState<Notice | null>(null);

    const [deleteNotice, setDeleteNotice] =
        useState<Notice | null>(null);

    /* =========================================================
       USER INFORMATION
    ========================================================= */

    const userId =
        profileData?.profile?.user_id ?? null;

    const departmentId =
        profileData?.profile?.department_id ?? null;

    const departmentName =
        profileData?.department?.name ??
        "Your Department";

    /* =========================================================
       ROLE CHECK
       Use the app's actual roles list so department moderators
       and admins can manage notices consistently.
    ========================================================= */

    const canManageNotices = useMemo(() => {
        const allowedRoles = new Set([
            "admin",
            "university_admin",
            "college_admin",
            "dept_moderator",
        ]);

        const roles = [
            ...(profileData?.roles ?? []),
            ...(profileData?.scopedRoles ?? []).map((item) =>
                item.role
            ),
        ].map((role) => String(role).toLowerCase());

        return roles.some((role) =>
            allowedRoles.has(role)
        );
    }, [profileData]);

    /* =========================================================
       LOAD NOTICES
    ========================================================= */

    const noticesQuery = useQuery({
        queryKey: [
            "department-notices",
            departmentId,
        ],

        enabled: !!departmentId,

        queryFn: async () => {
            const { data, error } = await supabase
                .from("notices")
                .select(`
          id,
          title,
          description,
          category,
          department_id,
          created_by,
          attachment_url,
          created_at,
          updated_at,
          is_active
        `)
                .eq("department_id", departmentId!)
                .eq("is_active", true)
                .order("created_at", {
                    ascending: false,
                });

            if (error) {
                console.error(
                    "Notice loading error:",
                    error
                );

                throw error;
            }

            return (data ?? []) as Notice[];
        },
    });

    /* =========================================================
       CREATE NOTICE
    ========================================================= */

    const createNoticeMutation = useMutation({
        mutationFn: async (notice: {
            title: string;
            description: string;
            category: NoticeCategory;
            attachment_url: string;
        }) => {
            if (!userId) {
                throw new Error(
                    "User is not logged in."
                );
            }

            if (!departmentId) {
                throw new Error(
                    "Your profile does not have a department assigned."
                );
            }

            const { error } = await supabase
                .from("notices")
                .insert({
                    title: notice.title,
                    description:
                        notice.description || null,
                    category: notice.category,
                    department_id: departmentId,
                    created_by: userId,
                    attachment_url:
                        notice.attachment_url || null,
                    is_active: true,
                })
                .select("id")
                .single();

            if (error) {
                throw error;
            }
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "department-notices",
                    departmentId,
                ],
            });

            setShowForm(false);
        },
    });

    /* =========================================================
       UPDATE NOTICE
    ========================================================= */

    const updateNoticeMutation = useMutation({
        mutationFn: async (notice: {
            id: string;
            title: string;
            description: string;
            category: NoticeCategory;
            attachment_url: string;
        }) => {
            const { data, error } = await supabase
                .from("notices")
                .update({
                    title: notice.title,
                    description:
                        notice.description || null,
                    category: notice.category,
                    attachment_url:
                        notice.attachment_url || null,
                    updated_at:
                        new Date().toISOString(),
                })
                .eq("id", notice.id)
                .eq(
                    "department_id",
                    departmentId!
                )
                .select("id")
                .maybeSingle();

            if (error) {
                throw error;
            }

            if (!data) {
                throw new Error(
                    "Notice was not updated. Check that the notice belongs to your department and that you have permission to edit it."
                );
            }
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "department-notices",
                    departmentId,
                ],
            });

            setEditingNotice(null);
            setShowForm(false);
        },
    });

    /* =========================================================
       DELETE NOTICE
    ========================================================= */

    const deleteNoticeMutation = useMutation({
        mutationFn: async (id: string) => {
            const { data, error } = await supabase
                .from("notices")
                .update({
                    is_active: false,
                    updated_at:
                        new Date().toISOString(),
                })
                .eq("id", id)
                .eq(
                    "department_id",
                    departmentId!
                )
                .eq("is_active", true)
                .select("id")
                .maybeSingle();

            if (error) {
                throw error;
            }

            if (!data) {
                throw new Error(
                    "Notice was not deleted. Check that it belongs to your department and that you have permission to delete it."
                );
            }
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "department-notices",
                    departmentId,
                ],
            });

            setDeleteNotice(null);
        },
    });

    /* =========================================================
       FILTER
    ========================================================= */

    const notices =
        noticesQuery.data ?? [];

    const filteredNotices = useMemo(() => {
        const query =
            search.trim().toLowerCase();

        return notices.filter((notice) => {
            const matchesCategory =
                activeCategory === "All" ||
                notice.category === activeCategory;

            const matchesSearch =
                !query ||
                notice.title
                    .toLowerCase()
                    .includes(query) ||
                (notice.description ?? "")
                    .toLowerCase()
                    .includes(query);

            return (
                matchesCategory &&
                matchesSearch
            );
        });
    }, [
        notices,
        activeCategory,
        search,
    ]);

    /* =========================================================
       LOADING
    ========================================================= */

    if (profileLoading) {
        return (
            <AppShell title="Notice Board">
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Loading Notice Board...
                    </div>
                </div>
            </AppShell>
        );
    }

    /* =========================================================
       PAGE
    ========================================================= */

    return (
        <AppShell title="Notice Board">
            <div className="mx-auto max-w-6xl space-y-6 p-4 pb-28 sm:p-6 md:p-8">

                {/* ===================================================
            HEADER
        =================================================== */}

                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                    <div>

                        <div className="mb-3 flex w-fit items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            YOUR DEPARTMENT
                        </div>

                        <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight md:text-5xl">
                            Notice Board
                        </h1>

                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
                            Everything your department needs
                            to know — official notices from
                            the department office.
                        </p>
                    </div>

                    {/* =================================================
              ADD NOTICE (desktop)
          ================================================= */}

                    {canManageNotices && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingNotice(null);
                                setShowForm(true);
                            }}
                            className="hidden h-12 items-center justify-center gap-2.5 rounded-2xl bg-primary pl-3.5 pr-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 active:scale-[0.98] sm:inline-flex"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                                <Plus className="h-4 w-4" />
                            </span>
                            Add Notice
                        </button>
                    )}
                </div>

                {/* ===================================================
            DEPARTMENT INFORMATION
        =================================================== */}

                <section className="rounded-3xl border bg-card p-4 shadow-sm sm:p-5">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-4">

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <Users className="h-5 w-5" />
                            </div>

                            <div className="min-w-0">

                                <div className="truncate font-bold sm:text-[17px]">
                                    {departmentName}
                                </div>

                                <div className="mt-0.5 text-sm text-muted-foreground">
                                    Notices are visible to
                                    students of this department.
                                </div>

                            </div>
                        </div>

                        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary">
                            <Bell className="h-4 w-4" />
                            Department Notices
                        </div>
                    </div>
                </section>

                {/* ===================================================
            SEARCH
        =================================================== */}

                <div className="relative">

                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

                    <input
                        type="text"
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        placeholder="Search notices by title or keyword..."
                        className="h-12 w-full rounded-2xl border bg-card pl-12 pr-4 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />

                </div>

                {/* ===================================================
            CATEGORY FILTER
        =================================================== */}

                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">

                    <button
                        type="button"
                        onClick={() =>
                            setActiveCategory("All")
                        }
                        className={`h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition sm:h-10 ${activeCategory === "All"
                            ? "border-primary bg-primary text-primary-foreground shadow-sm"
                            : "bg-card hover:bg-muted"
                            }`}
                    >
                        All
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() =>
                                setActiveCategory(category)
                            }
                            className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border pl-3.5 pr-4 text-sm font-semibold transition sm:h-10 ${activeCategory === category
                                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                                : "bg-card hover:bg-muted"
                                }`}
                        >
                            <span
                                className={
                                    activeCategory === category
                                        ? ""
                                        : categoryText(category)
                                }
                            >
                                <CategoryIcon
                                    category={category}
                                />
                            </span>
                            {category}
                        </button>
                    ))}
                </div>

                {/* ===================================================
            NOTICE HEADER
        =================================================== */}

                <div className="flex items-baseline gap-3 pt-1">

                    <h2 className="font-display text-2xl font-bold tracking-tight">
                        Latest Notices
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        {filteredNotices.length} notice
                        {filteredNotices.length !== 1
                            ? "s"
                            : ""}
                    </p>

                </div>

                {/* ===================================================
            LOADING
        =================================================== */}

                {noticesQuery.isLoading && (
                    <div className="flex min-h-[260px] items-center justify-center rounded-3xl border bg-card">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Loading notices...
                        </div>
                    </div>
                )}

                {/* ===================================================
            ERROR
        =================================================== */}

                {noticesQuery.isError && (
                    <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
                        Unable to load notices.

                        <div className="mt-2 text-xs">
                            Please check your Supabase
                            connection and permissions.
                        </div>
                    </div>
                )}

                {/* ===================================================
            NOTICE CARDS
        =================================================== */}

                {!noticesQuery.isLoading &&
                    !noticesQuery.isError &&
                    filteredNotices.length > 0 && (
                        <div className="grid gap-4 md:grid-cols-2 md:gap-5">

                            {filteredNotices.map(
                                (notice) => (
                                    <article
                                        key={notice.id}
                                        className="flex flex-col gap-4 rounded-3xl border bg-card p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md md:p-6"
                                    >

                                        {/* TAG + DATE */}

                                        <div className="flex items-center justify-between gap-3">

                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 text-xs font-bold ${categoryClass(
                                                    notice.category
                                                )}`}
                                            >
                                                <CategoryIcon
                                                    category={
                                                        notice.category
                                                    }
                                                />

                                                {notice.category}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                                <CalendarDays className="h-3.5 w-3.5" />
                                                {formatDate(
                                                    notice.created_at
                                                )}
                                            </span>

                                        </div>

                                        {/* CONTENT */}

                                        <div className="min-w-0 space-y-2">

                                            <h3 className="font-display text-xl font-bold leading-snug tracking-tight">
                                                {notice.title}
                                            </h3>

                                            {notice.description && (
                                                <p className="line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                                                    {notice.description}
                                                </p>
                                            )}

                                        </div>

                                        {/* ATTACHMENT */}

                                        {notice.attachment_url && (
                                            <AttachmentTile
                                                url={
                                                    notice.attachment_url
                                                }
                                                category={
                                                    notice.category
                                                }
                                            />
                                        )}

                                        {/* ACTIONS */}

                                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    openWhatsApp(
                                                        notice
                                                    )
                                                }
                                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground sm:h-10"
                                            >
                                                <Share2 className="h-4 w-4" />
                                                WhatsApp
                                            </button>

                                            {canManageNotices && (
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingNotice(
                                                                notice
                                                            );
                                                            setShowForm(true);
                                                        }}
                                                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition hover:bg-muted sm:h-10"
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setDeleteNotice(
                                                                notice
                                                            )
                                                        }
                                                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-50 px-3.5 text-sm font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25 sm:h-10"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        Delete
                                                    </button>
                                                </div>
                                            )}

                                        </div>
                                    </article>
                                )
                            )}
                        </div>
                    )}

                {/* ===================================================
            EMPTY STATE
        =================================================== */}

                {!noticesQuery.isLoading &&
                    !noticesQuery.isError &&
                    filteredNotices.length === 0 && (
                        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border-2 border-dashed bg-card/50 p-8 text-center">

                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <Megaphone className="h-7 w-7" />
                            </div>

                            <h3 className="mt-5 font-display text-xl font-bold">
                                No notices found
                            </h3>

                            <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
                                {search
                                    ? "No notices match your search."
                                    : "Your department has not published any notices yet."}
                            </p>

                            {canManageNotices && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingNotice(null);
                                        setShowForm(true);
                                    }}
                                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add First Notice
                                </button>
                            )}

                        </div>
                    )}
            </div>

            {/* =====================================================
          ADD NOTICE (floating button on mobile)
      ===================================================== */}

            {canManageNotices && !showForm && (
                <button
                    type="button"
                    onClick={() => {
                        setEditingNotice(null);
                        setShowForm(true);
                    }}
                    className="fixed bottom-5 right-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-primary pl-4 pr-5 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/30 transition active:scale-95 sm:hidden"
                >
                    <Plus className="h-5 w-5" />
                    Add Notice
                </button>
            )}

            {/* =====================================================
          ADD / EDIT MODAL
      ===================================================== */}

            {showForm && (
                <NoticeForm
                    notice={editingNotice}
                    userId={userId}
                    isSaving={
                        createNoticeMutation.isPending ||
                        updateNoticeMutation.isPending
                    }
                    error={
                        createNoticeMutation.error ||
                        updateNoticeMutation.error
                    }
                    onClose={() => {
                        setShowForm(false);
                        setEditingNotice(null);
                    }}
                    onSubmit={(form) => {
                        if (editingNotice) {
                            updateNoticeMutation.mutate({
                                id: editingNotice.id,
                                ...form,
                            });
                        } else {
                            createNoticeMutation.mutate(
                                form
                            );
                        }
                    }}
                />
            )}

            {/* =====================================================
          DELETE MODAL
      ===================================================== */}

            {deleteNotice && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

                    <div className="w-full max-w-md space-y-5 rounded-3xl border bg-background p-6 shadow-2xl">

                        <div className="flex items-start justify-between gap-4">

                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300">
                                <Trash2 className="h-6 w-6" />
                            </span>

                            <button
                                type="button"
                                aria-label="Close"
                                onClick={() =>
                                    setDeleteNotice(null)
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-full border text-muted-foreground transition hover:bg-muted"
                            >
                                <X className="h-5 w-5" />
                            </button>

                        </div>

                        <div className="space-y-2">

                            <h2 className="font-display text-2xl font-extrabold tracking-tight">
                                Delete this notice?
                            </h2>

                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Are you sure you want to
                                delete this notice? It will be
                                removed for everyone in the
                                department.
                            </p>

                        </div>

                        <div className="space-y-2 rounded-2xl border bg-muted/40 p-3">

                            <div className="text-sm font-bold">
                                {deleteNotice.title}
                            </div>

                            {deleteNotice.attachment_url && (
                                <div className="flex items-center gap-3">
                                    <FileBadge
                                        ext={
                                            fileInfo(
                                                deleteNotice.attachment_url
                                            ).ext
                                        }
                                        className={`!h-9 !w-9 ${categoryClass(
                                            deleteNotice.category
                                        )}`}
                                    />
                                    <div className="min-w-0 text-xs">
                                        <div className="truncate font-semibold">
                                            {
                                                fileInfo(
                                                    deleteNotice.attachment_url
                                                ).name
                                            }
                                        </div>
                                        <div className="font-semibold text-red-600 dark:text-red-300">
                                            The attached document will no longer be shown
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>

                        {deleteNoticeMutation.error && (
                            <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-500/10 dark:text-red-300">
                                {deleteNoticeMutation.error instanceof
                                    Error
                                    ? deleteNoticeMutation.error
                                        .message
                                    : "Unable to delete notice."}
                            </div>
                        )}

                        <div className="flex gap-3">

                            <button
                                type="button"
                                onClick={() =>
                                    setDeleteNotice(null)
                                }
                                className="h-12 flex-1 rounded-2xl border text-sm font-semibold transition hover:bg-muted"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={
                                    deleteNoticeMutation.isPending
                                }
                                onClick={() =>
                                    deleteNoticeMutation.mutate(
                                        deleteNotice.id
                                    )
                                }
                                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-red-600 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                                {deleteNoticeMutation.isPending ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <Trash2 className="h-4 w-4" />
                                )}

                                Yes, delete
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </AppShell>
    );
}

/* ===========================================================
   NOTICE FORM
=========================================================== */

function NoticeForm({
    notice,
    userId,
    isSaving,
    error,
    onClose,
    onSubmit,
}: {
    notice: Notice | null;
    userId: string | null;
    isSaving: boolean;
    error: unknown;
    onClose: () => void;
    onSubmit: (form: {
        title: string;
        description: string;
        category: NoticeCategory;
        attachment_url: string;
    }) => void;
}) {
    const [title, setTitle] = useState(notice?.title ?? "");
    const [description, setDescription] = useState(notice?.description ?? "");
    const [category, setCategory] = useState<NoticeCategory>(
        notice?.category ?? "General"
    );
    const [attachmentUrl, setAttachmentUrl] = useState(
        notice?.attachment_url ?? ""
    );
    const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    const canSubmit =
        title.trim().length > 0 &&
        !isSaving &&
        !uploading;

    const errorMessage =
        error instanceof Error
            ? error.message
            : error
                ? "Unable to save notice."
                : null;

    async function handleFileChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = event.target.files?.[0] ?? null;

        setAttachmentFile(file);
        setUploadError(null);
        setUploadSuccess(false);

        if (!file) return;

        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            setUploadError("File is too large. Please upload a file up to 10 MB.");
            setAttachmentFile(null);
            event.target.value = "";
            return;
        }

        if (!userId) {
            setUploadError("You are not logged in. Please sign in again and try uploading.");
            return;
        }

        setUploading(true);

        try {
            // Verify that the browser still has a valid Supabase session.
            const { data: sessionData, error: sessionError } =
                await supabase.auth.getSession();

            if (sessionError) throw sessionError;
            if (!sessionData.session?.user?.id) {
                throw new Error("Your Supabase session has expired. Please sign in again.");
            }

            // Keep the first folder equal to the authenticated user's id.
            // This works with the common Storage RLS policy:
            // (storage.foldername(name))[1] = auth.uid()::text
            const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
            const filePath =
                `${sessionData.session.user.id}/${crypto.randomUUID()}-${safeName}`;

            const { error: storageError } = await supabase.storage
                .from("department-notices")
                .upload(filePath, file, {
                    cacheControl: "3600",
                    upsert: false,
                    contentType: file.type || "application/octet-stream",
                });

            if (storageError) {
                throw new Error(
                    `Storage upload failed: ${storageError.message}`
                );
            }

            const { data: publicUrlData } = supabase.storage
                .from("department-notices")
                .getPublicUrl(filePath);

            const publicUrl = publicUrlData?.publicUrl;

            if (!publicUrl) {
                throw new Error("The file uploaded, but Supabase did not return a file URL.");
            }

            setAttachmentUrl(publicUrl);
            setUploadSuccess(true);
        } catch (uploadFailure) {
            console.error("Notice attachment upload failed:", uploadFailure);

            setUploadError(
                uploadFailure instanceof Error
                    ? uploadFailure.message
                    : "Unable to upload the attachment."
            );
            setAttachmentUrl(notice?.attachment_url ?? "");
            setAttachmentFile(null);
            event.target.value = "";
        } finally {
            setUploading(false);
        }
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!canSubmit) return;

        if (attachmentFile && !attachmentUrl) {
            setUploadError("Please wait for the file upload to finish before publishing.");
            return;
        }

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            category,
            attachment_url: attachmentUrl.trim(),
        });
    }

    // Display-only helpers: reset the picked file / current attachment.
    const [inputKey, setInputKey] = useState(0);

    function clearAttachment() {
        setAttachmentFile(null);
        setAttachmentUrl("");
        setUploadSuccess(false);
        setUploadError(null);
        setInputKey((key) => key + 1);
    }

    const currentFile =
        attachmentUrl && !attachmentFile
            ? fileInfo(attachmentUrl)
            : null;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4">
            <div className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border bg-background shadow-2xl sm:max-h-[calc(100vh-2rem)] sm:rounded-3xl">

                {/* HEADER */}

                <div className="flex items-start justify-between gap-4 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                            {notice ? "Edit notice" : "New notice"}
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            {notice ? "Edit Notice" : "Create Notice"}
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-foreground">
                            Share an update with your department. It takes less than a minute.
                        </p>
                    </div>
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={onClose}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition hover:bg-muted"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 pb-6 pt-1 sm:px-7">

                        {(errorMessage || uploadError) && (
                            <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
                                <div className="font-semibold">
                                    {uploadError ? "Attachment error" : "Notice error"}
                                </div>
                                <div className="mt-1">
                                    {uploadError ?? errorMessage}
                                </div>
                            </div>
                        )}

                        {/* 1 - CATEGORY */}

                        <div>
                            <StepLabel
                                step={1}
                                hint="Helps students find it faster"
                            >
                                What is this notice about?
                            </StepLabel>

                            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                                {categories.map((item) => {
                                    const selected = category === item;

                                    return (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => setCategory(item)}
                                            aria-pressed={selected}
                                            className={`relative flex flex-col items-center gap-2 rounded-2xl border-2 px-2 pb-3 pt-3.5 text-sm font-bold transition ${selected
                                                ? "border-primary bg-primary/10"
                                                : "border-border bg-card hover:bg-muted"
                                                }`}
                                        >
                                            {selected && (
                                                <span className="absolute right-1.5 top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-primary-foreground">
                                                    <Check className="h-3 w-3" strokeWidth={3.5} />
                                                </span>
                                            )}
                                            <span
                                                className={`flex h-10 w-10 items-center justify-center rounded-xl ${categoryClass(item)}`}
                                            >
                                                <CategoryIcon
                                                    category={item}
                                                    className="h-5 w-5"
                                                />
                                            </span>
                                            {item}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* 2 - TITLE */}

                        <div>
                            <StepLabel step={2} htmlFor="notice-title">
                                Give it a clear title
                            </StepLabel>
                            <input
                                id="notice-title"
                                value={title}
                                maxLength={80}
                                onChange={(event) => setTitle(event.target.value)}
                                placeholder="e.g. Mid-semester exam routine"
                                className="h-12 w-full rounded-2xl border bg-background px-4 text-base font-medium outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                            />
                            <div className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
                                <span>Short and specific works best.</span>
                                <span>{title.length} / 80</span>
                            </div>
                        </div>

                        {/* 3 - DETAILS */}

                        <div>
                            <StepLabel step={3} htmlFor="notice-details">
                                Write the details
                            </StepLabel>
                            <textarea
                                id="notice-details"
                                value={description}
                                maxLength={1000}
                                onChange={(event) => setDescription(event.target.value)}
                                placeholder="Tell students what, when and where..."
                                rows={4}
                                className="w-full resize-none rounded-2xl border bg-background p-4 text-sm leading-relaxed outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                            />
                            <div className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
                                <span>Include what, when and where.</span>
                                <span>{description.length} / 1000</span>
                            </div>
                        </div>

                        {/* 4 - ATTACHMENT */}

                        <div>
                            <StepLabel step={4} hint="Optional">
                                Attach a document
                            </StepLabel>

                            <div className="space-y-3">

                                {/* Drop zone (native file input covers the area) */}

                                <label
                                    className={`relative flex items-center gap-4 rounded-2xl border-2 border-dashed bg-muted/40 p-4 transition hover:border-primary/50 hover:bg-primary/5 ${uploading || isSaving
                                        ? "pointer-events-none opacity-60"
                                        : "cursor-pointer"
                                        }`}
                                >
                                    <input
                                        key={inputKey}
                                        type="file"
                                        accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                                        onChange={handleFileChange}
                                        disabled={uploading || isSaving}
                                        aria-label="Upload PDF or file"
                                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                    />
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Upload className="h-5 w-5" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold">
                                            Drag &amp; drop a file here, or{" "}
                                            <span className="font-bold text-primary underline">
                                                browse
                                            </span>
                                        </span>
                                        <span className="mt-0.5 block text-xs text-muted-foreground">
                                            PDF, image, Word, Excel, PowerPoint or text · up to 10 MB
                                        </span>
                                    </span>
                                </label>

                                {/* Picked file */}

                                {attachmentFile && (
                                    <div className="flex items-center gap-3 rounded-2xl border bg-card p-2.5 pr-3">
                                        <FileBadge
                                            ext={
                                                attachmentFile.name.includes(".")
                                                    ? attachmentFile.name.split(".").pop()!.toUpperCase()
                                                    : "FILE"
                                            }
                                            className="bg-primary/10 text-primary"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="truncate text-sm font-semibold">
                                                    {attachmentFile.name}
                                                </span>
                                                {uploading && (
                                                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
                                                )}
                                                {!uploading && uploadSuccess && (
                                                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                                                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                                        Uploaded
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className={`h-full rounded-full ${uploading
                                                        ? "w-2/3 animate-pulse bg-primary"
                                                        : uploadSuccess
                                                            ? "w-full bg-emerald-500"
                                                            : "w-0"
                                                        }`}
                                                />
                                            </div>
                                            <div className="mt-1 text-xs text-muted-foreground">
                                                {uploading
                                                    ? "Uploading attachment to CampOne storage..."
                                                    : formatBytes(attachmentFile.size)}
                                            </div>
                                        </div>
                                        {!uploading && (
                                            <button
                                                type="button"
                                                onClick={clearAttachment}
                                                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-red-50 px-3 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25"
                                            >
                                                <X className="h-4 w-4" />
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                )}

                                {/* Uploaded file link */}

                                {!uploading && uploadSuccess && attachmentUrl && (
                                    <a
                                        href={attachmentUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                                    >
                                        <ExternalLink className="h-3.5 w-3.5" />
                                        Open uploaded file
                                    </a>
                                )}

                                {/* Current attachment (edit mode / pasted link) */}

                                {currentFile && (
                                    <div className="flex items-center gap-3 rounded-2xl border bg-card p-2.5 pr-3">
                                        <FileBadge
                                            ext={currentFile.ext}
                                            className="bg-primary/10 text-primary"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="truncate text-sm font-semibold">
                                                {currentFile.name}
                                            </div>
                                            <a
                                                href={attachmentUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                            >
                                                <ExternalLink className="h-3 w-3" />
                                                View current attachment
                                            </a>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={clearAttachment}
                                            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-red-50 px-3 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25"
                                        >
                                            <X className="h-4 w-4" />
                                            Remove
                                        </button>
                                    </div>
                                )}

                                {/* Paste a link instead */}

                                <div>
                                    <label
                                        htmlFor="notice-attachment-url"
                                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"
                                    >
                                        <Link2 className="h-3.5 w-3.5" />
                                        Or paste a link to a public document
                                    </label>
                                    <input
                                        id="notice-attachment-url"
                                        value={attachmentUrl}
                                        onChange={(event) => {
                                            setAttachmentUrl(event.target.value);
                                            setUploadSuccess(false);
                                        }}
                                        placeholder="https://..."
                                        className="h-11 w-full rounded-xl border bg-background px-3.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}

                    <div className="flex flex-col gap-3 border-t bg-muted/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                        <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                            <Users className="h-4 w-4" />
                            Visible to students of your department
                        </span>
                        <div className="flex gap-2.5">
                            <button
                                type="button"
                                onClick={onClose}
                                className="h-12 flex-1 rounded-2xl border px-5 text-sm font-semibold transition hover:bg-muted sm:flex-none"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={!canSubmit}
                                className="inline-flex h-12 flex-[2] items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                            >
                                {isSaving || uploading ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : notice ? (
                                    <Check className="h-4 w-4" />
                                ) : (
                                    <Plus className="h-4 w-4" />
                                )}
                                {uploading
                                    ? "Uploading..."
                                    : notice
                                        ? "Save Changes"
                                        : "Publish Notice"}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}