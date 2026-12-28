import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProfile } from "@/hooks/use-profile";
import { dedupeClubLinks } from "@/lib/club-links";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Clock3, FileCheck2, Shield } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/club-verification")({
  component: ClubVerificationAdmin,
});

const statusOptions = [
  "all",
  "pending",
  "under_review",
  "more_info",
  "approved",
  "rejected",
  "suspended",
];

const reviewReasonOptions = [
  { value: "incomplete", label: "Application information is incomplete" },
  { value: "evidence", label: "Verification evidence is missing or unclear" },
  { value: "institution", label: "Institution affiliation needs clarification" },
  { value: "club_details", label: "Club details need correction" },
  { value: "links", label: "A submitted link needs correction" },
  { value: "duplicate", label: "This club appears to be a duplicate" },
  { value: "other", label: "Other reason" },
];

function isAuthorizationError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const candidate = error as { code?: unknown; message?: unknown; status?: unknown };
  const message = typeof candidate.message === "string" ? candidate.message.toLowerCase() : "";
  return (
    candidate.status === 401 ||
    candidate.status === 403 ||
    candidate.code === "42501" ||
    message.includes("permission denied") ||
    message.includes("not authorized")
  );
}

type ReviewRow = {
  id: string;
  club_id: string;
  applicant_id: string;
  poster_path: string;
  event_photo_paths: string[];
  college_id_path: string;
  applicant_notes: string | null;
  status: string;
  submission_type: string;
  proposed_changes: Json | null;
  applicant_feedback: string | null;
  reviewer_id: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  club: {
    name: string;
    description: string;
    category: string;
    university_id: string | null;
    college_id: string | null;
    organizer_name: string;
    organizer_role: string;
    public_contact_email: string | null;
    eligibility_type: string;
    eligibility_institution_ids: string[];
    eligibility_details: string | null;
  } | null;
  institutionName: string;
};

