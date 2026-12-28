import { useState } from "react";
import {
  FileText,
  ClipboardList,
  CalendarDays,
  Link2,
  Flag,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  Eye,
  MoreHorizontal,
} from "lucide-react";

export default function Moderation() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const stats = [
    {
      title: "Pending Review",
      value: "0",
      description: "Waiting for moderation",
      icon: Clock3,
    },
    {
      title: "Approved",
      value: "0",
      description: "Approved content",
      icon: CheckCircle2,
    },
    {
      title: "Rejected",
      value: "0",
      description: "Rejected submissions",
      icon: XCircle,
    },
    {
      title: "Reports",
      value: "0",
      description: "Reported content",
      icon: Flag,
    },
  ];

  const contentTypes = [
    {
      title: "Notes",
      description: "Review uploaded study notes",
      icon: FileText,
    },
    {
      title: "PYQ",
      description: "Review previous year questions",
      icon: ClipboardList,
    },
    {
      title: "Events",
      description: "Review college and university events",
      icon: CalendarDays,
    },
    {
      title: "Institution Links",
      description: "Review submitted institution links",
      icon: Link2,
    },
  ];

  return (
    <div className="space-y-6 p-6 md:p-8">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Moderation
        </h1>

        <p className="text-sm text-muted-foreground mt-1">
          Review, approve, reject and manage submitted content.
        </p>
      </div>

      {/* =====================================================
          STAT CARDS
      ===================================================== */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {stat.value}
                  </h2>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================
          CONTENT TYPES
      ===================================================== */}

      <div>
        <h2 className="text-lg font-semibold">
          Content Moderation
        </h2>

        <p className="text-sm text-muted-foreground mt-1">
          Select the type of content you want to review.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contentTypes.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              type="button"
              className="group rounded-xl border bg-card p-5 text-left shadow-sm transition hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>

                <MoreHorizontal className="h-5 w-5 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
              </div>

              <h3 className="mt-4 font-semibold">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* =====================================================
          REVIEW QUEUE
      ===================================================== */}

      <div className="rounded-xl border bg-card shadow-sm">
        {/* HEADER */}

        <div className="border-b p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold">
                Review Queue
              </h2>

              <p className="text-sm text-muted-foreground mt-1">
                Content waiting for moderation.
              </p>
            </div>

            {/* SEARCH */}

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search content..."
                className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary"
              />
            </div>
          </div>

          {/* FILTERS */}

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStatus("all")}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${status === "all"
                  ? "border-primary bg-primary/10 text-primary"
                  : "hover:bg-muted"
                }`}
            >
              <Filter className="h-4 w-4" />
              All
            </button>

            <button
              type="button"
              onClick={() => setStatus("pending")}
              className={`rounded-lg border px-3 py-2 text-sm transition ${status === "pending"
                  ? "border-primary bg-primary/10 text-primary"
                  : "hover:bg-muted"
                }`}
            >
              Pending
            </button>

            <button
              type="button"
              onClick={() => setStatus("approved")}
              className={`rounded-lg border px-3 py-2 text-sm transition ${status === "approved"
                  ? "border-primary bg-primary/10 text-primary"
                  : "hover:bg-muted"
                }`}
            >
              Approved
            </button>

            <button
              type="button"
              onClick={() => setStatus("rejected")}
              className={`rounded-lg border px-3 py-2 text-sm transition ${status === "rejected"
                  ? "border-primary bg-primary/10 text-primary"
                  : "hover:bg-muted"
                }`}
            >
              Rejected
            </button>

            <button
              type="button"
              onClick={() => setStatus("reported")}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${status === "reported"
                  ? "border-primary bg-primary/10 text-primary"
                  : "hover:bg-muted"
                }`}
            >
              <Flag className="h-4 w-4" />
              Reports
            </button>
          </div>
        </div>

        {/* ===================================================
            EMPTY STATE
        =================================================== */}

        <div className="flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <AlertTriangle className="h-6 w-6 text-muted-foreground" />
          </div>

          <h3 className="mt-4 font-semibold">
            No content to review
          </h3>

          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            There are currently no submissions matching
            your selected filters.
          </p>

          {(search || status !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatus("all");
              }}
              className="mt-4 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* =====================================================
          MODERATION ACTIONS
      ===================================================== */}

      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
          </div>

          <div>
            <h3 className="font-semibold">
              How Moderation Works
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Submitted content will appear in the review
              queue. Moderators can inspect the content,
              approve it for publication, or reject it with
              a reason.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                <Eye className="h-4 w-4" />
                Review
              </span>

              <span className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                <CheckCircle2 className="h-4 w-4" />
                Approve
              </span>

              <span className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                <XCircle className="h-4 w-4" />
                Reject
              </span>

              <span className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                <Flag className="h-4 w-4" />
                Handle Report
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}