import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";
import { Card, CardContent } from "@/components/ui/card";

import {
  Loader2,
  ExternalLink,
  Link as LinkIcon,
  Globe,
  BookOpen,
  FileText,
  Calendar,
  GraduationCap,
  Newspaper,
  Users,
  MapPin,
  Phone,
  Mail,
  Download,
  Video,
  Library,
  ClipboardList,
  Building2,
  Home,
  Info,
  HelpCircle,
  BookMarked,
  FileDown,
  Image,
  MessageCircle,
  Search,
  Settings,
  UserRound,
  Trophy,
  Briefcase,
  Megaphone,
  CreditCard,
  IndianRupee,
  Clock,
  ShieldCheck,
  Award,
  Monitor,
  Smartphone,
  Database,
  FolderOpen,
  ListChecks,
  NotebookPen,
  Presentation,
  ExternalLinkIcon,
} from "lucide-react";

export const Route = createFileRoute(
  "/_authenticated/university-links"
)({
  component: UniversityLinksPage,
});

/* =========================================================
   DYNAMIC ICON FUNCTION

   The Admin page saves the selected icon inside:

   university_links.icon

   This function converts that saved value into
   the corresponding Lucide icon.
========================================================= */

function getLinkIcon(
  icon: string | null | undefined
) {
  const value = (icon ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, "");

  switch (value) {
    /* =====================================================
       WEBSITE / WEB
    ===================================================== */

    case "globe":
    case "website":
    case "web":
    case "internet":
      return <Globe className="h-4 w-4" />;

    /* =====================================================
       LINK / RESOURCE
    ===================================================== */

    case "link":
    case "resources":
    case "resource":
    case "quicklink":
    case "quicklinks":
      return <LinkIcon className="h-4 w-4" />;

    /* =====================================================
       BOOK
    ===================================================== */

    case "book":
    case "books":
    case "bookopen":
      return <BookOpen className="h-4 w-4" />;

    case "bookmarked":
    case "bookmark":
      return <BookMarked className="h-4 w-4" />;

    case "library":
    case "librarybig":
      return <Library className="h-4 w-4" />;

    /* =====================================================
       FILE / DOCUMENT / NOTES
    ===================================================== */

    case "file":
    case "filetext":
    case "document":
    case "documents":
    case "notes":
    case "note":
      return <FileText className="h-4 w-4" />;

    case "filedown":
    case "downloadfile":
      return <FileDown className="h-4 w-4" />;

    case "folder":
    case "folderopen":
      return <FolderOpen className="h-4 w-4" />;

    case "notebook":
    case "notebookpen":
      return <NotebookPen className="h-4 w-4" />;

    /* =====================================================
       PYQ / QUESTION PAPER
    ===================================================== */

    case "clipboard":
    case "clipboardlist":
    case "question":
    case "questions":
    case "pyq":
    case "previousyearquestion":
    case "previousyearquestions":
      return <ClipboardList className="h-4 w-4" />;

    case "listchecks":
    case "checklist":
      return <ListChecks className="h-4 w-4" />;

    /* =====================================================
       CALENDAR / EVENTS / ROUTINE
    ===================================================== */

    case "calendar":
    case "events":
    case "event":
    case "exam":
    case "exams":
    case "routine":
    case "schedule":
      return <Calendar className="h-4 w-4" />;

    case "clock":
    case "time":
      return <Clock className="h-4 w-4" />;

    /* =====================================================
       EDUCATION / UNIVERSITY / COLLEGE
    ===================================================== */

    case "graduation":
    case "graduationcap":
    case "education":
    case "academic":
    case "academics":
      return <GraduationCap className="h-4 w-4" />;

    case "university":
    case "college":
    case "institution":
    case "building":
      return <Building2 className="h-4 w-4" />;

    case "award":
    case "certificate":
    case "achievement":
      return <Award className="h-4 w-4" />;

    case "trophy":
    case "competition":
      return <Trophy className="h-4 w-4" />;

    /* =====================================================
       NEWS / ANNOUNCEMENT
    ===================================================== */

    case "newspaper":
    case "news":
      return <Newspaper className="h-4 w-4" />;

    case "megaphone":
    case "announcement":
    case "announcements":
    case "notice":
    case "notices":
      return <Megaphone className="h-4 w-4" />;

    /* =====================================================
       USERS / STUDENTS
    ===================================================== */

    case "users":
    case "students":
    case "community":
      return <Users className="h-4 w-4" />;

    case "user":
    case "userround":
    case "profile":
      return <UserRound className="h-4 w-4" />;

    /* =====================================================
       LOCATION
    ===================================================== */

    case "map":
    case "mappin":
    case "location":
    case "address":
      return <MapPin className="h-4 w-4" />;

    /* =====================================================
       CONTACT
    ===================================================== */

    case "phone":
    case "contact":
    case "contactus":
      return <Phone className="h-4 w-4" />;

    case "mail":
    case "email":
      return <Mail className="h-4 w-4" />;

    case "message":
    case "chat":
    case "whatsapp":
      return <MessageCircle className="h-4 w-4" />;

    /* =====================================================
       DOWNLOAD
    ===================================================== */

    case "download":
    case "downloads":
      return <Download className="h-4 w-4" />;

    /* =====================================================
       VIDEO
    ===================================================== */

    case "video":
    case "videos":
    case "youtube":
      return <Video className="h-4 w-4" />;

    /* =====================================================
       IMAGE
    ===================================================== */

    case "image":
    case "images":
    case "photo":
    case "photos":
      return <Image className="h-4 w-4" />;

    /* =====================================================
       SEARCH
    ===================================================== */

    case "search":
    case "find":
      return <Search className="h-4 w-4" />;

    /* =====================================================
       SETTINGS
    ===================================================== */

    case "settings":
    case "setting":
      return <Settings className="h-4 w-4" />;

    /* =====================================================
       JOB / INTERNSHIP
    ===================================================== */

    case "briefcase":
    case "job":
    case "jobs":
    case "career":
    case "careers":
    case "internship":
    case "internships":
      return <Briefcase className="h-4 w-4" />;

    /* =====================================================
       MONEY / FEES
    ===================================================== */

    case "creditcard":
    case "payment":
    case "payments":
    case "fees":
      return <CreditCard className="h-4 w-4" />;

    case "rupee":
    case "indianrupee":
    case "money":
      return <IndianRupee className="h-4 w-4" />;

    /* =====================================================
       PRESENTATION
    ===================================================== */

    case "presentation":
    case "present":
      return <Presentation className="h-4 w-4" />;

    /* =====================================================
       COMPUTER / PORTAL
    ===================================================== */

    case "monitor":
    case "portal":
    case "studentportal":
    case "online":
      return <Monitor className="h-4 w-4" />;

    case "smartphone":
    case "mobile":
      return <Smartphone className="h-4 w-4" />;

    /* =====================================================
       DATABASE
    ===================================================== */

    case "database":
    case "data":
      return <Database className="h-4 w-4" />;

    /* =====================================================
       SECURITY
    ===================================================== */

    case "shield":
    case "security":
    case "verified":
      return <ShieldCheck className="h-4 w-4" />;

    /* =====================================================
       HOME
    ===================================================== */

    case "home":
      return <Home className="h-4 w-4" />;

    /* =====================================================
       INFORMATION
    ===================================================== */

    case "info":
    case "information":
      return <Info className="h-4 w-4" />;

    /* =====================================================
       HELP / FAQ
    ===================================================== */

    case "help":
    case "faq":
      return <HelpCircle className="h-4 w-4" />;

    /* =====================================================
       DEFAULT

       If Admin has an icon value that isn't mapped,
       show the normal link icon instead of crashing.
    ===================================================== */

    default:
      return <LinkIcon className="h-4 w-4" />;
  }
}

