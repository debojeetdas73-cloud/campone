import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { BadgeCheck, Building2, ExternalLink, Flag, Heart, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { dedupeClubLinks } from "@/lib/club-links";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/clubs/$clubId")({
  ssr: false,
  component: ClubDetailsPage,
});

function ClubDetailsPage() {
  const { clubId } = Route.useParams();
  const qc = useQueryClient();
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState("fake");
  const [description, setDescription] = useState("");
  const [shareReferral, setShareReferral] = useState(false);
  const clubQuery = useQuery({
    queryKey: ["club-details", clubId],
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("clubs")
        .select(
          "id, name, description, category, university_id, college_id, established_year, organizer_name, organizer_role, eligibility_type, eligibility_details, status, verified_at, created_at",
        )
        .eq("id", clubId)
        .eq("status", "approved")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const linksQuery = useQuery({
    queryKey: ["club-links", clubId],
    enabled: !!clubQuery.data,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_links")
        .select("id, platform, url, review_status")
        .eq("club_id", clubId);
      if (error) throw error;
      return data ?? [];
    },
  });
  const institutionQuery = useQuery({
    queryKey: [
      "club-detail-institution",
      clubQuery.data?.college_id,
      clubQuery.data?.university_id,
    ],
    enabled: !!clubQuery.data,
    queryFn: async () => {
      const club = clubQuery.data!;
      const [universityResult, collegeResult] = await Promise.all([
        club.university_id
          ? supabase
              .from("universities")
              .select("name, logo_url, cover_url")
              .eq("id", club.university_id)
              .maybeSingle()
          : Promise.resolve({ data: null, error: null }),
        club.college_id
          ? supabase
              .from("colleges")
              .select("name, logo_url, cover_url")
              .eq("id", club.college_id)
              .maybeSingle()
          : Promise.resolve({ data: null, error: null }),
      ]);
      if (universityResult.error) throw universityResult.error;
      if (collegeResult.error) throw collegeResult.error;
      const university = universityResult.data;
      const college = collegeResult.data;
      return {
        name: [college?.name, university?.name].filter(Boolean).join(" · "),
        logoUrl: college?.logo_url || university?.logo_url || null,
        coverUrl: college?.cover_url || university?.cover_url || null,
      };
    },
  });
  const userQuery = useQuery({
    queryKey: ["club-details-user"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user?.id ?? null;
    },
  });
  const followQuery = useQuery({
    queryKey: ["club-follow-state", clubId, userQuery.data],
    enabled: !!userQuery.data,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_follows")
        .select("id")
        .eq("club_id", clubId)
        .eq("user_id", userQuery.data!)
        .maybeSingle();
      if (error) throw error;
      return !!data;
    },
  });
  const followMutation = useMutation({
    mutationFn: async () => {
      if (!userQuery.data) throw new Error("Sign in to follow this club.");
      const result = followQuery.data
        ? await supabase
            .from("club_follows")
            .delete()
            .eq("club_id", clubId)
            .eq("user_id", userQuery.data)
        : await supabase.from("club_follows").insert({ club_id: clubId, user_id: userQuery.data });
      if (result.error) throw result.error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["club-follow-state", clubId] });
      void qc.invalidateQueries({ queryKey: ["club-follows"] });
    },
    onError: (error) =>
      toast.error("Couldn't update follow status", { description: error.message }),
  });
  const reportMutation = useMutation({
    mutationFn: async () => {
      if (!userQuery.data) throw new Error("Sign in to report a club.");
      const { error } = await supabase.from("club_reports").insert({
        club_id: clubId,
        reporter_id: userQuery.data,
        reason,
        description: description.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setReportOpen(false);
      setDescription("");
      toast.success("Report submitted for review.");
    },
    onError: (error) => toast.error("Couldn't submit report", { description: error.message }),
  });
  const referralMutation = useMutation({
    mutationFn: async (linkId: string) => {
      const { error } = await supabase.rpc("record_club_link_referral", { _link_id: linkId });
      if (error) throw error;
    },
    onError: (error) =>
      toast.error("Couldn't record your referral", { description: error.message }),
  });

  if (clubQuery.isLoading)
    return (
      <AppShell title="Club">
        <div className="mx-auto max-w-4xl p-8">
          <div className="h-64 animate-pulse rounded-2xl border bg-card" />
        </div>
      </AppShell>
    );
  if (clubQuery.isError)
    return (
      <AppShell title="Club">
        <div className="mx-auto max-w-4xl p-8 text-center">
          <p className="font-semibold">Couldn't load this club.</p>
          <p className="mt-2 text-sm text-destructive">{clubQuery.error.message}</p>
          <Button className="mt-4" variant="outline" onClick={() => void clubQuery.refetch()}>
            Try again
          </Button>
        </div>
      </AppShell>
    );
  const club = clubQuery.data;
  if (!club)
    return (
      <AppShell title="Club">
        <div className="mx-auto max-w-4xl p-8 text-center">
          <h1 className="font-display text-2xl font-bold">Club not found</h1>
          <p className="mt-2 text-muted-foreground">
            This club may not be public or may have been removed.
          </p>
          <Button asChild className="mt-4" variant="outline">
            <a href="/clubs">Browse clubs</a>
          </Button>
        </div>
      </AppShell>
    );

  const visibleLinks = dedupeClubLinks(
    (linksQuery.data ?? []).filter(
      (link) => link.review_status === "approved" || link.review_status === "pending",
    ),
  );

  return (
    <AppShell title="Club details">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-7 sm:px-6">
        <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div className="relative h-36 overflow-hidden bg-gradient-to-br from-primary/30 via-primary/15 to-muted sm:h-48">
            {institutionQuery.data?.coverUrl && (
              <img
                src={institutionQuery.data.coverUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
                referrerPolicy="no-referrer"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          </div>
          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-card bg-primary/10 font-display text-3xl font-bold text-primary sm:h-24 sm:w-24">
                  <span>{club.name.slice(0, 1).toUpperCase()}</span>
                  {institutionQuery.data?.logoUrl && (
                    <img
                      src={institutionQuery.data.logoUrl}
                      alt={`${institutionQuery.data.name || "Institution"} logo`}
                      className="absolute inset-0 h-full w-full bg-card object-cover"
                      referrerPolicy="no-referrer"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>
                <div className="pb-1">
                  <div className="mb-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <BadgeCheck className="h-4 w-4" /> Verified
                  </div>
                  <h1 className="font-display text-2xl font-bold sm:text-3xl">{club.name}</h1>
                </div>
              </div>
              <Button
                variant={followQuery.data ? "secondary" : "default"}
                disabled={!userQuery.data || followMutation.isPending}
                onClick={() => followMutation.mutate()}
                className="rounded-xl"
              >
                <Heart className={`mr-2 h-4 w-4 ${followQuery.data ? "fill-current" : ""}`} />
                {followQuery.data ? "Following" : "Follow"}
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{club.category}</Badge>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                {institutionQuery.data?.name || "Institution"}
              </span>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-5 sm:p-7">
              <h2 className="font-display text-lg font-semibold">About the club</h2>
              <p className="mt-3 whitespace-pre-wrap leading-7 text-muted-foreground">
                {club.description}
              </p>
              <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Club leadership
                  </p>
                  <p className="mt-1 font-medium">{club.organizer_name}</p>
                  <p className="text-sm text-muted-foreground">{club.organizer_role}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Eligibility
                  </p>
                  <p className="mt-1 font-medium">{club.eligibility_type.replaceAll("_", " ")}</p>
                  <p className="text-sm text-muted-foreground">
                    {club.eligibility_details ||
                      "See the club's application or external community for requirements."}
                  </p>
                </div>
                {club.established_year && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Established
                    </p>
                    <p className="mt-1 font-medium">{club.established_year}</p>
                  </div>
                )}
              </div>
            </section>
            <section className="rounded-2xl border bg-card p-5 sm:p-7">
              <h2 className="font-display text-lg font-semibold">Connect with the club</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Following a club doesn't make you an official member. Check eligibility before
                joining external communities.
              </p>
              {userQuery.data && (
                <label className="mt-4 flex cursor-pointer items-start gap-2 text-sm">
                  <Checkbox
                    checked={shareReferral}
                    onCheckedChange={(checked) => setShareReferral(checked === true)}
                    className="mt-0.5"
                  />
                  <span className="text-muted-foreground">
                    Share my name and link visits with this club's owner as a referral, not as a
                    confirmed membership.
                  </span>
                </label>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {linksQuery.isLoading && (
                  <p className="text-sm text-muted-foreground">Loading approved links…</p>
                )}
                {linksQuery.isError && (
                  <p className="text-sm text-destructive">
                    Unable to load club links: {linksQuery.error.message}
                  </p>
                )}
                {visibleLinks.map((link) => (
                  <Button key={link.id} asChild variant="outline" className="rounded-xl">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      onClick={() => {
                        if (link.review_status === "approved" && userQuery.data && shareReferral) {
                          referralMutation.mutate(link.id);
                        }
                      }}
                    >
                      {linkLabel(link.platform)} <ExternalLink className="ml-2 h-3.5 w-3.5" />
                    </a>
                  </Button>
                ))}
                {visibleLinks.some((link) => link.review_status === "pending") && (
                  <Badge variant="secondary" className="self-center">
                    Link pending review
                  </Badge>
                )}
                {!linksQuery.isLoading && !linksQuery.isError && visibleLinks.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No approved community links are available yet.
                  </p>
                )}
              </div>
            </section>
          </div>
          <aside className="space-y-4">
            <section className="rounded-2xl border bg-card p-5">
              <h2 className="flex items-center gap-2 font-display font-semibold">
                <Users className="h-4 w-4 text-primary" /> Join thoughtfully
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Review any eligibility requirements before using an external link. CampOne doesn't
                verify membership in external groups.
              </p>
            </section>
            <section className="rounded-2xl border bg-card p-5">
              <h2 className="font-display font-semibold">Something look wrong?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Report a fake listing, suspicious link, or inappropriate content.
              </p>
              {!reportOpen ? (
                <Button
                  variant="outline"
                  className="mt-4 w-full"
                  disabled={!userQuery.data}
                  onClick={() => setReportOpen(true)}
                >
                  <Flag className="mr-2 h-4 w-4" />
                  Report Club
                </Button>
              ) : (
                <form
                  className="mt-4 space-y-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    reportMutation.mutate();
                  }}
                >
                  <div className="space-y-1">
                    <Label htmlFor="report-reason">Reason</Label>
                    <select
                      id="report-reason"
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                    >
                      <option value="fake">Fake or impersonated club</option>
                      <option value="suspicious_link">Suspicious external link</option>
                      <option value="misleading_affiliation">
                        Misleading institution affiliation
                      </option>
                      <option value="inappropriate">Inappropriate content</option>
                      <option value="scam">Scam or fraudulent activity</option>
                      <option value="duplicate">Duplicate listing</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="report-description">Details</Label>
                    <Textarea
                      id="report-description"
                      minLength={10}
                      maxLength={2000}
                      required
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                    />
                  </div>
                  <Button
                    className="w-full"
                    disabled={reportMutation.isPending || description.trim().length < 10}
                  >
                    {reportMutation.isPending ? "Submitting…" : "Submit report"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={() => setReportOpen(false)}
                  >
                    Cancel
                  </Button>
                </form>
              )}
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function linkLabel(platform: string): string {
  switch (platform) {
    case "whatsapp":
      return "Join WhatsApp";
    case "instagram":
      return "Visit Instagram";
    case "discord":
      return "Open Discord";
    case "registration":
      return "Register";
    default:
      return "Open Website";
  }
}
