import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import {
    BookOpen,
    FileText,
    CalendarDays,
    Calculator,
    Briefcase,
    Lightbulb,
    ShoppingBag,
    Search,
    Download,
    Loader2,
    Sparkles,
    Link as LinkIcon,
    ExternalLink,
    Globe,
    Library,
    GraduationCap,
    Trophy,
    ClipboardCheck,
    ClipboardPenLine,
    UserRound,
    UsersRound,
    Megaphone,
    BadgeIndianRupee,
    FilePenLine,
    CreditCard,
    CalendarClock,
    BookMarked,
    Handshake,
    Phone,
    ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
    component: Dashboard,
});

/* =========================================================
   INSTITUTION LINK ICON
   Reads the icon value saved in university_links.icon
========================================================= */

function InstitutionLinkIcon({
    icon,
}: {
    icon: string | null;
}) {
    switch (icon) {
        case "Globe":
            return <Globe className="h-4 w-4" />;

        case "Library":
            return <Library className="h-4 w-4" />;

        case "GraduationCap":
            return <GraduationCap className="h-4 w-4" />;

        case "Trophy":
            return <Trophy className="h-4 w-4" />;

        case "ClipboardCheck":
            return <ClipboardCheck className="h-4 w-4" />;

        case "ClipboardPenLine":
            return <ClipboardPenLine className="h-4 w-4" />;

        case "UserRound":
            return <UserRound className="h-4 w-4" />;

        case "UsersRound":
            return <UsersRound className="h-4 w-4" />;

        case "Megaphone":
            return <Megaphone className="h-4 w-4" />;

        case "BadgeIndianRupee":
            return <BadgeIndianRupee className="h-4 w-4" />;

        case "FilePenLine":
            return <FilePenLine className="h-4 w-4" />;

        case "CreditCard":
            return <CreditCard className="h-4 w-4" />;

        case "CalendarClock":
            return <CalendarClock className="h-4 w-4" />;

        case "BookMarked":
            return <BookMarked className="h-4 w-4" />;

        case "Handshake":
            return <Handshake className="h-4 w-4" />;

        case "Phone":
            return <Phone className="h-4 w-4" />;

        default:
            return <LinkIcon className="h-4 w-4" />;
    }
}

/* =========================================================
   SMALL HELPERS (dashboard side panels)
========================================================= */

function startOfToday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
}

function daysUntil(date: Date) {
    const today = new Date();
    const todayUtc = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
    const examUtc = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    return Math.max(0, Math.round((examUtc - todayUtc) / 86400000));
}

function timeAgo(value: string | null | undefined) {
    if (!value) return "";
    const diff = Date.now() - new Date(value).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days === 1) return "Yesterday";
    if (days < 30) return `${days} days ago`;
    return new Date(value).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
    });
}

/* picks the first non-empty text column from a row */
function pickText(row: Record<string, unknown>, keys: string[]) {
    for (const k of keys) {
        const v = row[k];
        if (typeof v === "string" && v.trim()) return v;
    }
    return "";
}