/* =========================================================
   PAGE
========================================================= */

function UniversityLinksPage() {
  const { data: p } = useProfile();

  /* =========================================================
     DETERMINE USER TYPE

     college_id exists
       → College user

     college_id is NULL
       → University user
  ========================================================= */

  const isCollegeUser =
    !!p?.profile?.college_id;

  /* =========================================================
     FETCH INSTITUTION LINKS

     TABLE:
     university_links

     COLLEGE:
       university_id = user's university
       college_id = user's college

     UNIVERSITY:
       university_id = user's university
       college_id IS NULL
  ========================================================= */

  const q = useQuery({
    queryKey: [
      "institution-links",
      p?.profile?.college_id,
      p?.profile?.university_id,
    ],

    enabled:
      !!p?.profile?.university_id,

    queryFn: async () => {
      const universityId =
        p!.profile!.university_id!;

      const collegeId =
        p?.profile?.college_id;

      let query = supabase
        .from("university_links")
        .select(
          "id, title, url, category, description, icon, created_at, college_id, university_id"
        )
        .eq(
          "university_id",
          universityId
        );

      /* =====================================================
         COLLEGE USER
      ===================================================== */

      if (collegeId) {
        query = query.eq(
          "college_id",
          collegeId
        );
      }

      /* =====================================================
         UNIVERSITY USER
      ===================================================== */

      else {
        query = query.is(
          "college_id",
          null
        );
      }

      const {
        data,
        error,
      } = await query
        .order("category")
        .order("title");

      if (error) {
        console.error(
          "Institution links error:",
          error
        );

        throw error;
      }

      return data ?? [];
    },
  });

  /* =========================================================
     GROUP BY CATEGORY
  ========================================================= */

  const grouped: Record<
    string,
    typeof q.data
  > = {};

  (q.data ?? []).forEach((link) => {
    const category =
      link.category ?? "Other";

    grouped[category] = [
      ...(grouped[category] ?? []),
      link,
    ];
  });

  /* =========================================================
     INSTITUTION NAME
  ========================================================= */

  const institutionName =
    isCollegeUser
      ? p?.college?.name
      : p?.university?.name;

  /* =========================================================
     PAGE
  ========================================================= */

  return (
    <AppShell
      title={
        isCollegeUser
          ? "College Links"
          : "University Links"
      }
    >
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-6">

        {/* ===================================================
            HEADER
        =================================================== */}

        <div>
          <h1 className="font-display text-2xl font-semibold">
            {institutionName} — Quick Links
          </h1>

          <p className="text-sm text-muted-foreground">
            {isCollegeUser
              ? "Official links curated by your college admin."
              : "Official links curated by your university admin."}
          </p>
        </div>

        {/* ===================================================
            LOADING
        =================================================== */}

        {q.isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading…
          </div>
        ) : (q.data?.length ?? 0) === 0 ? (

          /* =================================================
             EMPTY STATE
          ================================================= */

          <Card>
            <CardContent className="p-10 text-center text-muted-foreground">
              No links added yet. Admins can add
              them from the Admin panel.
            </CardContent>
          </Card>

        ) : (

          /* =================================================
             LINK GROUPS
          ================================================= */

          <div className="space-y-6">

            {Object.entries(grouped).map(
              ([category, items]) => (

                <section
                  key={category}
                >

                  {/* CATEGORY TITLE */}

                  <h2 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-3">
                    {category}
                  </h2>

                  {/* LINKS */}

                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">

                    {(items ?? []).map(
                      (link) => (

                        <a
                          key={link.id}
                          href={
                            link.url ?? "#"
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="group"
                        >

                          <Card className="hover:border-primary/40 hover:shadow-sm transition h-full">

                            <CardContent className="p-4 flex items-start gap-3">

                              {/* =================================
                                  DYNAMIC ICON

                                  The icon comes from:

                                  university_links.icon
                              ================================= */}

                              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                {getLinkIcon(
                                  link.icon
                                )}
                              </div>

                              {/* =================================
                                  LINK CONTENT
                              ================================= */}

                              <div className="min-w-0 flex-1">

                                <div className="font-display font-semibold flex items-center gap-1.5">

                                  <span className="line-clamp-1">
                                    {link.title}
                                  </span>

                                  <ExternalLinkIcon className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />

                                </div>

                                {link.description && (
                                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                                    {
                                      link.description
                                    }
                                  </p>
                                )}

                              </div>

                            </CardContent>

                          </Card>

                        </a>

                      )
                    )}

                  </div>

                </section>

              )
            )}

          </div>

        )}

      </div>
    </AppShell>
  );
}