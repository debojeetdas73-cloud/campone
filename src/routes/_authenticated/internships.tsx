import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Clock3,
  ExternalLink,
  GraduationCap,
  LoaderCircle,
  MapPin,
  Search,
  SlidersHorizontal,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/internships")({
  component: InternshipDiscoveryPage,
});

const PAGE_SIZE = 18;
type Listing = Database["public"]["Tables"]["internship_listings"]["Row"];
type Portal = Database["public"]["Tables"]["internship_sources"]["Row"];
type Apprenticeship = Database["public"]["Tables"]["apprenticeship_listings"]["Row"];
type FilterKey =
  | "category"
  | "stream"
  | "location"
  | "state"
  | "city"
  | "workMode"
  | "stipendType"
  | "minStipend"
  | "maxStipend"
  | "duration"
  | "deadlineDays";

const categoryOptions = [
  ["government", "Government"],
  ["private_company", "Private companies"],
  ["iit_nit_iiit", "IIT / NIT / IIIT"],
  ["research", "Research"],
  ["university_educational", "University / education"],
  ["industrial", "Industrial"],
  ["startup", "Startups"],
  ["ngo", "NGO / social impact"],
  ["other", "Other"],
] as const;

const streamOptions = [
  "Engineering",
  "Computer Science",
  "Sciences",
  "Medicine",
  "Agriculture",
  "Management",
  "Law",
  "Humanities",
  "Arts",
  "Commerce",
  "Education",
  "Other",
];

function indiaToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function show(value: string | null | undefined): string {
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

function categoryLabel(value: string): string {
  return categoryOptions.find(([key]) => key === value)?.[1] ?? value;
}

function InternshipDiscoveryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [stream, setStream] = useState("");
  const [location, setLocation] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [stipendType, setStipendType] = useState("");
  const [minStipend, setMinStipend] = useState("");
  const [maxStipend, setMaxStipend] = useState("");
  const [duration, setDuration] = useState("");
  const [deadlineDays, setDeadlineDays] = useState("");
  const [page, setPage] = useState(0);

  const queryArgs = {
    p_search: search.trim() || null,
    p_category: category || null,
    p_stream: stream || null,
    p_location: location.trim() || null,
    p_state: state.trim() || null,
    p_city: city.trim() || null,
    p_work_mode: workMode || null,
    p_stipend_type: stipendType || null,
    p_min_stipend: minStipend ? Number(minStipend) : null,
    p_max_stipend: maxStipend ? Number(maxStipend) : null,
    p_duration: duration.trim() || null,
    p_deadline_within_days: deadlineDays ? Number(deadlineDays) : null,
  };

  const listings = useQuery({
    queryKey: ["managed-internships", queryArgs, page],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .rpc("search_managed_internships", queryArgs, { count: "exact" })
        .range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: data ?? [], count: count ?? 0 };
    },
  });

  const totalActive = useQuery({
    queryKey: ["managed-internship-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("internship_listings")
        .select("id", { count: "exact", head: true })
        .eq("status", "active")
        .eq("verification_status", "verified")
        .gte("application_deadline", indiaToday());
      if (error) throw error;
      return count ?? 0;
    },
  });

  const portals = useQuery({
    queryKey: ["managed-internship-portals"],
    queryFn: async (): Promise<Portal[]> => {
      const { data, error } = await supabase
        .from("internship_sources")
        .select("*")
        .eq("is_active", true)
        .eq("verification_status", "verified")
        .order("name");
      if (error) throw error;
      return data;
    },
  });

  const apprenticeships = useQuery({
    queryKey: ["managed-apprenticeships"],
    queryFn: async (): Promise<Apprenticeship[]> => {
      const { data, error } = await supabase
        .from("apprenticeship_listings")
        .select("*")
        .eq("status", "active")
        .eq("verification_status", "verified")
        .gte("application_deadline", indiaToday())
        .order("application_deadline");
      if (error) throw error;
      return data;
    },
  });

  const latestCheckedAt = portals.data
    ?.map((portal) => portal.last_checked_at)
    .filter((value): value is string => Boolean(value))
    .sort((a, b) => b.localeCompare(a))[0];
  const totalPages = Math.ceil((listings.data?.count ?? 0) / PAGE_SIZE);
  const filters = [
    category,
    stream,
    location,
    state,
    city,
    workMode,
    stipendType,
    minStipend,
    maxStipend,
    duration,
    deadlineDays,
  ];
  const hasFilters = Boolean(search || filters.some(Boolean));
  const filterSetters: Record<FilterKey, (value: string) => void> = {
    category: setCategory,
    stream: setStream,
    location: setLocation,
    state: setState,
    city: setCity,
    workMode: setWorkMode,
    stipendType: setStipendType,
    minStipend: setMinStipend,
    maxStipend: setMaxStipend,
    duration: setDuration,
    deadlineDays: setDeadlineDays,
  };
  const updateFilter = (key: FilterKey, value: string) => {
    filterSetters[key](value);
    setPage(0);
  };

  function clearFilters() {
    setSearch("");
    setCategory("");
    setStream("");
    setLocation("");
    setState("");
    setCity("");
    setWorkMode("");
    setStipendType("");
    setMinStipend("");
    setMaxStipend("");
    setDuration("");
    setDeadlineDays("");
    setPage(0);
  }

  return (
    <AppShell title="Discover Internships">
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-[#EAF4FF] p-6 sm:p-9">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <Badge className="mb-3 gap-1.5 border border-blue-200 bg-white text-blue-700 hover:bg-white">
                <BriefcaseBusiness className="h-3.5 w-3.5" />
                CampOne Opportunity Hub
              </Badge>
              <h1 className="text-3xl font-semibold tracking-tight text-[#172B4D] sm:text-4xl">
                Discover Your Next Opportunity
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                Explore internships, government programmes, research opportunities and career
                experiences from across India.
              </p>
            </div>
            <div className="grid min-w-64 grid-cols-2 gap-3">
              <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3">
                <div className="text-2xl font-semibold tabular-nums text-[#172B4D]">
                  {totalActive.isError ? "—" : (totalActive.data ?? "—").toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-slate-500">Active internships</div>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3">
                <div className="text-sm font-medium text-[#172B4D]">
                  {dateLabel(latestCheckedAt)}
                </div>
                <div className="text-xs text-slate-500">Portals last checked</div>
              </div>
            </div>
          </div>
        </section>

        <Tabs defaultValue="opportunities" className="space-y-5">
          <TabsList className="grid h-auto w-full grid-cols-3 gap-1 rounded-xl bg-[#DCEEFF] p-1 sm:w-fit">
            <TabsTrigger value="opportunities" className="gap-2">
              <BriefcaseBusiness className="hidden h-4 w-4 sm:block" />
              Internships
            </TabsTrigger>
            <TabsTrigger value="portals" className="gap-2">
              <Building2 className="hidden h-4 w-4 sm:block" />
              Official portals
            </TabsTrigger>
            <TabsTrigger value="apprenticeships" className="gap-2">
              <GraduationCap className="hidden h-4 w-4 sm:block" />
              Apprenticeships
            </TabsTrigger>
          </TabsList>

          <TabsContent value="opportunities" className="space-y-5">
            <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-600" />
                <Input
                  aria-label="Search internships by title, organisation, or skills"
                  placeholder="Search title, organisation, or skills"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(0);
                  }}
                  className="h-11 border-blue-100 pl-9 focus-visible:ring-blue-500"
                />
              </div>
              <details className="mt-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-[#172B4D]">
                  <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                  Filters
                </summary>
                <div className="mt-4">
                  <FilterControls
                    category={category}
                    stream={stream}
                    location={location}
                    state={state}
                    city={city}
                    workMode={workMode}
                    stipendType={stipendType}
                    minStipend={minStipend}
                    maxStipend={maxStipend}
                    duration={duration}
                    deadlineDays={deadlineDays}
                    onChange={updateFilter}
                    clearFilters={clearFilters}
                    hasFilters={hasFilters}
                  />
                </div>
              </details>
            </div>

            <div className="grid gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
              <aside className="hidden h-fit rounded-2xl border border-blue-100 bg-white p-4 shadow-sm lg:block">
                <div className="mb-4 flex items-center gap-2 font-semibold text-[#172B4D]">
                  <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                  Refine opportunities
                </div>
                <FilterControls
                  category={category}
                  stream={stream}
                  location={location}
                  state={state}
                  city={city}
                  workMode={workMode}
                  stipendType={stipendType}
                  minStipend={minStipend}
                  maxStipend={maxStipend}
                  duration={duration}
                  deadlineDays={deadlineDays}
                  onChange={updateFilter}
                  clearFilters={clearFilters}
                  hasFilters={hasFilters}
                />
              </aside>

              <div className="min-w-0 space-y-4">
                {listings.isError ? (
                  <Card className="border-blue-100">
                    <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
                      <p className="font-medium text-[#172B4D]">We couldn’t load opportunities.</p>
                      <p className="text-sm text-muted-foreground" role="alert">
                        {listings.error instanceof Error
                          ? listings.error.message
                          : "The request failed."}
                      </p>
                      <Button
                        onClick={() => void listings.refetch()}
                        className="bg-[#2563EB] hover:bg-blue-700"
                      >
                        Retry
                      </Button>
                    </CardContent>
                  </Card>
                ) : listings.isLoading ? (
                  <div className="flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-white p-12 text-muted-foreground">
                    <LoaderCircle className="h-5 w-5 animate-spin text-blue-600" />
                    Loading opportunities…
                  </div>
                ) : listings.data?.rows.length ? (
                  <>
                    <p className="text-sm text-slate-500" aria-live="polite">
                      {listings.data.count.toLocaleString("en-IN")} matching opportunities
                    </p>
                    <div className="grid gap-4 xl:grid-cols-2">
                      {listings.data.rows.map((listing) => (
                        <InternshipCard
                          key={listing.id}
                          listing={listing}
                          source={portals.data?.find((item) => item.id === listing.source_id)}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-500">
                        Page {page + 1} of {Math.max(totalPages, 1)}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          disabled={page === 0 || listings.isFetching}
                          onClick={() => setPage((current) => Math.max(0, current - 1))}
                        >
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          disabled={page + 1 >= totalPages || listings.isFetching}
                          onClick={() => setPage((current) => current + 1)}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <Card className="border-blue-100">
                    <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
                      <div className="rounded-full bg-[#DCEEFF] p-3 text-blue-700">
                        <BriefcaseBusiness className="h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-[#172B4D]">
                          {hasFilters ? "No matching opportunities" : "No internships listed yet"}
                        </h2>
                        <p className="mt-1 max-w-lg text-sm text-slate-500">
                          {hasFilters
                            ? "Try changing your search or clearing the filters. Browse official portals for new opportunities."
                            : "Our verified internship listings will appear here. In the meantime, explore official internship and career portals."}
                        </p>
                      </div>
                      {hasFilters ? (
                        <Button variant="outline" onClick={clearFilters}>
                          Clear all filters
                        </Button>
                      ) : null}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="portals">
            <PortalDirectory portals={portals.data ?? []} query={portals} />
          </TabsContent>

          <TabsContent value="apprenticeships">
            <ApprenticeshipDirectory records={apprenticeships.data ?? []} query={apprenticeships} />
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function FilterControls({
  category,
  stream,
  location,
  state,
  city,
  workMode,
  stipendType,
  minStipend,
  maxStipend,
  duration,
  deadlineDays,
  onChange,
  clearFilters,
  hasFilters,
}: {
  category: string;
  stream: string;
  location: string;
  state: string;
  city: string;
  workMode: string;
  stipendType: string;
  minStipend: string;
  maxStipend: string;
  duration: string;
  deadlineDays: string;
  onChange: (key: FilterKey, value: string) => void;
  clearFilters: () => void;
  hasFilters: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
      <FilterSelect
        ariaLabel="Category"
        value={category}
        placeholder="All categories"
        allLabel="All categories"
        items={categoryOptions}
        onChange={(value) => onChange("category", value)}
      />
      <FilterSelect
        ariaLabel="Academic stream"
        value={stream}
        placeholder="All streams"
        allLabel="All streams"
        items={streamOptions.map((item) => [item, item] as const)}
        onChange={(value) => onChange("stream", value)}
      />
      <Input
        aria-label="Filter by location"
        placeholder="Location"
        value={location}
        onChange={(event) => onChange("location", event.target.value)}
      />
      <Input
        aria-label="Filter by state"
        placeholder="State"
        value={state}
        onChange={(event) => onChange("state", event.target.value)}
      />
      <Input
        aria-label="Filter by city"
        placeholder="City"
        value={city}
        onChange={(event) => onChange("city", event.target.value)}
      />
      <FilterSelect
        ariaLabel="Work mode"
        value={workMode}
        placeholder="Any work mode"
        allLabel="Any work mode"
        items={[
          ["remote", "Remote"],
          ["hybrid", "Hybrid"],
          ["on_site", "On-site"],
        ]}
        onChange={(value) => onChange("workMode", value)}
      />
      <FilterSelect
        ariaLabel="Paid or unpaid"
        value={stipendType}
        placeholder="Any compensation"
        allLabel="Any compensation"
        items={[
          ["paid", "Paid"],
          ["unpaid", "Unpaid"],
          ["not_disclosed", "Not disclosed"],
        ]}
        onChange={(value) => onChange("stipendType", value)}
      />
      <div className="grid grid-cols-2 gap-2">
        <Input
          aria-label="Minimum stipend"
          type="number"
          min="0"
          placeholder="Min stipend"
          value={minStipend}
          onChange={(event) => onChange("minStipend", event.target.value)}
        />
        <Input
          aria-label="Maximum stipend"
          type="number"
          min="0"
          placeholder="Max stipend"
          value={maxStipend}
          onChange={(event) => onChange("maxStipend", event.target.value)}
        />
      </div>
      <Input
        aria-label="Filter by duration"
        placeholder="Duration"
        value={duration}
        onChange={(event) => onChange("duration", event.target.value)}
      />
      <FilterSelect
        ariaLabel="Application deadline"
        value={deadlineDays}
        placeholder="Any deadline"
        allLabel="Any deadline"
        items={[
          ["7", "Next 7 days"],
          ["30", "Next 30 days"],
          ["60", "Next 60 days"],
        ]}
        onChange={(value) => onChange("deadlineDays", value)}
      />
      {hasFilters ? (
        <Button type="button" variant="ghost" onClick={clearFilters}>
          Clear all filters
        </Button>
      ) : null}
    </div>
  );
}

function FilterSelect({
  ariaLabel,
  value,
  placeholder,
  allLabel,
  items,
  onChange,
}: {
  ariaLabel: string;
  value: string;
  placeholder: string;
  allLabel: string;
  items: readonly (readonly [string, string])[];
  onChange: (value: string) => void;
}) {
  return (
    <Select value={value || "all"} onValueChange={(next) => onChange(next === "all" ? "" : next)}>
      <SelectTrigger aria-label={ariaLabel}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{allLabel}</SelectItem>
        {items.map(([option, label]) => (
          <SelectItem key={option} value={option}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function InternshipCard({ listing, source }: { listing: Listing; source?: Portal }) {
  const organisation = listing.organisation_name || listing.company;
  const sourceName = source?.name || "Not provided";
  const sourceUrl = listing.source_url || source?.website_url;
  const locationText =
    [listing.city, listing.state, listing.country].filter(Boolean).join(", ") ||
    listing.location ||
    "Not provided";
  const stipendText =
    listing.stipend_amount === null
      ? listing.stipend_type === "unpaid"
        ? "Unpaid"
        : "Not provided"
      : new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(listing.stipend_amount);

  return (
    <Card className="h-full overflow-hidden border-blue-100 bg-white transition-shadow hover:shadow-md">
      <CardContent className="flex h-full flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          {listing.organisation_logo ? (
            <img
              src={listing.organisation_logo}
              alt=""
              className="h-11 w-11 rounded-xl border border-blue-100 object-contain p-1"
              loading="lazy"
            />
          ) : (
            <div className="rounded-xl bg-[#DCEEFF] p-2.5 text-blue-700">
              <Building2 className="h-5 w-5" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold leading-snug text-[#172B4D]">{listing.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{show(organisation)}</p>
          </div>
          <Badge className="shrink-0 border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-50">
            <BadgeCheck className="mr-1 h-3.5 w-3.5" />
            Verified
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{categoryLabel(listing.category ?? "other")}</Badge>
          <Badge variant="outline">{listing.work_mode?.replace("_", "-") ?? "Not provided"}</Badge>
          <Badge variant="outline">{listing.stipend_type.replace("_", " ")}</Badge>
        </div>

        <div className="grid gap-x-3 gap-y-2 text-xs text-slate-600 sm:grid-cols-2">
          <Detail icon={<MapPin />} label="Location" value={locationText} />
          <Detail icon={<Wallet />} label="Stipend" value={stipendText} />
          <Detail icon={<Clock3 />} label="Duration" value={show(listing.duration)} />
          <Detail
            icon={<CalendarDays />}
            label="Deadline"
            value={dateLabel(listing.application_deadline)}
          />
        </div>

        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium text-[#172B4D]">Eligible streams: </span>
            <span className="text-slate-600">
              {listing.eligible_streams.length
                ? listing.eligible_streams.join(", ")
                : "Not provided"}
            </span>
          </p>
          <p>
            <span className="font-medium text-[#172B4D]">Required skills: </span>
            <span className="text-slate-600">
              {listing.required_skills.length ? listing.required_skills.join(", ") : "Not provided"}
            </span>
          </p>
          <p>
            <span className="font-medium text-[#172B4D]">Eligibility: </span>
            <span className="text-slate-600">{show(listing.eligibility)}</span>
          </p>
          <p className="line-clamp-3 text-slate-600">{show(listing.description)}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-blue-50 pt-4">
          <div className="space-y-1 text-xs text-slate-500">
            <p>
              Source:{" "}
              {sourceUrl ? (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-700 underline-offset-4 hover:underline"
                >
                  {sourceName}
                </a>
              ) : (
                sourceName
              )}
            </p>
            <p>Last verified: {dateLabel(listing.verified_at)}</p>
          </div>
          {listing.application_url ? (
            <Button asChild className="bg-[#2563EB] hover:bg-blue-700">
              <a href={listing.application_url} target="_blank" rel="noopener noreferrer">
                Apply Now
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
          ) : (
            <Button disabled>Application link unavailable</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function Detail({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span className="[&_svg]:h-3.5 [&_svg]:w-3.5 shrink-0 text-blue-600">{icon}</span>
      <span className="truncate">
        <span className="font-medium text-slate-700">{label}: </span>
        {value}
      </span>
    </span>
  );
}

function PortalDirectory({
  portals,
  query,
}: {
  portals: Portal[];
  query: UseQueryResult<Portal[], Error>;
}) {
  if (query.isError)
    return <ErrorState message="Official portals could not be loaded." retry={query.refetch} />;
  if (query.isLoading) return <LoadingState label="Loading verified portals…" />;
  if (!portals.length) {
    return (
      <EmptyState
        title="No portals listed yet"
        description="Official internship portals will appear here after CampOne administrators add and verify them."
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {portals.map((portal) => (
        <Card key={portal.id} className="border-blue-100">
          <CardHeader className="flex flex-row items-start gap-3 space-y-0">
            {portal.logo_url ? (
              <img
                src={portal.logo_url}
                alt=""
                className="h-11 w-11 rounded-lg object-contain"
                loading="lazy"
              />
            ) : (
              <div className="rounded-lg bg-[#DCEEFF] p-2.5 text-blue-700">
                <Building2 className="h-5 w-5" />
              </div>
            )}
            <div className="min-w-0">
              <CardTitle className="text-base text-[#172B4D]">{portal.name}</CardTitle>
              <p className="mt-1 text-xs text-slate-500">{categoryLabel(portal.category)}</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="line-clamp-3 min-h-12 text-sm text-slate-600">
              {show(portal.description)}
            </p>
            <p className="text-xs text-slate-500">
              {[portal.location, portal.state, portal.country].filter(Boolean).join(", ") ||
                "Not provided"}
            </p>
            <p className="text-xs text-slate-500">
              Last checked: {dateLabel(portal.last_checked_at)}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={portal.website_url} target="_blank" rel="noopener noreferrer">
                  Official website <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
              </Button>
              {portal.internship_url ? (
                <Button asChild size="sm" className="bg-[#2563EB] hover:bg-blue-700">
                  <a href={portal.internship_url} target="_blank" rel="noopener noreferrer">
                    Opportunities <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ApprenticeshipDirectory({
  records,
  query,
}: {
  records: Apprenticeship[];
  query: UseQueryResult<Apprenticeship[], Error>;
}) {
  if (query.isError) {
    return <ErrorState message="Apprenticeships could not be loaded." retry={query.refetch} />;
  }
  if (query.isLoading) return <LoadingState label="Loading apprenticeships…" />;
  if (!records.length) {
    return (
      <EmptyState
        title="No verified apprenticeships listed yet"
        description="Apprenticeships are managed separately from internships and will appear here after administrator verification."
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {records.map((record) => (
        <Card key={record.id} className="border-blue-100">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#172B4D]">{record.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{record.organisation_name}</p>
              </div>
              <Badge className="bg-[#DCEEFF] text-blue-800 hover:bg-[#DCEEFF]">
                Apprenticeship
              </Badge>
            </div>
            <p className="line-clamp-3 text-sm text-slate-600">{record.description}</p>
            <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
              <Detail
                icon={<MapPin />}
                label="Location"
                value={
                  [record.city, record.state, record.country].filter(Boolean).join(", ") ||
                  "Not provided"
                }
              />
              <Detail
                icon={<CalendarDays />}
                label="Deadline"
                value={dateLabel(record.application_deadline)}
              />
              <Detail icon={<Clock3 />} label="Duration" value={show(record.duration)} />
              <Detail
                icon={<Wallet />}
                label="Stipend"
                value={
                  record.stipend_amount === null
                    ? "Not provided"
                    : `₹${record.stipend_amount.toLocaleString("en-IN")}`
                }
              />
            </div>
            <Button asChild className="bg-[#2563EB] hover:bg-blue-700">
              <a href={record.application_url} target="_blank" rel="noopener noreferrer">
                View application <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function LoadingState({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-white p-12 text-slate-500">
      <LoaderCircle className="h-5 w-5 animate-spin text-blue-600" />
      {label}
    </div>
  );
}

function ErrorState({ message, retry }: { message: string; retry: () => unknown }) {
  return (
    <Card className="border-blue-100">
      <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
        <p className="font-medium text-[#172B4D]">{message}</p>
        <Button variant="outline" onClick={() => void retry()}>
          Retry
        </Button>
      </CardContent>
    </Card>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card className="border-blue-100">
      <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
        <div className="rounded-full bg-[#DCEEFF] p-3 text-blue-700">
          <Building2 className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-semibold text-[#172B4D]">{title}</h2>
          <p className="mt-1 max-w-lg text-sm text-slate-500">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