function Dashboard() {
    const { data, isLoading } = useProfile();
    const navigate = useNavigate();

    useEffect(() => {
        if (
            !isLoading &&
            data &&
            (
                !data.profile?.university_id ||
                !data.profile?.department_id ||
                !data.profile?.semester_id
            )
        ) {
            navigate({
                to: "/onboarding",
                replace: true,
            });
        }
    }, [data, isLoading, navigate]);

    /* =========================================================
       DASHBOARD COUNTS
    ========================================================= */

    const counts = useQuery({
        queryKey: [
            "dashboard-counts",
            data?.profile?.college_id,
            data?.profile?.university_id,
        ],

        enabled:
            !!data?.profile?.university_id,

        queryFn: async () => {
            const campusFilter = <
                Query extends {
                    eq: (
                        column: string,
                        value: string
                    ) => Query;
                }
            >(
                query: Query
            ) =>
                data?.profile?.college_id
                    ? query.eq(
                        "college_id",
                        data.profile.college_id
                    )
                    : query.eq(
                        "university_id",
                        data!.profile!.university_id!
                    );

            const [
                notes,
                pyqs,
                routines,
                projects,
                internships,
                market,
                lostFound,
                downloads,
                events,
            ] = await Promise.all([
                campusFilter(
                    supabase
                        .from("notes")
                        .select("id", {
                            count: "exact",
                            head: true,
                        })
                ),

                campusFilter(
                    supabase
                        .from("pyqs")
                        .select("id", {
                            count: "exact",
                            head: true,
                        })
                ),

                campusFilter(
                    supabase
                        .from("exam_routines")
                        .select("id", {
                            count: "exact",
                            head: true,
                        })
                ),

                supabase
                    .from("projects")
                    .select("id", {
                        count: "exact",
                        head: true,
                    }),

                supabase
                    .from("internships")
                    .select("id", {
                        count: "exact",
                        head: true,
                    }),

                supabase
                    .from("marketplace_items")
                    .select("id", {
                        count: "exact",
                        head: true,
                    }),

                supabase
                    .from("lost_found")
                    .select("id", {
                        count: "exact",
                        head: true,
                    }),

                campusFilter(
                    supabase
                        .from("downloads")
                        .select("id", {
                            count: "exact",
                            head: true,
                        })
                ),

                supabase
                    .from("events")
                    .select("id", {
                        count: "exact",
                        head: true,
                    }),
            ]);

            return {
                notes: notes.count ?? 0,
                pyqs: pyqs.count ?? 0,
                routines: routines.count ?? 0,
                projects: projects.count ?? 0,
                internships: internships.count ?? 0,
                marketplace: market.count ?? 0,
                lostFound: lostFound.count ?? 0,
                downloads: downloads.count ?? 0,
                events: events.count ?? 0,
            };
        },
    });

    /* =========================================================
       INSTITUTION LINKS

       DATABASE TABLE:
       university_links

       UNIVERSITY USER:
       university_id = user's university
       college_id IS NULL

       COLLEGE USER:
       university_id = user's university
       college_id = user's college

       ICON:
       Reads university_links.icon
    ========================================================= */

    const linksQ = useQuery({
        queryKey: [
            "dashboard-links",
            data?.profile?.college_id,
            data?.profile?.university_id,
        ],

        enabled:
            !!data?.profile?.university_id,

        queryFn: async () => {
            const universityId =
                data!.profile!.university_id!;

            const collegeId =
                data?.profile?.college_id;

            let query = supabase
                .from("university_links")
                .select(
                    "id, title, url, category, icon, college_id, university_id"
                )
                .eq(
                    "university_id",
                    universityId
                );

            /* =================================================
               COLLEGE USER
            ================================================= */

            if (collegeId) {
                query = query.eq(
                    "college_id",
                    collegeId
                );
            }

            /* =================================================
               UNIVERSITY USER

               IMPORTANT:
               Only links where college_id IS NULL
            ================================================= */

            else {
                query = query.is(
                    "college_id",
                    null
                );
            }

            const {
                data: links,
                error,
            } = await query
                .order("category")
                .limit(6);

            if (error) {
                console.error(
                    "Institution links error:",
                    error
                );

                throw error;
            }

            return links ?? [];
        },
    });

    /* =========================================================
       EXTRAS: NEXT EXAM + NOTICE BOARD + HERO STATS

       exam_routines -> next upcoming exam (first date column found)
       notices       -> latest 3 active notices for the user's department

       attendance_records -> overall attendance (present / held classes)
       CGPA               -> read from the browser copy saved by the CGPA page
    ========================================================= */

    const extras = useQuery({
        queryKey: [
            "dashboard-extras",
            data?.profile?.college_id,
            data?.profile?.university_id,
            data?.profile?.department_id,
        ],

        enabled:
            !!data?.profile?.university_id &&
            !!data?.profile?.department_id,

        queryFn: async () => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const db = supabase as any;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const campus = (q: any) =>
                data?.profile?.college_id
                    ? q.eq("college_id", data.profile.college_id)
                    : q.eq("university_id", data!.profile!.university_id!);

            const routine = await campus(
                db
                    .from("exam_routines")
                    .select("*")
                    .eq("department_id", data!.profile!.department_id!)
                    .limit(100)
            );

            const {
                data: noticeRows,
                error: noticesError,
            } = await supabase
                .from("notices")
                .select("id, title, category, created_at")
                .eq("department_id", data!.profile!.department_id!)
                .eq("is_active", true)
                .order("created_at", { ascending: false })
                .limit(3);

            if (noticesError) {
                console.error(
                    "Dashboard notice loading error:",
                    noticesError
                );
                throw noticesError;
            }

            /* ---------- next exam ---------- */
            let nextExam: { title: string; date: Date } | null = null;

            for (const row of (routine.data ?? []) as Record<string, unknown>[]) {
                const dateKey = Object.keys(row).find(
                    (k) => /date/i.test(k) && row[k]
                );
                if (!dateKey) continue;

                const dateValue = String(row[dateKey]);
                const date = /^\d{4}-\d{2}-\d{2}$/.test(dateValue)
                    ? new Date(`${dateValue}T00:00:00`)
                    : new Date(dateValue);
                if (isNaN(date.getTime()) || date.getTime() < startOfToday()) continue;

                if (!nextExam || date < nextExam.date) {
                    nextExam = {
                        date,
                        title:
                            pickText(row, [
                                "subject",
                                "course",
                                "course_name",
                                "paper",
                                "title",
                                "name",
                            ]) || "Exam",
                    };
                }
            }

            /* ---------- notices ---------- */
            const notices = (noticeRows ?? []).map((notice) => ({
                id: notice.id,
                title: notice.title,
                source: notice.category,
                created_at: notice.created_at,
            }));

            /* ---------- attendance (cancelled classes are ignored) ---------- */
            const [presentRes, absentRes] = await Promise.all([
                db
                    .from("attendance_records")
                    .select("id", { count: "exact", head: true })
                    .eq("status", "present"),
                db
                    .from("attendance_records")
                    .select("id", { count: "exact", head: true })
                    .eq("status", "absent"),
            ]);

            const present = presentRes.count ?? 0;
            const absent = absentRes.count ?? 0;
            const attendance =
                present + absent > 0 ? (present / (present + absent)) * 100 : null;

            /* ---------- CGPA (same formula as the CGPA page) ---------- */
            let cgpa: number | null = null;
            try {
                if (typeof window !== "undefined") {
                    const raw = window.localStorage.getItem("campone-cgpa");
                    const sems = raw ? (JSON.parse(raw) as { sgpa: string; credits: string }[]) : [];
                    let tp = 0;
                    let tc = 0;
                    for (const sem of sems) {
                        const sg = parseFloat(sem.sgpa);
                        const cr = parseFloat(sem.credits);
                        if (isNaN(sg) || isNaN(cr) || !cr) continue;
                        tp += sg * cr;
                        tc += cr;
                    }
                    cgpa = tc ? +(tp / tc).toFixed(2) : null;
                }
            } catch {
                cgpa = null;
            }

            return {
                nextExam,
                notices,
                attendance,
                cgpa,
            };
        },
    });

    /* =========================================================
       LOADING
    ========================================================= */

    if (
        isLoading ||
        !data?.profile
    ) {
        return (
            <AppShell title="Dashboard">
                <div className="p-8 flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading...
                </div>
            </AppShell>
        );
    }

    /* =========================================================
       USER INFORMATION
    ========================================================= */

    const firstName =
        (data.profile.full_name ?? "")
            .split(" ")[0] ||
        "there";

    const isCollegeUser =
        !!data.profile.college_id;

    const nextExam = extras.data?.nextExam ?? null;
    const notices = extras.data?.notices ?? [];
    const attendancePct = extras.data?.attendance ?? null;
    const cgpaValue = extras.data?.cgpa ?? null;

    const daysLeft = nextExam ? daysUntil(nextExam.date) : null;

    const heroStats = [
        {
            label: "Attendance",
            value: attendancePct !== null ? `${Math.round(attendancePct)}%` : "-",
            pct: attendancePct,
            to: "/attendance" as const,
        },
        {
            label: "CGPA",
            value: cgpaValue !== null ? cgpaValue.toFixed(2) : "-",
            pct: cgpaValue !== null ? (cgpaValue / 10) * 100 : null,
            to: "/cgpa" as const,
        },
        {
            label: "Next exam",
            value: daysLeft !== null ? `${daysLeft} d` : "-",
            pct:
                daysLeft !== null
                    ? Math.max(8, 100 - (Math.min(daysLeft, 30) / 30) * 100)
                    : null,
            to: "/exam-routine" as const,
        },
    ];

    /* =========================================================
       DASHBOARD CARDS
    ========================================================= */

    const cards = [
        {
            label: "Notes",
            icon: BookOpen,
            count:
                counts.data?.notes ?? 0,
            to: "/notes" as const,
            tint:
                "bg-blue-500/10 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300",
        },

        {
            label: "PYQ",
            icon: FileText,
            count:
                counts.data?.pyqs ?? 0,
            to: "/pyq" as const,
            tint:
                "bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
        },

        {
            label: "Exam Routine",
            icon: CalendarDays,
            count:
                counts.data?.routines ?? 0,
            to: "/exam-routine" as const,
            tint:
                "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
        },

        {
            label: "CGPA",
            icon: Calculator,
            count: 0,
            to: "/cgpa" as const,
            tint:
                "bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300",
        },

        {
            label: "Events",
            icon: Sparkles,
            count:
                counts.data?.events ?? 0,
            to: "/events" as const,
            tint:
                "bg-pink-500/10 text-pink-600 dark:bg-pink-400/15 dark:text-pink-300",
        },

        {
            label: "Projects",
            icon: Lightbulb,
            count:
                counts.data?.projects ?? 0,
            to: "/projects" as const,
            tint:
                "bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-400/15 dark:text-fuchsia-300",
        },

        {
            label: "Internships",
            icon: Briefcase,
            count:
                counts.data?.internships ?? 0,
            to: "/internships" as const,
            tint:
                "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300",
        },

        {
            label: "Marketplace",
            icon: ShoppingBag,
            count:
                counts.data?.marketplace ?? 0,
            to: "/marketplace" as const,
            tint:
                "bg-orange-500/10 text-orange-600 dark:bg-orange-400/15 dark:text-orange-300",
        },

        {
            label: "Lost & Found",
            icon: Search,
            count:
                counts.data?.lostFound ?? 0,
            to: "/lost-found" as const,
            tint:
                "bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
        },

        {
            label: "Downloads",
            icon: Download,
            count:
                counts.data?.downloads ?? 0,
            to: "/downloads" as const,
            tint:
                "bg-teal-500/10 text-teal-600 dark:bg-teal-400/15 dark:text-teal-300",
        },

        {
            label: isCollegeUser
                ? "College Links"
                : "Uni Links",

            icon: LinkIcon,

            count:
                linksQ.data?.length ?? 0,

            to: "/university-links" as const,

            tint:
                "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300",
        },
    ];

    /* =========================================================
       UI
    ========================================================= */

    return (
        <AppShell title="Dashboard">

            <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-6xl mx-auto">

                {/* =================================================
                   WELCOME
                ================================================= */}

                <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-blue-600 via-blue-600 to-sky-400 text-white shadow-lg shadow-blue-600/20 dark:from-blue-950 dark:via-indigo-950 dark:to-slate-900 dark:shadow-none">

                    <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(135deg,white_0_1px,transparent_1px_14px)] [mask-image:linear-gradient(90deg,transparent_30%,black)]" />

                    <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl dark:bg-blue-500/20" />

                    <div className="relative grid gap-6 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">

                        <div className="min-w-0">

                            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur">
                                <GraduationCap className="h-3.5 w-3.5" />
                                {data.college?.name ??
                                    data.university?.name}
                            </div>

                            <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                                Welcome, {firstName}.
                            </h1>

                            <p className="mt-2 text-white/80">
                                {data.department?.name}
                                {" · "}
                                Semester{" "}
                                {data.semester?.number}
                            </p>
                        </div>

                        {/* HERO STATS */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            {heroStats.map((st) => (
                                <Link
                                    key={st.label}
                                    to={st.to}
                                    className="min-w-0 rounded-2xl border border-white/20 bg-white/15 p-3 sm:p-4 backdrop-blur transition hover:bg-white/25"
                                >
                                    <div className="truncate text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-white/80">
                                        {st.label}
                                    </div>
                                    <div className="mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                                        {st.value}
                                    </div>
                                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25">
                                        <div
                                            className="h-full rounded-full bg-white transition-all"
                                            style={{ width: `${st.pct ?? 0}%` }}
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>

                    </div>

                </section>

                {/* =================================================
   MODULES + SIDE PANELS
================================================= */}

                <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_21rem] xl:items-start">


                    {/* =================================================
                   MODULES
                ================================================= */}

                    <section>

                        <h2 className="font-display text-xl font-bold tracking-tight mb-4">
                            Your modules
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4">

                            {cards.map((card) => {
                                const tone = card.tint
                                    .split(" ")
                                    .filter((c) => c.includes("text-"))
                                    .join(" ");

                                return (
                                    <Link
                                        key={card.label}
                                        to={card.to}
                                        className="group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        <div className="relative h-full min-h-[8.5rem] overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-5 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg">
                                            {/* soft colour blob, takes the tile's own colour */}
                                            <div
                                                className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-current opacity-[0.08] transition duration-300 group-hover:scale-150 ${tone}`}
                                            />

                                            <div
                                                className={`relative h-11 w-11 rounded-2xl flex items-center justify-center ${card.tint}`}
                                            >
                                                <card.icon className="h-5 w-5" />
                                            </div>

                                            <div className="relative mt-5 flex items-end justify-between gap-2">
                                                <div className="min-w-0">
                                                    <div className="font-display text-3xl font-bold tracking-tight tabular-nums">
                                                        {card.count}
                                                    </div>
                                                    <div className="mt-1 text-sm font-medium leading-tight text-muted-foreground">
                                                        {card.label}
                                                    </div>
                                                </div>

                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                                                    <ArrowUpRight className="h-4 w-4" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}

                        </div>

                    </section>

                    <aside className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">

                        {/* NEXT EXAM */}
                        <Link
                            to="/exam-routine"
                            className="group rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40 hover:shadow-lg"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display text-base font-bold tracking-tight">
                                    Next exam
                                </h3>

                                {nextExam && (
                                    <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                                        {nextExam.date.toLocaleDateString(undefined, {
                                            day: "numeric",
                                            month: "short",
                                        })}
                                    </span>
                                )}
                            </div>

                            {nextExam ? (
                                <div className="mt-4 flex items-center gap-4">
                                    <div className="w-14 shrink-0 overflow-hidden rounded-2xl border border-border bg-muted text-center">
                                        <div className="bg-primary py-1 text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
                                            {nextExam.date.toLocaleDateString(undefined, {
                                                month: "short",
                                            })}
                                        </div>
                                        <div className="py-2 font-display text-2xl font-bold leading-none">
                                            {nextExam.date.getDate()}
                                        </div>
                                    </div>

                                    <div className="min-w-0">
                                        <div className="line-clamp-2 font-semibold">
                                            {nextExam.title}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {daysLeft === 0
                                                ? "Today"
                                                : daysLeft === 1
                                                    ? "Tomorrow"
                                                    : `In ${daysLeft} days`}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                                        <CalendarDays className="h-5 w-5" />
                                    </span>
                                    No upcoming exams in your routine.
                                </div>
                            )}
                        </Link>

                        {/* NOTICE BOARD */}
                        <div className="rounded-3xl border border-border bg-card p-5 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display text-base font-bold tracking-tight">
                                    Notice board
                                </h3>

                                <Link
                                    to="/notice-board"
                                    className="text-sm font-semibold text-primary hover:underline"
                                >
                                    See all
                                </Link>
                            </div>

                            {extras.isError ? (
                                <div className="mt-4 text-sm text-destructive">
                                    Could not load notices.
                                </div>
                            ) : notices.length > 0 ? (
                                <ul className="mt-4 divide-y divide-border">
                                    {notices.map((n) => (
                                        <li key={n.id} className="py-3 first:pt-0 last:pb-0">
                                            <Link
                                                to="/notice-board"
                                                className="flex min-w-0 items-start gap-3"
                                            >
                                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                                <span className="min-w-0">
                                                    <span className="line-clamp-2 block font-semibold leading-snug">
                                                        {n.title}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {[n.source, timeAgo(n.created_at)]
                                                            .filter(Boolean)
                                                            .join(" · ")}
                                                    </span>
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <Megaphone className="h-5 w-5" />
                                    </span>
                                    No notices yet.
                                </div>
                            )}
                        </div>

                    </aside>

                </div>

                {/* =================================================
                   QUICK LINKS
                ================================================= */}

                {(linksQ.data?.length ??
                    0) > 0 && (

                        <section>

                            <div className="flex items-center justify-between mb-4">

                                <h2 className="font-display text-xl font-bold tracking-tight">

                                    {isCollegeUser
                                        ? "Quick College Links"
                                        : "Quick University Links"}

                                </h2>

                                <Link
                                    to="/university-links"
                                    className="text-sm font-semibold text-primary hover:underline"
                                >
                                    See all
                                </Link>

                            </div>

                            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">

                                {(linksQ.data ?? []).map(
                                    (link) => (

                                        <a
                                            key={link.id}
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                                        >
                                            {/* DYNAMIC ICON - comes directly from university_links.icon */}
                                            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 transition group-hover:bg-primary group-hover:text-primary-foreground">
                                                <InstitutionLinkIcon icon={link.icon} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="font-display font-semibold flex items-center gap-1.5">
                                                    <span className="line-clamp-1">{link.title}</span>
                                                    <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
                                                </div>
                                                <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mt-0.5">
                                                    {link.category}
                                                </div>
                                            </div>
                                        </a>

                                    )
                                )}

                            </div>

                        </section>

                    )}

            </div>

        </AppShell>
    );
}