function ClubVerificationAdmin() {
  const { data: userProfile, isLoading: profileLoading } = useProfile();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reasonCategory, setReasonCategory] = useState("incomplete");
  const [reason, setReason] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [reportNotes, setReportNotes] = useState<Record<string, string>>({});
  const reviewerRoles = ["admin", "university_admin", "college_admin", "dept_moderator"];
  const canReview = userProfile?.roles.some((role) => reviewerRoles.includes(role)) ?? false;

  const queueQuery = useQuery({
    queryKey: ["club-review-queue", status],
    enabled: canReview,
    queryFn: async () => {
      let request = supabase
        .from("club_verification_submissions")
        .select(
          "id, club_id, applicant_id, poster_path, event_photo_paths, college_id_path, applicant_notes, status, submission_type, proposed_changes, applicant_feedback, reviewer_id, reviewed_at, created_at, updated_at",
        )
        .order("created_at", { ascending: false })
        .range(0, 49);
      if (status !== "all") request = request.eq("status", status);
      const { data, error } = await request;
      if (error) throw error;
      const rows = data ?? [];
      const clubIds = [...new Set(rows.map((item) => item.club_id))];
      const { data: clubs, error: clubsError } = clubIds.length
        ? await supabase
            .from("clubs")
            .select(
              "id, name, description, category, university_id, college_id, organizer_name, organizer_role, public_contact_email, eligibility_type, eligibility_institution_ids, eligibility_details",
            )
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
      return rows.map((row) => {
        const club = (clubs ?? []).find((item) => item.id === row.club_id) ?? null;
        const university = (universities.data ?? []).find(
          (item) => item.id === club?.university_id,
        );
        const college = (colleges.data ?? []).find((item) => item.id === club?.college_id);
        return {
          ...row,
          club,
          institutionName: [college?.name, university?.name].filter(Boolean).join(" · "),
        } as ReviewRow;
      });
    },
  });
  const countsQuery = useQuery({
    queryKey: ["club-review-counts"],
    enabled: canReview,
    queryFn: async () => {
      const { data, error } = await supabase.from("club_verification_submissions").select("status");
      if (error) throw error;
      return (data ?? []).reduce<Record<string, number>>((counts, row) => {
        counts[row.status] = (counts[row.status] ?? 0) + 1;
        return counts;
      }, {});
    },
  });
  const reportsQuery = useQuery({
    queryKey: ["club-review-reports"],
    enabled: canReview,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_reports")
        .select("id, club_id, reporter_id, reason, description, status, created_at")
        .in("status", ["open", "investigating"])
        .order("created_at", { ascending: false })
        .range(0, 49);
      if (error) throw error;
      const reports = data ?? [];
      const clubIds = [...new Set(reports.map((report) => report.club_id))];
      const { data: clubs, error: clubsError } = clubIds.length
        ? await supabase.from("clubs").select("id, name").in("id", clubIds)
        : { data: [], error: null };
      if (clubsError) throw clubsError;
      return reports.map((report) => ({
        ...report,
        clubName: clubs?.find((club) => club.id === report.club_id)?.name ?? "Club",
      }));
    },
  });
  const current = (queueQuery.data ?? []).find((row) => row.id === selectedId) ?? null;
  const editProposal =
    current?.submission_type === "edit" ? readClubEditProposal(current.proposed_changes) : null;
  const reviewEligibilityInstitutionIds =
    current?.submission_type === "edit"
      ? (editProposal?.eligibility_institution_ids ?? [])
      : (current?.club?.eligibility_institution_ids ?? []);
  const reviewEligibilityInstitutionsQuery = useQuery({
    queryKey: ["club-review-eligibility-institutions", reviewEligibilityInstitutionIds],
    enabled: reviewEligibilityInstitutionIds.length > 0,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const [colleges, universities] = await Promise.all([
        supabase
          .from("colleges")
          .select("id, name")
          .is("deleted_at", null)
          .in("id", reviewEligibilityInstitutionIds),
        supabase.from("universities").select("id, name").in("id", reviewEligibilityInstitutionIds),
      ]);
      if (colleges.error) throw colleges.error;
      if (universities.error) throw universities.error;
      return [
        ...(colleges.data ?? []).map((institution) => ({
          ...institution,
          kind: "college" as const,
        })),
        ...(universities.data ?? []).map((institution) => ({
          ...institution,
          kind: "university" as const,
        })),
      ];
    },
  });
  const reviewEligibilityLabel =
    reviewEligibilityInstitutionIds.length === 0
      ? "No institutions configured"
      : reviewEligibilityInstitutionsQuery.isError
        ? `Unable to load institution names: ${reviewEligibilityInstitutionsQuery.error.message}`
        : reviewEligibilityInstitutionsQuery.data
          ? reviewEligibilityInstitutionsQuery.data
              .map((item) => `${item.name} (${item.kind})`)
              .join(", ")
          : "Loading institution names…";
  const clubLinksQuery = useQuery({
    queryKey: ["club-review-links", current?.club_id],
    enabled: !!current && current.submission_type !== "edit",
    retry: (failureCount, error) => !isAuthorizationError(error) && failureCount < 2,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_links")
        .select("id, platform, url, review_status")
        .eq("club_id", current!.club_id);
      if (error) throw error;
      return dedupeClubLinks(data ?? []);
    },
  });
  const evidenceQuery = useQuery({
    queryKey: ["club-review-evidence", selectedId],
    enabled: !!current,
    queryFn: async () => {
      if (!current) return null;
      const paths = [current.poster_path, ...current.event_photo_paths, current.college_id_path];
      const signed = await Promise.all(
        paths.map(async (path) => {
          const { data, error } = await supabase.storage
            .from("club-verification-private")
            .createSignedUrl(path, 60);
          if (error) throw error;
          return data.signedUrl;
        }),
      );
      return { poster: signed[0], events: signed.slice(1, -1), idCard: signed[signed.length - 1] };
    },
  });
  const auditQuery = useQuery({
    queryKey: ["club-review-audit", current?.club_id],
    enabled: !!current,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_audit_log")
        .select("action, previous_status, new_status, reason, metadata, created_at")
        .eq("club_id", current!.club_id)
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data ?? [];
    },
  });
  const linkDecisionMutation = useMutation({
    mutationFn: async ({
      linkId,
      decision,
    }: {
      linkId: string;
      decision: "approved" | "blocked";
    }) => {
      const message = decision === "blocked" ? reason.trim() : null;
      if (decision === "blocked" && reason.trim().length < 5)
        throw new Error("Enter a reason before blocking a link.");
      if (
        !window.confirm(
          `Confirm ${decision === "blocked" ? "blocking" : "approving"} this external link?`,
        )
      )
        return false;
      const { error } = await supabase.rpc("review_club_link", {
        _link_id: linkId,
        _decision: decision,
        _reason: message,
      });
      if (error) throw error;
      return true;
    },
    onSuccess: (updated) => {
      if (!updated) return;
      toast.success("External link review saved.");
      void queryClient.invalidateQueries({ queryKey: ["club-review-links", current?.club_id] });
      void queryClient.invalidateQueries({ queryKey: ["club-review-audit", current?.club_id] });
      void queryClient.invalidateQueries({ queryKey: ["club-links", current?.club_id] });
    },
    onError: (error) => toast.error("Link review failed", { description: error.message }),
  });
  const reportDecisionMutation = useMutation({
    mutationFn: async ({
      reportId,
      decision,
    }: {
      reportId: string;
      decision: "investigating" | "resolved" | "dismissed" | "suspended";
    }) => {
      const notes = reportNotes[reportId]?.trim() ?? "";
      if (decision !== "investigating" && notes.length < 5)
        throw new Error("Enter a resolution reason of at least five characters.");
      if (
        decision === "suspended" &&
        !window.confirm("Suspend this approved club and disable its public links?")
      )
        return false;
      const { error } = await supabase.rpc("review_club_report", {
        _report_id: reportId,
        _decision: decision,
        _notes: notes || null,
      });
      if (error) throw error;
      return true;
    },
    onSuccess: (updated) => {
      if (!updated) return;
      toast.success("Report review saved.");
      void queryClient.invalidateQueries({ queryKey: ["club-review-reports"] });
      void queryClient.invalidateQueries({ queryKey: ["club-review-counts"] });
      void queryClient.invalidateQueries({ queryKey: ["club-review-queue"] });
      void queryClient.invalidateQueries({ queryKey: ["clubs-directory"] });
      void queryClient.invalidateQueries({ queryKey: ["club-details"] });
    },
    onError: (error) => toast.error("Report review failed", { description: error.message }),
  });
  const decisionMutation = useMutation({
    mutationFn: async (decision: string) => {
      if (!current) throw new Error("Select an application to review.");
      const reasonLabel =
        reviewReasonOptions.find((option) => option.value === reasonCategory)?.label ?? "";
      const applicantReason = reason.trim() ? `${reasonLabel}: ${reason.trim()}` : reasonLabel;
      if (
        ["more_info", "rejected", "suspended"].includes(decision) &&
        (reasonCategory === "other" ? reason.trim().length < 5 : applicantReason.length < 5)
      ) {
        throw new Error(
          reasonCategory === "other"
            ? "Write an applicant-visible reason of at least five characters."
            : "Choose an applicant-visible reason.",
        );
      }
      if (
        !window.confirm(
          `Confirm ${decision.replaceAll("_", " ")} for ${current.club?.name ?? "this club"}?`,
        )
      )
        return false;
      const { error } = await supabase.rpc("review_club_application", {
        _submission_id: current.id,
        _decision: decision,
        _reason: ["more_info", "rejected", "suspended"].includes(decision) ? applicantReason : null,
        _internal_note: internalNote.trim() || null,
      });
      if (error) throw error;
      return true;
    },
    onSuccess: (updated) => {
      if (!updated) return;
      toast.success("Review decision saved.");
      setReason("");
      setReasonCategory("incomplete");
      setInternalNote("");
      void queryClient.invalidateQueries({ queryKey: ["club-review-queue"] });
      void queryClient.invalidateQueries({ queryKey: ["club-review-counts"] });
      void queryClient.invalidateQueries({ queryKey: ["club-review-audit"] });
      void queryClient.invalidateQueries({ queryKey: ["my-club-applications"] });
      void queryClient.invalidateQueries({ queryKey: ["clubs-directory"] });
      void queryClient.invalidateQueries({ queryKey: ["club-details"] });
    },
    onError: (error) => toast.error("Review action failed", { description: error.message }),
  });

  useEffect(() => {
    if (queueQuery.isError)
      toast.error("Couldn't load review queue", { description: queueQuery.error.message });
  }, [queueQuery.isError, queueQuery.error]);

  if (profileLoading)
    return (
      <AppShell title="Club verification">
        <div className="p-8 text-muted-foreground">Checking reviewer access…</div>
      </AppShell>
    );
  if (!canReview)
    return (
      <AppShell title="Club verification">
        <div className="mx-auto max-w-2xl p-8 text-center">
          <Shield className="mx-auto h-8 w-8 text-muted-foreground" />
          <h1 className="mt-4 font-display text-xl font-semibold">Access restricted</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your account is not authorized to review club applications.
          </p>
        </div>
      </AppShell>
    );

  const rows = (queueQuery.data ?? []).filter((row) =>
    `${row.club?.name ?? ""} ${row.institutionName} ${row.club?.organizer_name ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const stats = [
    { label: "Pending", key: "pending", icon: Clock3 },
    { label: "Under review", key: "under_review", icon: FileCheck2 },
    { label: "Needs information", key: "more_info", icon: AlertTriangle },
    { label: "Approved", key: "approved", icon: CheckCircle2 },
    { label: "Rejected", key: "rejected", icon: AlertTriangle },
    { label: "Suspended", key: "suspended", icon: Shield },
  ];

  return (
    <AppShell title="Club verification">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6">
        <div>
          <p className="text-sm font-semibold text-primary">CAMPONE MODERATION</p>
          <h1 className="mt-2 font-display text-3xl font-bold">Club verification</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review evidence, verify applications, and keep campus communities trustworthy.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
          {stats.map(({ label, key, icon: Icon }) => (
            <div key={key} className="rounded-2xl border bg-card p-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{label}</span>
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold">
                {countsQuery.data?.[key] ?? "—"}
              </p>
            </div>
          ))}
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)]">
          <section className="min-w-0 rounded-2xl border bg-card">
            <div className="space-y-3 border-b p-4">
              <h2 className="font-display font-semibold">Applications</h2>
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search clubs, organizers..."
              />
              <Select value={status} onValueChange={(value) => setStatus(value ?? "pending")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item === "all" ? "All statuses" : item.replaceAll("_", " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="max-h-[75vh] overflow-y-auto p-2">
              {queueQuery.isLoading ? (
                <p className="p-5 text-sm text-muted-foreground">Loading applications…</p>
              ) : queueQuery.isError ? (
                <div className="p-5 text-sm text-destructive">
                  {queueQuery.error.message}
                  <Button variant="ghost" onClick={() => void queueQuery.refetch()}>
                    Retry
                  </Button>
                </div>
              ) : rows.length ? (
                rows.map((row) => (
                  <button
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`mb-1 w-full rounded-xl border p-3 text-left transition hover:bg-muted/60 ${selectedId === row.id ? "border-primary bg-primary/5" : "border-transparent"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold">{row.club?.name ?? "Club application"}</span>
                      <Badge variant={row.status === "approved" ? "default" : "secondary"}>
                        {row.status.replaceAll("_", " ")}
                      </Badge>
                    </div>
                    {row.submission_type === "edit" && (
                      <Badge variant="outline" className="mt-2">
                        Listing edit
                      </Badge>
                    )}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {row.institutionName || row.club?.category} · {row.club?.organizer_name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Submitted {new Date(row.created_at).toLocaleDateString()}
                    </p>
                  </button>
                ))
              ) : (
                <p className="p-6 text-center text-sm text-muted-foreground">
                  No applications match these filters.
                </p>
              )}
            </div>
          </section>

          <section className="min-w-0 rounded-2xl border bg-card p-5 sm:p-6">
            {!current ? (
              <div className="grid min-h-72 place-items-center text-center text-sm text-muted-foreground">
                Choose an application to review its details and private evidence.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {current.submission_type === "edit"
                        ? "Listing edit review"
                        : "Application review"}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold">
                      {editProposal?.name ?? current.club?.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {current.institutionName} · {current.club?.category}
                    </p>
                  </div>
                  <Badge variant="secondary">{current.status.replaceAll("_", " ")}</Badge>
                </div>
                {current.club && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ReviewField
                      label="Organizer"
                      value={`${current.club.organizer_name} — ${current.club.organizer_role}`}
                    />
                    <ReviewField
                      label="Contact"
                      value={current.club.public_contact_email || "Not provided"}
                    />
                    <ReviewField
                      label="Eligibility"
                      value={
                        current.club.eligibility_type === "selected_institutions"
                          ? `Selected institutions: ${reviewEligibilityLabel}`
                          : current.club.eligibility_details ||
                            (current.club.eligibility_type === "institution"
                              ? "This institution only"
                              : current.club.eligibility_type.replaceAll("_", " "))
                      }
                    />
                    <ReviewField label="Description" value={current.club.description} />
                  </div>
                )}
                {editProposal && (
                  <section className="space-y-3 rounded-xl border border-primary/30 bg-primary/[0.03] p-4">
                    <div>
                      <h3 className="font-semibold">Proposed public listing</h3>
                      <p className="text-xs text-muted-foreground">
                        These changes are not visible publicly unless approved.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <ReviewField label="Name" value={editProposal.name ?? "Not provided"} />
                      <ReviewField
                        label="Category"
                        value={editProposal.category ?? "Not provided"}
                      />
                      <ReviewField
                        label="Organizer"
                        value={
                          [editProposal.organizer_name, editProposal.organizer_role]
                            .filter(Boolean)
                            .join(" — ") || "Not provided"
                        }
                      />
                      <ReviewField
                        label="Contact"
                        value={editProposal.public_contact_email || "Not provided"}
                      />
                      <ReviewField
                        label="Eligibility"
                        value={
                          editProposal.eligibility_type === "selected_institutions"
                            ? `Selected institutions: ${reviewEligibilityLabel}`
                            : editProposal.eligibility_details ||
                              (editProposal.eligibility_type === "institution"
                                ? "This institution only"
                                : editProposal.eligibility_type?.replaceAll("_", " ") ||
                                  "Not provided")
                        }
                      />
                      <ReviewField
                        label="Description"
                        value={editProposal.description ?? "Not provided"}
                      />
                    </div>
                  </section>
                )}
                {current.applicant_notes && (
                  <ReviewField label="Applicant notes" value={current.applicant_notes} />
                )}
                <div>
                  <h3 className="font-semibold">
                    {current.submission_type === "edit"
                      ? "Proposed external links"
                      : "Submitted external links"}
                  </h3>
                  {current.submission_type === "edit" ? (
                    editProposal?.links.length ? (
                      <ul className="mt-2 space-y-2">
                        {editProposal.links.map((link) => (
                          <li
                            key={`${link.platform}-${link.url}`}
                            className="rounded-lg border p-3 text-sm"
                          >
                            <span className="font-medium capitalize">{link.platform}</span>
                            <a
                              className="ml-2 break-all text-primary underline"
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              referrerPolicy="no-referrer"
                            >
                              {link.url}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-muted-foreground">
                        No external links proposed.
                      </p>
                    )
                  ) : clubLinksQuery.isLoading ? (
                    <p className="mt-2 text-sm text-muted-foreground">Loading links…</p>
                  ) : clubLinksQuery.isError ? (
                    <div className="mt-2 space-y-1 text-sm text-destructive" role="alert">
                      <p>
                        {isAuthorizationError(clubLinksQuery.error)
                          ? "You don't have permission to review links for this club. Check your assigned reviewer role and institution scope."
                          : "Couldn't load submitted club links."}
                      </p>
                      <p className="break-words text-xs">{clubLinksQuery.error.message}</p>
                    </div>
                  ) : clubLinksQuery.data?.length ? (
                    <ul className="mt-2 space-y-2">
                      {clubLinksQuery.data.map((link) => (
                        <li
                          key={link.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-medium capitalize">{link.platform}</span>
                            <a
                              className="ml-2 break-all text-primary underline"
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              referrerPolicy="no-referrer"
                            >
                              {link.url}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                link.review_status === "blocked" ? "destructive" : "secondary"
                              }
                            >
                              {link.review_status}
                            </Badge>
                            {link.review_status !== "approved" && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={linkDecisionMutation.isPending}
                                onClick={() =>
                                  linkDecisionMutation.mutate({
                                    linkId: link.id,
                                    decision: "approved",
                                  })
                                }
                              >
                                Approve link
                              </Button>
                            )}
                            {link.review_status !== "blocked" && (
                              <Button
                                size="sm"
                                variant="destructive"
                                disabled={linkDecisionMutation.isPending}
                                onClick={() =>
                                  linkDecisionMutation.mutate({
                                    linkId: link.id,
                                    decision: "blocked",
                                  })
                                }
                              >
                                Block link
                              </Button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-muted-foreground">No links were submitted.</p>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">Private evidence</h3>
                  {evidenceQuery.isLoading ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      Creating short-lived secure previews…
                    </p>
                  ) : evidenceQuery.isError ? (
                    <p className="mt-2 text-sm text-destructive">{evidenceQuery.error.message}</p>
                  ) : (
                    evidenceQuery.data && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <EvidencePreview title="Club poster" url={evidenceQuery.data.poster} />
                        {evidenceQuery.data.events.map((url, index) => (
                          <EvidencePreview key={url} title={`Event photo ${index + 1}`} url={url} />
                        ))}
                        <EvidencePreview
                          title="Organizer institution ID — private"
                          url={evidenceQuery.data.idCard}
                        />
                      </div>
                    )
                  )}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="review-reason" className="text-sm font-medium">
                      Applicant-visible reason (required for more info/rejection/suspension)
                    </label>
                    <Select
                      value={reasonCategory}
                      onValueChange={(value) => setReasonCategory(value ?? "incomplete")}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Choose a reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {reviewReasonOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Textarea
                      id="review-reason"
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      maxLength={2000}
                      placeholder={
                        reasonCategory === "other"
                          ? "Explain the reason for the applicant (at least 5 characters)."
                          : "Add specific details to help the applicant understand the decision (optional)."
                      }
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <label htmlFor="review-note" className="text-sm font-medium">
                      Internal reviewer note
                    </label>
                    <Textarea
                      id="review-note"
                      value={internalNote}
                      onChange={(event) => setInternalNote(event.target.value)}
                      maxLength={2000}
                      className="mt-2"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 border-t pt-4">
                  {current.status !== "approved" &&
                    current.status !== "rejected" &&
                    current.status !== "suspended" && (
                      <>
                        <Button
                          onClick={() => decisionMutation.mutate("under_review")}
                          disabled={decisionMutation.isPending}
                        >
                          Mark under review
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => decisionMutation.mutate("more_info")}
                          disabled={decisionMutation.isPending}
                        >
                          Request more info
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => decisionMutation.mutate("rejected")}
                          disabled={decisionMutation.isPending}
                        >
                          Reject
                        </Button>
                        <Button
                          onClick={() => decisionMutation.mutate("approved")}
                          disabled={decisionMutation.isPending}
                        >
                          Approve
                        </Button>
                      </>
                    )}
                  {current.status === "approved" && (
                    <Button
                      variant="destructive"
                      onClick={() => decisionMutation.mutate("suspended")}
                      disabled={decisionMutation.isPending}
                    >
                      Suspend club
                    </Button>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">Decision history</h3>
                  {auditQuery.isLoading ? (
                    <p className="mt-2 text-sm text-muted-foreground">Loading audit history…</p>
                  ) : auditQuery.isError ? (
                    <p className="mt-2 text-sm text-destructive">{auditQuery.error.message}</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {auditQuery.data?.map((item) => (
                        <li
                          key={`${item.action}-${item.created_at}`}
                          className="rounded-lg bg-muted/50 p-3 text-sm"
                        >
                          <p className="font-medium">
                            {item.action.replaceAll("_", " ")} ·{" "}
                            {new Date(item.created_at).toLocaleString()}
                          </p>
                          {item.reason && (
                            <p className="mt-1 text-muted-foreground">
                              Applicant feedback: {item.reason}
                            </p>
                          )}
                          {typeof item.metadata === "object" &&
                            item.metadata &&
                            "internal_note" in item.metadata &&
                            typeof item.metadata.internal_note === "string" && (
                              <p className="mt-1 text-muted-foreground">
                                Internal note: {item.metadata.internal_note}
                              </p>
                            )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
        <section className="rounded-2xl border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold">Club reports</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Reports require human review and do not automatically suspend a club.
              </p>
            </div>
            {reportsQuery.isError && (
              <Button variant="outline" onClick={() => void reportsQuery.refetch()}>
                Retry reports
              </Button>
            )}
          </div>
          {reportsQuery.isLoading ? (
            <p className="mt-4 text-sm text-muted-foreground">Loading reports…</p>
          ) : reportsQuery.isError ? (
            <p className="mt-4 text-sm text-destructive">{reportsQuery.error.message}</p>
          ) : reportsQuery.data?.length ? (
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              {reportsQuery.data.map((report) => (
                <article key={report.id} className="rounded-xl border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{report.clubName}</h3>
                      <p className="text-xs text-muted-foreground">
                        {report.reason.replaceAll("_", " ")} · {report.status} ·{" "}
                        {new Date(report.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Button asChild variant="outline" size="sm">
                      <a href={`/clubs/${report.club_id}`}>View club</a>
                    </Button>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">
                    {report.description}
                  </p>
                  <label
                    className="mt-3 block text-xs font-semibold"
                    htmlFor={`report-notes-${report.id}`}
                  >
                    Resolution reason (required to close or suspend)
                  </label>
                  <Input
                    id={`report-notes-${report.id}`}
                    className="mt-1"
                    value={reportNotes[report.id] ?? ""}
                    onChange={(event) =>
                      setReportNotes((current) => ({ ...current, [report.id]: event.target.value }))
                    }
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={
                        reportDecisionMutation.isPending || report.status === "investigating"
                      }
                      onClick={() =>
                        reportDecisionMutation.mutate({
                          reportId: report.id,
                          decision: "investigating",
                        })
                      }
                    >
                      Investigate
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={reportDecisionMutation.isPending}
                      onClick={() =>
                        reportDecisionMutation.mutate({
                          reportId: report.id,
                          decision: "dismissed",
                        })
                      }
                    >
                      Dismiss
                    </Button>
                    <Button
                      size="sm"
                      disabled={reportDecisionMutation.isPending}
                      onClick={() =>
                        reportDecisionMutation.mutate({ reportId: report.id, decision: "resolved" })
                      }
                    >
                      Resolve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={reportDecisionMutation.isPending}
                      onClick={() =>
                        reportDecisionMutation.mutate({
                          reportId: report.id,
                          decision: "suspended",
                        })
                      }
                    >
                      Suspend club
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
              No open club reports.
            </p>
          )}
        </section>
      </div>
    </AppShell>
  );
}

type ClubEditProposal = {
  name: string | null;
  category: string | null;
  description: string | null;
  organizer_name: string | null;
  organizer_role: string | null;
  public_contact_email: string | null;
  eligibility_type: string | null;
  eligibility_institution_ids: string[];
  eligibility_details: string | null;
  links: Array<{ platform: string; url: string }>;
};

function readClubEditProposal(value: Json | null): ClubEditProposal | null {
  const root = jsonRecord(value);
  const club = jsonRecord(root?.club);
  if (!club) return null;
  const links = Array.isArray(root?.links)
    ? root.links.flatMap((item) => {
        const link = jsonRecord(item);
        return typeof link?.platform === "string" && typeof link.url === "string"
          ? [{ platform: link.platform, url: link.url }]
          : [];
      })
    : [];
  return {
    name: jsonText(club.name),
    category: jsonText(club.category),
    description: jsonText(club.description),
    organizer_name: jsonText(club.organizer_name),
    organizer_role: jsonText(club.organizer_role),
    public_contact_email: jsonText(club.public_contact_email),
    eligibility_type: jsonText(club.eligibility_type),
    eligibility_institution_ids: Array.isArray(club.eligibility_institution_ids)
      ? club.eligibility_institution_ids.filter((id): id is string => typeof id === "string")
      : [],
    eligibility_details: jsonText(club.eligibility_details),
    links: dedupeClubLinks(links),
  };
}

function jsonRecord(value: Json | undefined | null): Record<string, Json | undefined> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
}

function jsonText(value: Json | undefined): string | null {
  return typeof value === "string" ? value : null;
}

function ReviewField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted/40 p-3">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 whitespace-pre-wrap break-words text-sm">{value}</p>
    </div>
  );
}

function EvidencePreview({ title, url }: { title: string; url: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border">
      <img src={url} alt={title} className="max-h-64 w-full bg-muted object-contain" />
      <figcaption className="p-2 text-xs text-muted-foreground">{title}</figcaption>
    </figure>
  );
}
