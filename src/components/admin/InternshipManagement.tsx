import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDownUp,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Download,
  FileUp,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { useProfile } from "@/hooks/use-profile";
import {
  INTERNSHIP_CATEGORIES,
  INTERNSHIP_CSV_TEMPLATE,
  isValidHttpUrl,
  isValidIsoDate,
  validateInternshipCsv,
  type ValidatedInternshipImport,
} from "@/lib/internship-admin-tools";

type Listing = Database["public"]["Tables"]["internship_listings"]["Row"];
type Source = Database["public"]["Tables"]["internship_sources"]["Row"];
type Apprenticeship = Database["public"]["Tables"]["apprenticeship_listings"]["Row"];
type ListingStatus = "draft" | "active" | "inactive";
type VerificationStatus = "pending" | "verified" | "rejected";

const PAGE_SIZE = 12;

function indiaToday(): string {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    date.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function indiaDateAfter(days: number): string {
  const date = new Date(`${indiaToday()}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : "The request failed.";
}

function display(value: string | null | undefined): string {
  return value?.trim() || "Not provided";
}

function dateLabel(value: string | null | undefined): string {
  if (!value) return "Not provided";
  const date = new Date(`${value.slice(0, 10)}T12:00:00+05:30`);
  return Number.isNaN(date.getTime())
    ? "Not provided"
    : new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeZone: "Asia/Kolkata",
      }).format(date);
}

function splitList(value: string): string[] {
  return value
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function InternshipManagement() {
  const { data: profile, isLoading } = useProfile();

  if (isLoading) return <p className="p-6 text-muted-foreground">Checking administrator access…</p>;
  if (!profile?.roles.includes("admin")) {
    return (
      <div className="rounded-xl border border-blue-100 bg-[#EAF4FF] p-6 text-sm text-[#172B4D]">
        Internship management is available to CampOne site administrators only.
      </div>
    );
  }

  return <InternshipAdminConsole />;
}

function InternshipAdminConsole() {
  const [activeTab, setActiveTab] = useState("dashboard");
  return (
    <div className="min-w-0 space-y-5">
      <div className="rounded-2xl border border-blue-100 bg-[#EAF4FF] p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          CampOne administration
        </p>
        <h2 className="mt-1 text-xl font-semibold text-[#172B4D] sm:text-2xl">
          Internship Management
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Curate, verify, publish, and maintain national opportunity listings.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="min-w-0 space-y-5">
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1 bg-[#DCEEFF] p-1 sm:grid-cols-4 xl:grid-cols-8">
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="dashboard"
          >
            Dashboard
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="manage"
          >
            Manage
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="add"
          >
            Add internship
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="portals"
          >
            Portals
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="apprenticeships"
          >
            Apprenticeships
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="expiry"
          >
            Expiring / expired
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="import"
          >
            CSV import
          </TabsTrigger>
          <TabsTrigger
            className="min-w-0 whitespace-normal px-2 py-2 text-xs leading-tight sm:text-sm"
            value="activity"
          >
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <AdminDashboard />
        </TabsContent>
        <TabsContent value="manage">
          <ManageInternships />
        </TabsContent>
        <TabsContent value="add">
          <InternshipEditor
            key="new"
            onCancel={() => setActiveTab("manage")}
            onSaved={() => setActiveTab("manage")}
          />
        </TabsContent>
        <TabsContent value="portals">
          <PortalManagement />
        </TabsContent>
        <TabsContent value="apprenticeships">
          <ApprenticeshipManagement />
        </TabsContent>
        <TabsContent value="expiry">
          <ExpiryQueue />
        </TabsContent>
        <TabsContent value="import">
          <CsvImport />
        </TabsContent>
        <TabsContent value="activity">
          <ActivityHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function useAdminRefresh() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["internship-admin"] });
}

function AdminDashboard() {
  const stats = useQuery({
    queryKey: ["internship-admin", "dashboard", indiaToday()],
    queryFn: async () => {
      const today = indiaToday();
      const soonDate = indiaDateAfter(7);

      const [active, sources, expiring, expired, apprenticeships, cleanup] = await Promise.all([
        supabase
          .from("internship_listings")
          .select("id", { count: "exact", head: true })
          .eq("status", "active")
          .eq("verification_status", "verified")
          .gte("application_deadline", today),
        supabase.from("internship_sources").select("id", { count: "exact", head: true }),
        supabase
          .from("internship_listings")
          .select("id", { count: "exact", head: true })
          .eq("status", "active")
          .eq("verification_status", "verified")
          .gte("application_deadline", today)
          .lte("application_deadline", soonDate),
        supabase
          .from("internship_listings")
          .select("id", { count: "exact", head: true })
          .not("published_at", "is", null)
          .lt("application_deadline", today),
        supabase.from("apprenticeship_listings").select("id", { count: "exact", head: true }),
        supabase
          .from("internship_cleanup_runs")
          .select("deleted_count, executed_at")
          .order("executed_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      const failed = [active, sources, expiring, expired, apprenticeships, cleanup].find(
        (result) => result.error,
      );
      if (failed?.error) throw failed.error;
      return {
        active: active.count ?? 0,
        sources: sources.count ?? 0,
        expiring: expiring.count ?? 0,
        expired: expired.count ?? 0,
        apprenticeships: apprenticeships.count ?? 0,
        cleanup: cleanup.data,
      };
    },
  });

  if (stats.isError) {
    return (
      <AdminError
        message="Dashboard counts could not be loaded."
        details={errorText(stats.error)}
        retry={stats.refetch}
      />
    );
  }

  const items = [
    ["Active internships", stats.data?.active, BriefcaseBusiness],
    ["Official portals", stats.data?.sources, Building2],
    ["Expiring in 7 days", stats.data?.expiring, CalendarClock],
    ["Expired / awaiting cleanup", stats.data?.expired, Trash2],
    ["Total apprenticeships", stats.data?.apprenticeships, BadgeCheck],
  ] as const;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {items.map(([label, count, Icon]) => (
          <Card key={label} className="border-blue-100">
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums text-[#172B4D]">
                  {stats.isLoading ? "—" : (count ?? 0).toLocaleString("en-IN")}
                </p>
              </div>
              <span className="rounded-xl bg-[#DCEEFF] p-2.5 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle className="text-base">Expired listing cleanup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>
            The migration schedules an hourly database cleanup only when <code>pg_cron</code> is
            already installed. Student access is deadline-filtered independently of that job.
          </p>
          <p>
            Last logged run:{" "}
            {stats.data?.cleanup
              ? `${dateLabel(stats.data.cleanup.executed_at)} (${stats.data.cleanup.deleted_count} deleted)`
              : "No cleanup run recorded"}
          </p>
          <p className="text-xs">
            Drafts are retained. Cleanup permanently deletes only listings with a publication
            timestamp whose deadline has passed in Asia/Kolkata.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function ManageInternships() {
  const refresh = useAdminRefresh();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<"application_deadline" | "title" | "created_at">("created_at");
  const [ascending, setAscending] = useState(false);
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<{ record: Listing | null; duplicate: boolean } | null>(
    null,
  );
  const [viewing, setViewing] = useState<Listing | null>(null);

  const listings = useQuery({
    queryKey: ["internship-admin", "list", search, status, sort, ascending, page],
    queryFn: async () => {
      let query = supabase
        .from("internship_listings")
        .select("*", { count: "exact" })
        .order(sort, { ascending })
        .range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (status) query = query.eq("status", status);
      const safeSearch = search.trim().replace(/[,()%\\"]/g, "");
      if (safeSearch) {
        query = query.or(
          `title.ilike.%${safeSearch}%,organisation_name.ilike.%${safeSearch}%,company.ilike.%${safeSearch}%`,
        );
      }
      const { data, error, count } = await query;
      if (error) throw error;
      return { rows: data, count: count ?? 0 };
    },
  });

  async function changeStatus(record: Listing, next: ListingStatus) {
    if (next === "active" && record.verification_status !== "verified") {
      toast.error("Verify the opportunity before publishing.");
      return;
    }
    const { error } = await supabase
      .from("internship_listings")
      .update({ status: next })
      .eq("id", record.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(next === "active" ? "Internship published." : "Internship unpublished.");
    await refresh();
  }

  async function deleteListing(record: Listing) {
    if (!window.confirm(`Permanently delete "${record.title}"?`)) return;
    const { error } = await supabase.from("internship_listings").delete().eq("id", record.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Internship deleted.");
    await refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            aria-label="Search internship management"
            className="pl-9"
            placeholder="Search title or organisation"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />
        </div>
        <select
          aria-label="Filter by publication status"
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm sm:w-auto"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(0);
          }}
        >
          <option value="">All statuses</option>
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="expired">Expired legacy</option>
        </select>
        <select
          aria-label="Sort internship listings"
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm sm:w-auto"
          value={sort}
          onChange={(event) =>
            setSort(event.target.value as "application_deadline" | "title" | "created_at")
          }
        >
          <option value="created_at">Created date</option>
          <option value="application_deadline">Deadline</option>
          <option value="title">Title</option>
        </select>
        <Button
          type="button"
          variant="outline"
          aria-label={`Sort ${ascending ? "descending" : "ascending"}`}
          onClick={() => setAscending((value) => !value)}
        >
          <ArrowDownUp className="h-4 w-4" />
        </Button>
      </div>

      {listings.isError ? (
        <AdminError
          message="Internship listings could not be loaded."
          details={errorText(listings.error)}
          retry={listings.refetch}
        />
      ) : listings.isLoading ? (
        <p className="p-6 text-center text-sm text-muted-foreground">Loading listings…</p>
      ) : (
        <>
          <div className="space-y-3 xl:hidden">
            {listings.data?.rows.map((record) => (
              <Card key={record.id} className="border-blue-100">
                <CardContent className="space-y-3 p-4">
                  <div className="min-w-0">
                    <p className="break-words font-semibold text-[#172B4D]">{record.title}</p>
                    <p className="mt-1 break-words text-sm text-slate-600">
                      {record.organisation_name || record.company || "Not provided"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge value={record.verification_status} />
                    <StatusBadge value={record.status} />
                  </div>
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                    <div className="min-w-0">
                      <dt className="text-xs text-slate-500">Category</dt>
                      <dd className="break-words">{record.category ?? "Not provided"}</dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs text-slate-500">Location</dt>
                      <dd className="break-words">
                        {[record.city, record.state].filter(Boolean).join(", ") || "Not provided"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Deadline</dt>
                      <dd>{dateLabel(record.application_deadline)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Created</dt>
                      <dd>{dateLabel(record.created_at)}</dd>
                    </div>
                  </dl>
                  <div className="grid grid-cols-2 gap-2 border-t border-blue-50 pt-3">
                    <Button size="sm" variant="outline" onClick={() => setViewing(record)}>
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditing({ record, duplicate: false })}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditing({ record, duplicate: true })}
                    >
                      Duplicate
                    </Button>
                    {record.status === "active" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => void changeStatus(record, "inactive")}
                      >
                        Unpublish
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-[#2563EB] text-white hover:bg-blue-700"
                        onClick={() => void changeStatus(record, "active")}
                      >
                        Publish
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="destructive"
                      className="col-span-2"
                      onClick={() => void deleteListing(record)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {!listings.data?.rows.length ? (
              <p className="rounded-xl border border-blue-100 bg-white p-6 text-center text-sm text-muted-foreground">
                No matching internship records.
              </p>
            ) : null}
          </div>
          <div className="hidden overflow-x-auto rounded-xl border border-blue-100 bg-white xl:block">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-[#EAF4FF] text-[#172B4D]">
                <tr>
                  <th className="p-3">Internship</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Deadline</th>
                  <th className="p-3">Verification</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Created</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.data?.rows.map((record) => (
                  <tr key={record.id} className="border-t border-blue-50 align-top">
                    <td className="p-3">
                      <p className="font-medium text-[#172B4D]">{record.title}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.organisation_name || record.company || "Not provided"}
                      </p>
                    </td>
                    <td className="p-3">{record.category ?? "Not provided"}</td>
                    <td className="p-3">
                      {[record.city, record.state].filter(Boolean).join(", ") || "Not provided"}
                    </td>
                    <td className="p-3">{dateLabel(record.application_deadline)}</td>
                    <td className="p-3">
                      <StatusBadge value={record.verification_status} />
                    </td>
                    <td className="p-3">
                      <StatusBadge value={record.status} />
                    </td>
                    <td className="p-3">{dateLabel(record.created_at)}</td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1.5">
                        <Button size="sm" variant="outline" onClick={() => setViewing(record)}>
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditing({ record, duplicate: false })}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditing({ record, duplicate: true })}
                        >
                          Duplicate
                        </Button>
                        {record.status === "active" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void changeStatus(record, "inactive")}
                          >
                            Unpublish
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            className="bg-[#2563EB] text-white hover:bg-blue-700"
                            onClick={() => void changeStatus(record, "active")}
                          >
                            Publish
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => void deleteListing(record)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!listings.data?.rows.length ? (
                  <tr>
                    <td className="p-8 text-center text-muted-foreground" colSpan={8}>
                      No matching internship records.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-center sm:text-left">
              {listings.data?.count ?? 0} records · Page {page + 1} of{" "}
              {Math.max(1, Math.ceil((listings.data?.count ?? 0) / PAGE_SIZE))}
            </span>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                disabled={page === 0}
                onClick={() => setPage((value) => value - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                disabled={(page + 1) * PAGE_SIZE >= (listings.data?.count ?? 0)}
                onClick={() => setPage((value) => value + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] max-w-5xl overflow-y-auto rounded-xl p-4 sm:max-h-[92dvh] sm:p-6">
          <DialogHeader>
            <DialogTitle>
              {editing?.duplicate ? "Duplicate internship" : "Edit internship"}
            </DialogTitle>
          </DialogHeader>
          {editing ? (
            <InternshipEditor
              key={`${editing.record?.id ?? "new"}-${editing.duplicate}`}
              record={editing.record}
              duplicate={editing.duplicate}
              onCancel={() => setEditing(null)}
              onSaved={() => {
                setEditing(null);
                void refresh();
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
      <Dialog open={Boolean(viewing)} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] overflow-y-auto rounded-xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>{viewing?.title}</DialogTitle>
          </DialogHeader>
          {viewing ? (
            <div className="space-y-3 text-sm">
              <p className="font-medium">
                {viewing.organisation_name || viewing.company || "Not provided"}
              </p>
              <p className="whitespace-pre-wrap">{display(viewing.description)}</p>
              <p>Category: {display(viewing.category)}</p>
              <p>Deadline: {dateLabel(viewing.application_deadline)}</p>
              <p>Verification: {viewing.verification_status}</p>
              <p>Status: {viewing.status}</p>
              <a
                className="break-all text-blue-700 underline"
                href={viewing.application_url ?? viewing.apply_url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {viewing.application_url ?? viewing.apply_url ?? "Application URL not provided"}
              </a>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

type InternshipFormState = {
  title: string;
  organisation_name: string;
  organisation_logo: string;
  category: string;
  description: string;
  source_id: string;
  internship_type: string;
  eligible_streams: string;
  eligible_courses: string;
  eligible_years: string;
  required_skills: string;
  location: string;
  state: string;
  city: string;
  country: string;
  work_mode: string;
  duration: string;
  stipend_amount: string;
  stipend_type: string;
  positions: string;
  eligibility: string;
  application_url: string;
  source_url: string;
  application_deadline: string;
  contact_information: string;
  verification_status: VerificationStatus;
  admin_notes: string;
};

function emptyInternshipForm(): InternshipFormState {
  return {
    title: "",
    organisation_name: "",
    organisation_logo: "",
    category: "government",
    description: "",
    source_id: "",
    internship_type: "",
    eligible_streams: "",
    eligible_courses: "",
    eligible_years: "",
    required_skills: "",
    location: "",
    state: "",
    city: "",
    country: "India",
    work_mode: "",
    duration: "",
    stipend_amount: "",
    stipend_type: "not_disclosed",
    positions: "",
    eligibility: "",
    application_url: "",
    source_url: "",
    application_deadline: "",
    contact_information: "",
    verification_status: "pending",
    admin_notes: "",
  };
}

function internshipFormFromRecord(record: Listing, duplicate: boolean): InternshipFormState {
  return {
    title: duplicate ? `${record.title} (copy)` : record.title,
    organisation_name: record.organisation_name || record.company || "",
    organisation_logo: record.organisation_logo ?? "",
    category: record.category ?? "other",
    description: record.description ?? "",
    source_id: record.source_id ?? "",
    internship_type: record.internship_type ?? "",
    eligible_streams: record.eligible_streams.join("; "),
    eligible_courses: record.eligible_courses.join("; "),
    eligible_years: record.eligible_years.join("; "),
    required_skills: record.required_skills.join("; "),
    location: record.location ?? "",
    state: record.state ?? "",
    city: record.city ?? "",
    country: record.country || "India",
    work_mode: record.work_mode ?? "",
    duration: record.duration ?? "",
    stipend_amount: record.stipend_amount?.toString() ?? "",
    stipend_type: record.stipend_type || "not_disclosed",
    positions: record.positions?.toString() ?? "",
    eligibility: record.eligibility ?? "",
    application_url: duplicate ? "" : (record.application_url ?? record.apply_url ?? ""),
    source_url: record.source_url ?? "",
    application_deadline: record.application_deadline ?? record.deadline ?? "",
    contact_information: record.contact_information ?? "",
    verification_status: (duplicate ? "pending" : record.verification_status) as VerificationStatus,
    admin_notes: duplicate ? "" : (record.admin_notes ?? ""),
  };
}

function InternshipEditor({
  record,
  duplicate = false,
  onCancel,
  onSaved,
}: {
  record?: Listing | null;
  duplicate?: boolean;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const queryClient = useQueryClient();
  const sources = useQuery({
    queryKey: ["internship-admin", "sources", "for-listing"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("internship_sources")
        .select("id, name")
        .order("name");
      if (error) throw error;
      return data;
    },
  });
  const [form, setForm] = useState(() =>
    record ? internshipFormFromRecord(record, duplicate) : emptyInternshipForm(),
  );
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);

  function set<Key extends keyof InternshipFormState>(key: Key, value: InternshipFormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(status: ListingStatus) {
    if (!form.title.trim() || !form.organisation_name.trim() || !form.description.trim()) {
      toast.error("Title, organisation, and description are required.");
      return;
    }
    if (
      !form.category ||
      !INTERNSHIP_CATEGORIES.includes(form.category as (typeof INTERNSHIP_CATEGORIES)[number])
    ) {
      toast.error("Choose a valid internship category.");
      return;
    }
    if (!isValidHttpUrl(form.application_url)) {
      toast.error("Enter a valid HTTP(S) application URL.");
      return;
    }
    if (!isValidHttpUrl(form.source_url)) {
      toast.error("Enter a valid HTTP(S) source announcement URL.");
      return;
    }
    if (!isValidIsoDate(form.application_deadline)) {
      toast.error("Enter a valid application deadline.");
      return;
    }
    if (form.organisation_logo && !isValidHttpUrl(form.organisation_logo)) {
      toast.error("Organisation logo must be a valid HTTP(S) URL.");
      return;
    }
    const stipend = form.stipend_amount ? Number(form.stipend_amount) : null;
    const positions = form.positions ? Number(form.positions) : null;
    if (stipend !== null && (!Number.isFinite(stipend) || stipend < 0)) {
      toast.error("Stipend must be a non-negative number.");
      return;
    }
    if (positions !== null && (!Number.isInteger(positions) || positions < 1)) {
      toast.error("Positions must be a positive whole number.");
      return;
    }
    if (status === "active" && form.verification_status !== "verified") {
      toast.error("Only verified internships can be published.");
      return;
    }

    setSaving(true);
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!userData.user) throw new Error("Your session has expired. Sign in again.");

      const payload: Database["public"]["Tables"]["internship_listings"]["Insert"] = {
        title: form.title.trim(),
        organisation_name: form.organisation_name.trim(),
        organisation_logo: form.organisation_logo.trim() || null,
        description: form.description.trim(),
        category: form.category,
        source_id: form.source_id || null,
        internship_type: form.internship_type.trim() || null,
        eligible_streams: splitList(form.eligible_streams),
        eligible_courses: splitList(form.eligible_courses),
        eligible_years: splitList(form.eligible_years),
        required_skills: splitList(form.required_skills),
        location: form.location.trim() || null,
        city: form.city.trim() || null,
        state: form.state.trim() || null,
        country: form.country.trim() || "India",
        work_mode: form.work_mode || null,
        duration: form.duration.trim() || null,
        stipend_amount: stipend,
        stipend_type: form.stipend_type,
        positions,
        eligibility: form.eligibility.trim() || null,
        application_url: form.application_url.trim(),
        source_url: form.source_url.trim(),
        application_deadline: form.application_deadline,
        contact_information: form.contact_information.trim() || null,
        verification_status: form.verification_status,
        admin_notes: form.admin_notes.trim() || null,
        status,
        company: form.organisation_name.trim(),
        apply_url: form.application_url.trim(),
        deadline: form.application_deadline,
        academic_streams: splitList(form.eligible_streams),
        skills: splitList(form.required_skills),
      };

      const result =
        record && !duplicate
          ? await supabase.from("internship_listings").update(payload).eq("id", record.id)
          : await supabase.from("internship_listings").insert({
              ...payload,
              created_by: userData.user.id,
            });
      if (result.error) throw result.error;
      toast.success(status === "active" ? "Internship published." : "Draft saved.");
      await queryClient.invalidateQueries({ queryKey: ["internship-admin"] });
      onSaved();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <FormSection title="Basic information">
          <TextInput
            label="Internship title *"
            value={form.title}
            onChange={(value) => set("title", value)}
          />
          <TextInput
            label="Organisation name *"
            value={form.organisation_name}
            onChange={(value) => set("organisation_name", value)}
          />
          <TextInput
            label="Organisation logo URL"
            value={form.organisation_logo}
            onChange={(value) => set("organisation_logo", value)}
          />
          <SelectField
            label="Category *"
            value={form.category}
            onChange={(value) => set("category", value)}
            options={INTERNSHIP_CATEGORIES.map((item) => [item, item.replaceAll("_", " ")])}
          />
          <TextAreaInput
            label="Description *"
            value={form.description}
            onChange={(value) => set("description", value)}
          />
          <SelectField
            label="Source portal"
            value={form.source_id}
            onChange={(value) => set("source_id", value)}
            options={[
              ["", "No portal linked"],
              ...(sources.data ?? []).map((source) => [source.id, source.name] as [string, string]),
            ]}
          />
          {sources.isError ? (
            <p className="text-xs text-destructive">
              Source portals could not be loaded: {errorText(sources.error)}
            </p>
          ) : null}
        </FormSection>

        <FormSection title="Opportunity details">
          <TextInput
            label="Internship type"
            value={form.internship_type}
            onChange={(value) => set("internship_type", value)}
          />
          <TextInput
            label="Eligible streams (separate with ;)"
            value={form.eligible_streams}
            onChange={(value) => set("eligible_streams", value)}
          />
          <TextInput
            label="Eligible courses (separate with ;)"
            value={form.eligible_courses}
            onChange={(value) => set("eligible_courses", value)}
          />
          <TextInput
            label="Eligible years (separate with ;)"
            value={form.eligible_years}
            onChange={(value) => set("eligible_years", value)}
          />
          <TextInput
            label="Required skills (separate with ;)"
            value={form.required_skills}
            onChange={(value) => set("required_skills", value)}
          />
          <TextInput
            label="Location"
            value={form.location}
            onChange={(value) => set("location", value)}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextInput label="State" value={form.state} onChange={(value) => set("state", value)} />
            <TextInput label="City" value={form.city} onChange={(value) => set("city", value)} />
          </div>
          <TextInput
            label="Country"
            value={form.country}
            onChange={(value) => set("country", value)}
          />
          <SelectField
            label="Work mode"
            value={form.work_mode}
            onChange={(value) => set("work_mode", value)}
            options={[
              ["", "Not provided"],
              ["remote", "Remote"],
              ["hybrid", "Hybrid"],
              ["on_site", "On-site"],
            ]}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextInput
              label="Duration"
              value={form.duration}
              onChange={(value) => set("duration", value)}
            />
            <TextInput
              label="Number of positions"
              type="number"
              value={form.positions}
              onChange={(value) => set("positions", value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextInput
              label="Stipend amount (INR)"
              type="number"
              value={form.stipend_amount}
              onChange={(value) => set("stipend_amount", value)}
            />
            <SelectField
              label="Stipend type"
              value={form.stipend_type}
              onChange={(value) => set("stipend_type", value)}
              options={[
                ["paid", "Paid"],
                ["unpaid", "Unpaid"],
                ["not_disclosed", "Not disclosed"],
              ]}
            />
          </div>
          <TextAreaInput
            label="Eligibility instructions"
            value={form.eligibility}
            onChange={(value) => set("eligibility", value)}
          />
        </FormSection>

        <FormSection title="Application">
          <TextInput
            label="Application URL *"
            value={form.application_url}
            onChange={(value) => set("application_url", value)}
          />
          <TextInput
            label="Source announcement URL *"
            value={form.source_url}
            onChange={(value) => set("source_url", value)}
          />
          <TextInput
            label="Application deadline *"
            type="date"
            value={form.application_deadline}
            onChange={(value) => set("application_deadline", value)}
          />
          <TextInput
            label="Contact information (optional)"
            value={form.contact_information}
            onChange={(value) => set("contact_information", value)}
          />
        </FormSection>

        <FormSection title="Verification and publishing">
          <SelectField
            label="Verification status"
            value={form.verification_status}
            onChange={(value) => set("verification_status", value as VerificationStatus)}
            options={[
              ["pending", "Pending"],
              ["verified", "Verified"],
              ["rejected", "Rejected"],
            ]}
          />
          <TextAreaInput
            label="Admin notes"
            value={form.admin_notes}
            onChange={(value) => set("admin_notes", value)}
          />
          <p className="text-xs text-slate-500">
            Verification user and timestamp are written by the database when an administrator
            verifies the listing.
          </p>
        </FormSection>
      </div>

      {preview ? (
        <Card className="border-blue-200 bg-[#EAF4FF]">
          <CardHeader>
            <CardTitle>Preview · {form.title || "Untitled internship"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              {form.organisation_name || "Not provided"} · {form.category.replaceAll("_", " ")}
            </p>
            <p>{form.description || "Not provided"}</p>
            <p>
              Deadline: {dateLabel(form.application_deadline)} · Status: {form.verification_status}
            </p>
          </CardContent>
        </Card>
      ) : null}
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          className="w-full sm:w-auto"
          variant="outline"
          onClick={() => setPreview((value) => !value)}
        >
          {preview ? "Hide preview" : "Preview"}
        </Button>
        <Button className="w-full sm:w-auto" variant="outline" disabled={saving} onClick={onCancel}>
          Cancel
        </Button>
        <Button
          className="w-full sm:w-auto"
          variant="outline"
          disabled={saving}
          onClick={() => void save("draft")}
        >
          Save as Draft
        </Button>
        <Button
          disabled={saving}
          className="w-full bg-[#2563EB] text-white hover:bg-blue-700 sm:w-auto"
          onClick={() => void save("active")}
        >
          {saving ? "Saving…" : "Publish Internship"}
        </Button>
      </div>
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 rounded-xl border border-blue-100 bg-white p-4">
      <h3 className="font-semibold text-[#172B4D]">{title}</h3>
      {children}
    </section>
  );
}

function TextInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <Input
        type={type}
        min={type === "number" ? "0" : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function TextAreaInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <textarea
        className="min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <select
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map(([option, labelText]) => (
          <option key={option || "empty"} value={option}>
            {labelText}
          </option>
        ))}
      </select>
    </label>
  );
}

function PortalManagement() {
  const refresh = useAdminRefresh();
  const [editing, setEditing] = useState<Source | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [internshipUrl, setInternshipUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [category, setCategory] = useState("government");
  const [country, setCountry] = useState("India");
  const [state, setState] = useState("");
  const [location, setLocation] = useState("");
  const [verification, setVerification] = useState<VerificationStatus>("pending");
  const [lastChecked, setLastChecked] = useState("");
  const [active, setActive] = useState(true);

  const portals = useQuery({
    queryKey: ["internship-admin", "portals"],
    queryFn: async () => {
      const { data, error } = await supabase.from("internship_sources").select("*").order("name");
      if (error) throw error;
      return data;
    },
  });

  function resetForm() {
    setEditing(null);
    setName("");
    setDescription("");
    setWebsiteUrl("");
    setInternshipUrl("");
    setLogoUrl("");
    setCategory("government");
    setCountry("India");
    setState("");
    setLocation("");
    setVerification("pending");
    setLastChecked("");
    setActive(true);
  }

  function editPortal(portal: Source) {
    setEditing(portal);
    setName(portal.name);
    setDescription(portal.description ?? "");
    setWebsiteUrl(portal.website_url);
    setInternshipUrl(portal.internship_url ?? "");
    setLogoUrl(portal.logo_url ?? "");
    setCategory(portal.category);
    setCountry(portal.country);
    setState(portal.state ?? "");
    setLocation(portal.location ?? "");
    setVerification(portal.verification_status as VerificationStatus);
    setLastChecked(portal.last_checked_at?.slice(0, 10) ?? "");
    setActive(portal.is_active);
  }

  async function savePortal(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !isValidHttpUrl(websiteUrl)) {
      toast.error("Enter a portal name and valid official website URL.");
      return;
    }
    if (
      (internshipUrl && !isValidHttpUrl(internshipUrl)) ||
      (logoUrl && !isValidHttpUrl(logoUrl))
    ) {
      toast.error("Internship and logo links must be valid HTTP(S) URLs.");
      return;
    }
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!userData.user) throw new Error("Your session has expired. Sign in again.");
      const values: Omit<
        Database["public"]["Tables"]["internship_sources"]["Insert"],
        "created_by"
      > = {
        name: name.trim(),
        description: description.trim() || null,
        website_url: websiteUrl.trim(),
        internship_url: internshipUrl.trim() || null,
        logo_url: logoUrl.trim() || null,
        category,
        country: country.trim() || "India",
        state: state.trim() || null,
        location: location.trim() || null,
        verification_status: verification,
        last_checked_at: lastChecked
          ? new Date(`${lastChecked}T12:00:00+05:30`).toISOString()
          : null,
        is_active: active,
      };
      const result = editing
        ? await supabase.from("internship_sources").update(values).eq("id", editing.id)
        : await supabase.from("internship_sources").insert({
            ...values,
            created_by: userData.user.id,
          });
      if (result.error) throw result.error;
      toast.success(editing ? "Portal updated." : "Portal added.");
      resetForm();
      await refresh();
    } catch (error) {
      toast.error(errorText(error));
    }
  }

  async function deletePortal(portal: Source) {
    const [internships, apprenticeships] = await Promise.all([
      supabase
        .from("internship_listings")
        .select("id", { count: "exact", head: true })
        .eq("source_id", portal.id),
      supabase
        .from("apprenticeship_listings")
        .select("id", { count: "exact", head: true })
        .eq("source_id", portal.id),
    ]);
    if (internships.error || apprenticeships.error) {
      toast.error(
        internships.error?.message ??
          apprenticeships.error?.message ??
          "Could not check portal dependencies.",
      );
      return;
    }
    if ((internships.count ?? 0) + (apprenticeships.count ?? 0) > 0) {
      toast.error("This portal has linked opportunities. Deactivate it instead of deleting it.");
      return;
    }
    if (!window.confirm(`Delete portal "${portal.name}"?`)) return;
    const { error } = await supabase.from("internship_sources").delete().eq("id", portal.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Portal deleted.");
    await refresh();
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)]">
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle>{editing ? "Edit official portal" : "Add official portal"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-3" onSubmit={(event) => void savePortal(event)}>
            <TextInput label="Organisation name *" value={name} onChange={setName} />
            <TextAreaInput label="Description" value={description} onChange={setDescription} />
            <TextInput label="Official website URL *" value={websiteUrl} onChange={setWebsiteUrl} />
            <TextInput label="Internship URL" value={internshipUrl} onChange={setInternshipUrl} />
            <TextInput label="Logo URL" value={logoUrl} onChange={setLogoUrl} />
            <SelectField
              label="Category"
              value={category}
              onChange={setCategory}
              options={INTERNSHIP_CATEGORIES.map((item) => [item, item.replaceAll("_", " ")])}
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <TextInput label="Country" value={country} onChange={setCountry} />
              <TextInput label="State" value={state} onChange={setState} />
            </div>
            <TextInput label="Location" value={location} onChange={setLocation} />
            <SelectField
              label="Verification"
              value={verification}
              onChange={(value) => setVerification(value as VerificationStatus)}
              options={[
                ["pending", "Pending"],
                ["verified", "Verified"],
                ["rejected", "Rejected"],
              ]}
            />
            <TextInput
              label="Last checked"
              type="date"
              value={lastChecked}
              onChange={setLastChecked}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={active}
                onChange={(event) => setActive(event.target.checked)}
              />
              Portal is active
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="submit"
                className="w-full bg-[#2563EB] text-white hover:bg-blue-700 sm:w-auto"
              >
                {editing ? "Save portal" : "Add portal"}
              </Button>
              {editing ? (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={resetForm}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {portals.isError ? (
          <AdminError
            message="Portals could not be loaded."
            details={errorText(portals.error)}
            retry={portals.refetch}
          />
        ) : null}
        {(portals.data ?? []).map((portal) => (
          <Card key={portal.id} className="border-blue-100">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium text-[#172B4D]">{portal.name}</p>
                <p className="truncate text-xs text-slate-500">{portal.website_url}</p>
                <div className="mt-2 flex gap-2">
                  <StatusBadge value={portal.verification_status} />
                  <StatusBadge value={portal.is_active ? "active" : "inactive"} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <Button
                  className="w-full sm:w-auto"
                  size="sm"
                  variant="outline"
                  onClick={() => editPortal(portal)}
                >
                  Edit
                </Button>
                <Button
                  className="w-full sm:w-auto"
                  size="sm"
                  variant="outline"
                  onClick={() => void deletePortal(portal)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ApprenticeshipManagement() {
  const refresh = useAdminRefresh();
  const [editing, setEditing] = useState<Apprenticeship | null>(null);
  const [title, setTitle] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [eligibility, setEligibility] = useState("");
  const [duration, setDuration] = useState("");
  const [stipend, setStipend] = useState("");
  const [eligibleStreams, setEligibleStreams] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [sourceId, setSourceId] = useState("");
  const [applicationUrl, setApplicationUrl] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [deadline, setDeadline] = useState("");
  const [verification, setVerification] = useState<VerificationStatus>("pending");
  const [status, setStatus] = useState<ListingStatus>("draft");

  const records = useQuery({
    queryKey: ["internship-admin", "apprenticeships"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("apprenticeship_listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const sources = useQuery({
    queryKey: ["internship-admin", "sources", "for-apprenticeship"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("internship_sources")
        .select("id, name")
        .order("name");
      if (error) throw error;
      return data;
    },
  });

  function clearForm() {
    setEditing(null);
    setTitle("");
    setOrganisation("");
    setDescription("");
    setLocation("");
    setCity("");
    setState("");
    setEligibility("");
    setDuration("");
    setStipend("");
    setEligibleStreams("");
    setRequiredSkills("");
    setSourceId("");
    setApplicationUrl("");
    setSourceUrl("");
    setDeadline("");
    setVerification("pending");
    setStatus("draft");
  }

  function editRecord(record: Apprenticeship) {
    setEditing(record);
    setTitle(record.title);
    setOrganisation(record.organisation_name);
    setDescription(record.description);
    setLocation(record.location ?? "");
    setCity(record.city ?? "");
    setState(record.state ?? "");
    setEligibility(record.eligibility ?? "");
    setDuration(record.duration ?? "");
    setStipend(record.stipend_amount?.toString() ?? "");
    setEligibleStreams(record.eligible_streams.join("; "));
    setRequiredSkills(record.required_skills.join("; "));
    setSourceId(record.source_id ?? "");
    setApplicationUrl(record.application_url);
    setSourceUrl(record.source_url);
    setDeadline(record.application_deadline);
    setVerification(record.verification_status as VerificationStatus);
    setStatus(record.status as ListingStatus);
  }

  async function saveApprenticeship(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !organisation.trim() || !description.trim()) {
      toast.error("Title, organisation, and description are required.");
      return;
    }
    if (
      !isValidHttpUrl(applicationUrl) ||
      !isValidHttpUrl(sourceUrl) ||
      !isValidIsoDate(deadline)
    ) {
      toast.error("Provide valid application/source URLs and a valid deadline.");
      return;
    }
    if (status === "active" && verification !== "verified") {
      toast.error("Only verified apprenticeship records can be published.");
      return;
    }
    const amount = stipend ? Number(stipend) : null;
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
      toast.error("Stipend must be a non-negative number.");
      return;
    }
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!userData.user) throw new Error("Your session has expired. Sign in again.");
      const values: Database["public"]["Tables"]["apprenticeship_listings"]["Insert"] = {
        title: title.trim(),
        organisation_name: organisation.trim(),
        description: description.trim(),
        location: location.trim() || null,
        city: city.trim() || null,
        state: state.trim() || null,
        eligibility: eligibility.trim() || null,
        duration: duration.trim() || null,
        stipend_amount: amount,
        eligible_streams: splitList(eligibleStreams),
        required_skills: splitList(requiredSkills),
        source_id: sourceId || null,
        application_url: applicationUrl.trim(),
        source_url: sourceUrl.trim(),
        application_deadline: deadline,
        verification_status: verification,
        status,
      };
      const result = editing
        ? await supabase.from("apprenticeship_listings").update(values).eq("id", editing.id)
        : await supabase.from("apprenticeship_listings").insert({
            ...values,
            created_by: userData.user.id,
          });
      if (result.error) throw result.error;
      toast.success(editing ? "Apprenticeship updated." : "Apprenticeship added.");
      clearForm();
      await refresh();
    } catch (error) {
      toast.error(errorText(error));
    }
  }

  async function deleteRecord(record: Apprenticeship) {
    if (!window.confirm(`Delete "${record.title}"?`)) return;
    const { error } = await supabase.from("apprenticeship_listings").delete().eq("id", record.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Apprenticeship deleted.");
    await refresh();
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)]">
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle>{editing ? "Edit apprenticeship" : "Add apprenticeship"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-3" onSubmit={(event) => void saveApprenticeship(event)}>
            <TextInput label="Title *" value={title} onChange={setTitle} />
            <TextInput label="Organisation *" value={organisation} onChange={setOrganisation} />
            <TextAreaInput label="Description *" value={description} onChange={setDescription} />
            <TextInput label="Location" value={location} onChange={setLocation} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <TextInput label="City" value={city} onChange={setCity} />
              <TextInput label="State" value={state} onChange={setState} />
            </div>
            <TextAreaInput label="Eligibility" value={eligibility} onChange={setEligibility} />
            <TextInput
              label="Eligible streams (separate with ;)"
              value={eligibleStreams}
              onChange={setEligibleStreams}
            />
            <TextInput
              label="Required skills (separate with ;)"
              value={requiredSkills}
              onChange={setRequiredSkills}
            />
            <SelectField
              label="Source portal"
              value={sourceId}
              onChange={setSourceId}
              options={[
                ["", "No portal linked"],
                ...(sources.data ?? []).map(
                  (source) => [source.id, source.name] as [string, string],
                ),
              ]}
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <TextInput label="Duration" value={duration} onChange={setDuration} />
              <TextInput
                label="Stipend amount (INR)"
                type="number"
                value={stipend}
                onChange={setStipend}
              />
            </div>
            <TextInput
              label="Application URL *"
              value={applicationUrl}
              onChange={setApplicationUrl}
            />
            <TextInput label="Source URL *" value={sourceUrl} onChange={setSourceUrl} />
            <TextInput label="Deadline *" type="date" value={deadline} onChange={setDeadline} />
            <SelectField
              label="Verification"
              value={verification}
              onChange={(value) => setVerification(value as VerificationStatus)}
              options={[
                ["pending", "Pending"],
                ["verified", "Verified"],
                ["rejected", "Rejected"],
              ]}
            />
            <SelectField
              label="Status"
              value={status}
              onChange={(value) => setStatus(value as ListingStatus)}
              options={[
                ["draft", "Draft"],
                ["active", "Active"],
                ["inactive", "Inactive"],
              ]}
            />
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="submit"
                className="w-full bg-[#2563EB] text-white hover:bg-blue-700 sm:w-auto"
              >
                {editing ? "Save changes" : "Add apprenticeship"}
              </Button>
              {editing ? (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={clearForm}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-3">
        {records.isError ? (
          <AdminError
            message="Apprenticeships could not be loaded."
            details={errorText(records.error)}
            retry={records.refetch}
          />
        ) : null}
        {(records.data ?? []).map((record) => (
          <Card key={record.id} className="border-blue-100">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-[#172B4D]">{record.title}</p>
                <p className="text-sm text-slate-500">
                  {record.organisation_name} · Deadline {dateLabel(record.application_deadline)}
                </p>
                <div className="mt-2 flex gap-2">
                  <StatusBadge value={record.verification_status} />
                  <StatusBadge value={record.status} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <Button
                  className="w-full sm:w-auto"
                  size="sm"
                  variant="outline"
                  onClick={() => editRecord(record)}
                >
                  Edit
                </Button>
                <Button
                  className="w-full sm:w-auto"
                  size="sm"
                  variant="outline"
                  onClick={() => void deleteRecord(record)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ExpiryQueue() {
  const today = indiaToday();
  const queue = useQuery({
    queryKey: ["internship-admin", "expiry", today],
    queryFn: async () => {
      const [expiring, pastDeadlineDrafts, pastDeadlinePublished] = await Promise.all([
        supabase
          .from("internship_listings")
          .select(
            "id, title, organisation_name, application_deadline, status, verification_status, published_at",
          )
          .eq("status", "active")
          .gte("application_deadline", today)
          .lte("application_deadline", indiaDateAfter(7)),
        supabase
          .from("internship_listings")
          .select(
            "id, title, organisation_name, application_deadline, status, verification_status, published_at",
          )
          .is("published_at", null)
          .lt("application_deadline", today),
        supabase
          .from("internship_listings")
          .select(
            "id, title, organisation_name, application_deadline, status, verification_status, published_at",
          )
          .not("published_at", "is", null)
          .lt("application_deadline", today),
      ]);
      const failed = [expiring, pastDeadlineDrafts, pastDeadlinePublished].find(
        (result) => result.error,
      );
      if (failed?.error) throw failed.error;
      return {
        expiring: expiring.data ?? [],
        drafts: pastDeadlineDrafts.data ?? [],
        expiredPublished: pastDeadlinePublished.data ?? [],
      };
    },
  });

  if (queue.isError)
    return (
      <AdminError
        message="Expiry queue could not be loaded."
        details={errorText(queue.error)}
        retry={queue.refetch}
      />
    );
  if (queue.isLoading)
    return <p className="p-6 text-center text-sm text-muted-foreground">Loading expiry queue…</p>;

  return (
    <div className="space-y-5">
      <ExpiryList title="Expiring within 7 days" records={queue.data?.expiring ?? []} />
      <ExpiryList
        title="Past-deadline published records awaiting cleanup"
        records={queue.data?.expiredPublished ?? []}
      />
      <ExpiryList
        title="Past-deadline drafts retained by policy"
        records={queue.data?.drafts ?? []}
      />
    </div>
  );
}

type ExpiryRecord = {
  id: string;
  title: string;
  organisation_name: string | null;
  application_deadline: string | null;
  status: string;
  verification_status: string;
  published_at: string | null;
};

function ExpiryList({ title, records }: { title: string; records: ExpiryRecord[] }) {
  return (
    <Card className="border-blue-100">
      <CardHeader>
        <CardTitle className="text-base">
          {title} ({records.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!records.length ? (
          <p className="text-sm text-slate-500">No records.</p>
        ) : (
          <ul className="divide-y divide-blue-50">
            {records.map((record) => (
              <li key={record.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span className="font-medium text-[#172B4D]">
                  {record.title} · {record.organisation_name || "Not provided"}
                </span>
                <span className="text-slate-500">
                  Deadline {dateLabel(record.application_deadline)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function CsvImport() {
  const refresh = useAdminRefresh();
  const [records, setRecords] = useState<ReturnType<typeof validateInternshipCsv> | null>(null);
  const [filename, setFilename] = useState("");
  const [loading, setLoading] = useState(false);
  const [importedCount, setImportedCount] = useState<number | null>(null);

  async function selectFile(file: File | undefined) {
    setRecords(null);
    setImportedCount(null);
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error("Choose a .csv file.");
      return;
    }
    setLoading(true);
    try {
      const csv = await file.text();
      const existingUrls: string[] = [];
      for (let offset = 0; ; offset += 1000) {
        const { data, error } = await supabase
          .from("internship_listings")
          .select("application_url")
          .range(offset, offset + 999);
        if (error) throw error;
        existingUrls.push(
          ...(data ?? []).flatMap((row) => (row.application_url ? [row.application_url] : [])),
        );
        if ((data?.length ?? 0) < 1000) break;
      }
      const result = validateInternshipCsv(csv, existingUrls);
      setRecords(result);
      setFilename(file.name);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  }

  function downloadTemplate() {
    const blob = new Blob([INTERNSHIP_CSV_TEMPLATE], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "campone-internships-template.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function importValidRows() {
    if (!records?.valid.length) return;
    setLoading(true);
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!userData.user) throw new Error("Your session has expired. Sign in again.");
      const payload = records.valid.map((record) => csvRecordToInsert(record, userData.user.id));
      const { error } = await supabase.from("internship_listings").insert(payload);
      if (error) throw error;
      setImportedCount(payload.length);
      toast.success(`${payload.length} draft record${payload.length === 1 ? "" : "s"} imported.`);
      await refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-blue-100">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#172B4D]">
          <FileUp className="h-5 w-5 text-blue-600" />
          Import opportunities from CSV
        </CardTitle>
        <p className="text-sm text-slate-500">
          Imports are always saved as Draft and Pending verification. Nothing is published
          automatically.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" onClick={downloadTemplate}>
          <Download className="mr-2 h-4 w-4" />
          Download CSV template
        </Button>
        <label className="block space-y-2 text-sm">
          <span className="font-medium">Upload CSV file</span>
          <Input
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => void selectFile(event.target.files?.[0])}
          />
        </label>
        {loading ? (
          <p role="status" className="text-sm text-slate-500">
            Validating or importing…
          </p>
        ) : null}
        {filename ? <p className="text-sm text-slate-600">Preview: {filename}</p> : null}
        {records ? (
          <>
            <div className="flex flex-wrap gap-3 text-sm">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                {records.valid.length} valid drafts
              </Badge>
              <Badge variant={records.invalid.length ? "destructive" : "secondary"}>
                {records.invalid.length} invalid rows
              </Badge>
            </div>
            {records.valid.length ? (
              <div className="max-h-64 overflow-auto rounded-lg border">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-[#EAF4FF]">
                    <tr>
                      <th className="p-2">Title</th>
                      <th className="p-2">Organisation</th>
                      <th className="p-2">Deadline</th>
                      <th className="p-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.valid.slice(0, 50).map((record, index) => (
                      <tr key={`${record.application_url}-${index}`} className="border-t">
                        <td className="p-2">{record.title}</td>
                        <td className="p-2">{record.organisation_name}</td>
                        <td className="p-2">{record.application_deadline}</td>
                        <td className="p-2">Draft / Pending</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {records.valid.length > 50 ? (
                  <p className="p-2 text-xs text-slate-500">Showing first 50 valid rows.</p>
                ) : null}
              </div>
            ) : null}
            {records.invalid.length ? (
              <div className="max-h-52 overflow-auto rounded-lg border border-red-200">
                <ul className="divide-y divide-red-100">
                  {records.invalid.map((item) => (
                    <li key={item.rowNumber} className="p-3 text-sm">
                      <span className="font-medium">Row {item.rowNumber}:</span>{" "}
                      {item.reasons.join("; ")}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <Button
              disabled={loading || !records.valid.length}
              onClick={() => void importValidRows()}
            >
              Import {records.valid.length} valid drafts
            </Button>
          </>
        ) : null}
        {importedCount !== null ? (
          <p className="text-sm text-green-700">Imported {importedCount} draft listings.</p>
        ) : null}
        <p className="text-xs text-slate-500">
          Use semicolons to separate multiple streams, courses, years, and skills. Duplicate
          application URLs and invalid source/application links are rejected.
        </p>
      </CardContent>
    </Card>
  );
}

function csvRecordToInsert(
  record: ValidatedInternshipImport,
  userId: string,
): Database["public"]["Tables"]["internship_listings"]["Insert"] {
  return {
    ...record,
    created_by: userId,
    company: record.organisation_name,
    apply_url: record.application_url,
    deadline: record.application_deadline,
    academic_streams: record.eligible_streams,
    skills: record.required_skills,
  };
}

function ActivityHistory() {
  const activity = useQuery({
    queryKey: ["internship-admin", "activity"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("internship_admin_activity")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return data;
    },
  });
  const cleanup = useQuery({
    queryKey: ["internship-admin", "cleanup-history"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("internship_cleanup_runs")
        .select("*")
        .order("executed_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="space-y-5">
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle>Administrator activity</CardTitle>
        </CardHeader>
        <CardContent>
          {activity.isError ? (
            <AdminError
              message="Activity could not be loaded."
              details={errorText(activity.error)}
              retry={activity.refetch}
            />
          ) : null}
          {activity.isLoading ? (
            <p className="text-sm text-slate-500">Loading activity…</p>
          ) : (
            <ul className="divide-y divide-blue-50">
              {(activity.data ?? []).map((item) => (
                <li key={item.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                  <span>
                    <b className="capitalize">{item.action}</b> {item.entity_type}:{" "}
                    {String(
                      typeof item.details === "object" &&
                        item.details !== null &&
                        !Array.isArray(item.details) &&
                        typeof item.details.title === "string"
                        ? item.details.title
                        : (item.entity_id ?? ""),
                    )}
                  </span>
                  <span className="text-slate-500">{dateLabel(item.created_at)}</span>
                </li>
              ))}
              {!activity.data?.length ? (
                <li className="py-3 text-sm text-slate-500">No actions recorded.</li>
              ) : null}
            </ul>
          )}
        </CardContent>
      </Card>
      <Card className="border-blue-100">
        <CardHeader>
          <CardTitle>Cleanup history</CardTitle>
        </CardHeader>
        <CardContent>
          {cleanup.isError ? (
            <AdminError
              message="Cleanup history could not be loaded."
              details={errorText(cleanup.error)}
              retry={cleanup.refetch}
            />
          ) : null}
          <ul className="divide-y divide-blue-50">
            {(cleanup.data ?? []).map((run) => (
              <li key={run.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span>{run.deleted_count} expired published listings deleted</span>
                <span className="text-slate-500">{dateLabel(run.executed_at)}</span>
              </li>
            ))}
            {!cleanup.data?.length ? (
              <li className="py-3 text-sm text-slate-500">No cleanup runs recorded.</li>
            ) : null}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusBadge({ value }: { value: string }) {
  const positive = ["active", "verified"].includes(value);
  const negative = ["rejected", "inactive", "expired"].includes(value);
  const className = positive
    ? "border-green-200 bg-green-50 text-green-700"
    : negative
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-amber-200 bg-amber-50 text-amber-700";
  return (
    <Badge variant="outline" className={className}>
      {value.replaceAll("_", " ")}
    </Badge>
  );
}

function AdminError({
  message,
  details,
  retry,
}: {
  message: string;
  details: string;
  retry: () => unknown;
}) {
  return (
    <Card className="border-red-200">
      <CardContent className="space-y-2 p-5">
        <p className="font-medium text-red-800">{message}</p>
        <p role="alert" className="text-sm text-red-700">
          {details}
        </p>
        <Button variant="outline" onClick={() => void retry()}>
          Retry
        </Button>
      </CardContent>
    </Card>
  );
}
