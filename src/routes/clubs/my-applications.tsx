import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, Building2, Check, Circle, Clock3, Pencil, Plus, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Application = {
  id: string;
  club_id: string;
  status: string;
  submission_type: string;
  applicant_feedback: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  club: {
    id: string;
    name: string;
    category: string;
    status: string;
  } | null;
  institutionName: string;
  latestApprovedSubmissionId: string | null;
};

export const Route = createFileRoute("/clubs/my-applications")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  component: MyClubApplications,
});

function MyClubApplications() {
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "review" | "approved">("all");
  const applicationsQuery = useQuery({
    queryKey: ["my-club-applications"],
    queryFn: async () => {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!auth.user) return [];
      const { data, error } = await supabase
        .from("club_verification_submissions")
        .select(
          "id, club_id, applicant_id, status, submission_type, applicant_feedback, reviewed_at, created_at, updated_at",
        )
        .eq("applicant_id", auth.user.id)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      const submissions = data ?? [];
      const clubIds = [...new Set(submissions.map((item) => item.club_id))];
      const { data: clubs, error: clubsError } = clubIds.length
        ? await supabase
            .from("clubs")
            .select("id, name, university_id, college_id, category, status")
            .in("id", clubIds)
        : { data: [], error: null };
      if (clubsError) throw clubsError;
      const universityIds = [
        ...new Set(
          (clubs ?? []).flatMap((item) => (item.university_id ? [item.university_id] : [])),
        ),
      ];
      const collegeIds = [
        ...new Set((clubs ?? []).flatMap((item) => (item.college_id ? [item.college_id] : []))),
      ];
      const [universities, colleges] = await Promise.all([
        universityIds.length
          ? supabase.from("universities").select("id, name").in("id", universityIds)
          : Promise.resolve({ data: [], error: null }),
        collegeIds.length
          ? supabase.from("colleges").select("id, name").in("id", collegeIds)
          : Promise.resolve({ data: [], error: null }),
      ]);
      if (universities.error) throw universities.error;
      if (colleges.error) throw colleges.error;
      const latestByClub = new Map<string, (typeof submissions)[number]>();
      const approvedByClub = new Map<string, string>();
      for (const submission of submissions) {
        if (!latestByClub.has(submission.club_id)) latestByClub.set(submission.club_id, submission);
        if (submission.status === "approved" && !approvedByClub.has(submission.club_id))
          approvedByClub.set(submission.club_id, submission.id);
      }
      return [...latestByClub.values()].map((submission) => {
        const club = (clubs ?? []).find((item) => item.id === submission.club_id);
        const university = (universities.data ?? []).find(
          (item) => item.id === club?.university_id,
        );
        const college = (colleges.data ?? []).find((item) => item.id === club?.college_id);
        return {
          ...submission,
          club: club ?? null,
          institutionName: [college?.name, university?.name].filter(Boolean).join(" · "),
          latestApprovedSubmissionId: approvedByClub.get(submission.club_id) ?? null,
        };
      });
    },
  });

  useEffect(() => {
    if (applicationsQuery.isError)
      toast.error("Couldn't load your applications", {
        description: applicationsQuery.error.message,
      });
  }, [applicationsQuery.isError, applicationsQuery.error]);

  const applications = useMemo(() => applicationsQuery.data ?? [], [applicationsQuery.data]);
  const visibleApplications = useMemo(() => {
    if (statusFilter === "approved") {
      return applications.filter((application) => application.status === "approved");
    }
    if (statusFilter === "review") {
      return applications.filter((application) =>
        ["pending", "under_review", "more_info"].includes(application.status),
      );
    }
    return applications;
  }, [applications, statusFilter]);
  const selectedApplication =
    visibleApplications.find((application) => application.id === selectedApplicationId) ??
    visibleApplications[0] ??
    null;

  useEffect(() => {
    if (
      selectedApplicationId &&
      !visibleApplications.some((application) => application.id === selectedApplicationId)
    ) {
      setSelectedApplicationId(visibleApplications[0]?.id ?? null);
    } else if (!selectedApplicationId && visibleApplications[0]) {
      setSelectedApplicationId(visibleApplications[0].id);
    }
  }, [selectedApplicationId, visibleApplications]);

  const approvedCount = applications.filter(
    (application) => application.status === "approved",
  ).length;
  const reviewCount = applications.filter((application) =>
    ["pending", "under_review", "more_info"].includes(application.status),
  ).length;
  const filters = [
    { key: "all" as const, label: "All", count: applications.length },
    { key: "review" as const, label: "In review", count: reviewCount },
    { key: "approved" as const, label: "Approved", count: approvedCount },
  ];

  return (
    <AppShell title="My Club Applications">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-primary">ORGANIZER DASHBOARD</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              My applications
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Track verification progress and reviewer feedback for your clubs.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setStatusFilter(filter.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === filter.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {filter.label} · {filter.count}
              </button>
            ))}
          </div>
        </header>

        {applicationsQuery.isLoading ? (
          <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div className="h-64 animate-pulse rounded-2xl border bg-card" />
            <div className="h-[32rem] animate-pulse rounded-2xl border bg-card" />
          </div>
        ) : applicationsQuery.isError ? (
          <div className="rounded-2xl border border-destructive/30 bg-card p-6 text-sm text-destructive">
            <p>{applicationsQuery.error.message}</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => void applicationsQuery.refetch()}
            >
              Retry
            </Button>
          </div>
        ) : applications.length ? (
          <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="space-y-3">
              <div className="flex flex-col gap-2">
                {visibleApplications.map((application) => (
                  <button
                    key={application.id}
                    type="button"
                    onClick={() => setSelectedApplicationId(application.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      selectedApplication?.id === application.id
                        ? "border-primary bg-primary/[0.04] ring-1 ring-primary"
                        : "bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display font-semibold">
                        {application.club?.name ?? "Club application"}
                      </span>
                      <StatusBadge status={application.status} />
                    </div>
                    <p className="mt-2 truncate text-xs text-muted-foreground">
                      {application.institutionName || "Institution"}
                    </p>
                    <div className="mt-3 h-1 rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${
                          application.status === "approved"
                            ? "w-full bg-emerald-500"
                            : application.status === "under_review" ||
                                application.status === "more_info"
                              ? "w-2/3 bg-primary"
                              : "w-1/3 bg-primary"
                        }`}
                      />
                    </div>
                  </button>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full border-dashed">
                <a href="/clubs/apply">
                  <Plus className="mr-2 h-4 w-4" /> Start a new application
                </a>
              </Button>
            </aside>

            {selectedApplication ? (
              <ApplicationDetails application={selectedApplication} />
            ) : (
              <div className="rounded-2xl border bg-card p-8 text-center text-sm text-muted-foreground">
                No applications match this filter.
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed bg-card px-6 py-14 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold">No club applications yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Submit a club for verification to follow its review progress and manage its public
              listing.
            </p>
            <Button asChild className="mt-5">
              <a href="/clubs/apply">
                <Plus className="mr-2 h-4 w-4" /> List your club
              </a>
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "approved"
      ? "default"
      : status === "rejected" || status === "suspended"
        ? "destructive"
        : "secondary";
  return <Badge variant={variant}>{status.replaceAll("_", " ")}</Badge>;
}

function ApplicationDetails({ application }: { application: Application }) {
  const referralsQuery = useQuery({
    queryKey: ["club-link-referrals", application.club_id],
    enabled: application.club?.status === "approved",
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_my_club_link_referrals", {
        _club_id: application.club_id,
      });
      if (error) throw error;
      return data ?? [];
    },
  });
  const reviewComplete = application.status !== "pending";
  const approved = application.status === "approved";
  const submittedDate = new Date(application.created_at).toLocaleDateString();
  const reviewedDate = application.reviewed_at
    ? new Date(application.reviewed_at).toLocaleString()
    : null;

  return (
    <article className="min-w-0 rounded-3xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold">
              {application.club?.name ?? "Club application"}
            </h2>
            <StatusBadge status={application.status} />
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4 shrink-0" />
            {application.institutionName || "Institution"} · Submitted {submittedDate}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {application.club?.status === "approved" && (
            <Button asChild variant="outline" className="shrink-0">
              <a href={`/clubs/${application.club_id}`}>
                View club <BadgeCheck className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          {application.club?.status === "approved" &&
            application.latestApprovedSubmissionId &&
            application.status !== "more_info" &&
            !["pending", "under_review"].includes(application.status) &&
            !(application.status === "more_info" && application.submission_type !== "edit") && (
              <Button asChild className="shrink-0">
                <a
                  href={`/clubs/apply?submission=${application.status === "more_info" ? application.id : application.latestApprovedSubmissionId}&edit=true`}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  {application.status === "more_info" ? "Update requested edits" : "Edit listing"}
                </a>
              </Button>
            )}
        </div>
      </div>

      {application.submission_type === "edit" &&
        ["pending", "under_review"].includes(application.status) && (
          <p className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
            Your proposed listing changes are under review. The currently approved public listing
            remains visible until the edits are approved.
          </p>
        )}

      <ol className="mt-7 space-y-0">
        <TimelineItem
          icon={<Check className="h-3.5 w-3.5" />}
          title="Application submitted"
          detail={submittedDate}
          complete
          last={false}
        />
        <TimelineItem
          icon={
            reviewComplete ? <Check className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />
          }
          title="Reviewed by verification team"
          detail={
            application.status === "pending"
              ? "Waiting for review"
              : application.status === "under_review"
                ? "Review in progress"
                : (reviewedDate ?? "Review completed")
          }
          complete={reviewComplete}
          last={false}
        />
        <TimelineItem
          icon={approved ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
          title={
            approved
              ? "Club approved"
              : application.status === "rejected"
                ? "Application declined"
                : application.status === "suspended"
                  ? "Club suspended"
                  : application.status === "more_info"
                    ? "More information requested"
                    : "Decision pending"
          }
          detail={
            approved
              ? (reviewedDate ?? "Your club is live and visible to students.")
              : application.status === "pending" || application.status === "under_review"
                ? "You'll be notified when there is an update."
                : (reviewedDate ?? application.status.replaceAll("_", " "))
          }
          complete={approved}
          last
        />
      </ol>

      {application.applicant_feedback && (
        <section className="mt-6 rounded-2xl bg-muted/70 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Reviewer feedback
          </p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6">
            {application.applicant_feedback}
          </p>
          {application.status === "more_info" &&
            (application.submission_type === "edit" ? (
              <Button asChild size="sm" className="mt-3">
                <a href={`/clubs/apply?submission=${application.id}&edit=true`}>
                  Update proposed edits
                </a>
              </Button>
            ) : (
              <Button asChild size="sm" className="mt-3">
                <a href={`/clubs/apply?submission=${application.id}`}>Edit and resubmit</a>
              </Button>
            ))}
        </section>
      )}

      {application.club?.status === "approved" && (
        <section className="mt-6 border-t pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-semibold">Student link referrals</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  These students opted to share their link visits. A referral is not a confirmed
                  external membership.
                </p>
              </div>
            </div>
            {!referralsQuery.isLoading && !referralsQuery.isError && (
              <Badge variant="secondary">{referralsQuery.data?.length ?? 0} students</Badge>
            )}
          </div>

          {referralsQuery.isLoading ? (
            <div className="mt-4 h-24 animate-pulse rounded-xl bg-muted" />
          ) : referralsQuery.isError ? (
            <div className="mt-4 rounded-xl border border-destructive/30 p-4 text-sm">
              <p className="text-destructive">
                Couldn't load link referrals: {referralsQuery.error.message}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => void referralsQuery.refetch()}
              >
                Retry
              </Button>
            </div>
          ) : referralsQuery.data?.length ? (
            <div className="mt-4 overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-muted/60 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Student</th>
                    <th className="px-4 py-3 font-medium">Link</th>
                    <th className="px-4 py-3 font-medium">College / University</th>
                    <th className="px-4 py-3 font-medium">First opened</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {referralsQuery.data.map((referral) => (
                    <tr key={referral.club_link_id + referral.user_id}>
                      <td className="px-4 py-3 font-medium">
                        {referral.full_name || "CampOne student"}
                      </td>
                      <td className="px-4 py-3 capitalize">{referral.platform}</td>
                      <td className="px-4 py-3">
                        {[referral.college_name, referral.university_name]
                          .filter(Boolean)
                          .join(" · ") || "Not specified"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(referral.first_clicked_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
              No opted-in link referrals yet.
            </p>
          )}
        </section>
      )}
    </article>
  );
}

function TimelineItem({
  icon,
  title,
  detail,
  complete,
  last,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
  complete: boolean;
  last: boolean;
}) {
  return (
    <li className="flex gap-3">
      <div className="flex w-6 shrink-0 flex-col items-center">
        <span
          className={`grid h-6 w-6 place-items-center rounded-full ${
            complete
              ? "bg-primary text-primary-foreground"
              : "border border-muted-foreground/40 text-muted-foreground"
          }`}
        >
          {icon}
        </span>
        {!last && <span className="min-h-7 w-px flex-1 bg-border" />}
      </div>
      <div className="pb-5">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
      </div>
    </li>
  );
}
