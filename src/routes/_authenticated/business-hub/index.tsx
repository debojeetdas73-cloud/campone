import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Store,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  businessDb,
  type BusinessCategory,
  type BusinessSearchResult,
  publicBusinessImage,
} from "@/lib/business-hub";

export const Route = createFileRoute("/_authenticated/business-hub/")({
  ssr: false,
  component: BusinessHubPage,
});

const PAGE_SIZE = 12;

function BusinessHubPage() {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [city, setCity] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(searchInput.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    setPage(0);
  }, [query, categoryId, universityId, collegeId, city, businessType, sort]);

  const categories = useQuery({
    queryKey: ["business-hub", "categories"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_categories")
        .select("id,name,slug,description,sort_order,is_active")
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as BusinessCategory[];
    },
    staleTime: 5 * 60 * 1000,
  });

  const universities = useQuery({
    queryKey: ["business-hub", "universities"],
    queryFn: async () => {
      const { data, error } = await businessDb.from("universities").select("id,name").order("name");
      if (error) throw error;
      return (data ?? []) as Array<{ id: string; name: string }>;
    },
    staleTime: 10 * 60 * 1000,
  });

  const colleges = useQuery({
    queryKey: ["business-hub", "colleges", universityId],
    queryFn: async () => {
      let request = businessDb
        .from("colleges")
        .select("id,name,university_id")
        .eq("status", "active")
        .order("name");
      if (universityId) request = request.eq("university_id", universityId);
      const { data, error } = await request;
      if (error) throw error;
      return (data ?? []) as Array<{ id: string; name: string; university_id: string | null }>;
    },
    staleTime: 10 * 60 * 1000,
  });

  const featured = useQuery({
    queryKey: ["business-hub", "featured"],
    queryFn: async () => searchBusinesses({ sort: "featured", featuredOnly: true, limit: 4 }),
    staleTime: 60 * 1000,
  });

  const businesses = useQuery({
    queryKey: [
      "business-hub",
      "search",
      query,
      categoryId,
      universityId,
      collegeId,
      city,
      businessType,
      sort,
      page,
    ],
    queryFn: async () =>
      searchBusinesses({
        query,
        categoryId,
        universityId,
        collegeId,
        city,
        businessType,
        sort,
        offset: page * PAGE_SIZE,
        limit: PAGE_SIZE,
      }),
    placeholderData: (previous) => previous,
  });

  return (
    <AppShell title="Business Hub">
      <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6">
        <section className="overflow-hidden rounded-[32px] border border-border bg-card shadow-sm">
          <div className="grid gap-8 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
            <div>
              <Badge className="rounded-full border-transparent bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                Student marketplace
              </Badge>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Discover what your campus is building.
              </h1>
              <p className="mt-4 max-w-xl text-base text-muted-foreground">
                Find student sellers, freelance services, handmade products, and campus-first ideas
                from your university community.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-full bg-primary text-primary-foreground">
                  <Link to="/business-hub/seller">Create my shop</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/business-hub" hash="discover">
                    Explore businesses
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border border-border bg-muted/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    CampOne Business Hub
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold">Campus ideas, made visible.</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Store className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ["Products", "Student-made goods and campus essentials"],
                  ["Services", "Tutoring, design, gigs, and support"],
                  ["Startups", "Ideas turning into student ventures"],
                ].map(([label, detail]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-background px-3 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">{label}</p>
                      <p className="text-sm text-muted-foreground">{detail}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {(featured.data?.length ?? 0) > 0 || featured.isLoading ? (
          <section className="space-y-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-primary">Featured</p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  In the spotlight
                </h2>
              </div>
              <span className="hidden rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground sm:inline-flex">
                Sponsored placements are labelled
              </span>
            </div>

            {featured.isLoading ? (
              <BusinessGridSkeleton count={4} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {(featured.data ?? []).map((business) => (
                  <BusinessCard key={business.business_id} business={business} />
                ))}
              </div>
            )}
          </section>
        ) : null}

        <section id="discover" className="space-y-5">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary">Discover</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Student businesses, all in one place.
            </h2>
          </div>

          <div className="rounded-[28px] border border-border bg-card p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row">
              <label className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search products, services, or student businesses"
                  aria-label="Search businesses, products, and services"
                  className="h-11 rounded-xl pl-10"
                />
              </label>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[54%]">
                <select
                  aria-label="Filter by university"
                  value={universityId}
                  onChange={(event) => {
                    setUniversityId(event.target.value);
                    setCollegeId("");
                  }}
                  className="h-11 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="">All universities</option>
                  {(universities.data ?? []).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by college"
                  value={collegeId}
                  onChange={(event) => setCollegeId(event.target.value)}
                  className="h-11 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="">All colleges</option>
                  {(colleges.data ?? []).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <Input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="City"
                  className="col-span-2 h-11 rounded-xl sm:col-span-1"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
                <CategoryPill active={!categoryId} onClick={() => setCategoryId("")}>
                  All
                </CategoryPill>
                {(categories.data ?? []).map((category) => (
                  <CategoryPill
                    key={category.id}
                    active={categoryId === category.id}
                    onClick={() => setCategoryId(category.id)}
                  >
                    {category.name}
                  </CategoryPill>
                ))}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <select
                  aria-label="Filter by business type"
                  value={businessType}
                  onChange={(event) => setBusinessType(event.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs"
                >
                  <option value="">All types</option>
                  <option value="product">Product</option>
                  <option value="service">Service</option>
                  <option value="startup">Startup</option>
                </select>
                <select
                  aria-label="Sort businesses"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs"
                >
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest</option>
                  <option value="featured">Featured</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold">Recently added</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Approved businesses from the CampOne community.
              </p>
            </div>
            {businesses.data && businesses.data.length > 0 && (
              <span className="text-xs text-muted-foreground">Page {page + 1}</span>
            )}
          </div>

          {businesses.isLoading ? (
            <div className="mt-5">
              <BusinessGridSkeleton />
            </div>
          ) : businesses.error ? (
            <div className="mt-5 rounded-2xl border border-destructive/20 bg-destructive/5 p-6 text-sm">
              <p className="font-medium">Businesses could not be loaded.</p>
              <p className="mt-1 text-muted-foreground">Check your connection and try again.</p>
              <Button className="mt-4 rounded-xl" variant="outline" onClick={() => void businesses.refetch()}>
                Try again
              </Button>
            </div>
          ) : (businesses.data?.length ?? 0) === 0 ? (
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <Store className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">No businesses found</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try another search or clear a filter. New businesses appear after review.
              </p>
              <Button
                className="mt-4 rounded-xl"
                variant="outline"
                onClick={() => {
                  setSearchInput("");
                  setCategoryId("");
                  setUniversityId("");
                  setCollegeId("");
                  setCity("");
                  setBusinessType("");
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {(businesses.data ?? []).map((business) => (
                  <BusinessCard key={business.business_id} business={business} />
                ))}
              </div>
              <div className="mt-8 flex justify-center gap-2">
                {page > 0 && (
                  <Button variant="outline" className="rounded-xl" onClick={() => setPage((value) => value - 1)}>
                    Previous
                  </Button>
                )}
                {(businesses.data?.length ?? 0) === PAGE_SIZE && (
                  <Button className="rounded-xl" onClick={() => setPage((value) => value + 1)}>
                    Load more <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}

async function searchBusinesses(options: {
  query?: string;
  categoryId?: string;
  universityId?: string;
  collegeId?: string;
  city?: string;
  businessType?: string;
  sort?: string;
  featuredOnly?: boolean;
  offset?: number;
  limit?: number;
}) {
  const { data, error } = await businessDb.rpc("search_business_hub", {
    p_query: options.query || null,
    p_category_id: options.categoryId || null,
    p_university_id: options.universityId || null,
    p_college_id: options.collegeId || null,
    p_city: options.city || null,
    p_business_type: options.businessType || null,
    p_sort: options.sort ?? "newest",
    p_featured_only: options.featuredOnly ?? false,
    p_limit: options.limit ?? PAGE_SIZE,
    p_offset: options.offset ?? 0,
  });
  if (error) throw error;
  return (data ?? []) as BusinessSearchResult[];
}

function BusinessCard({ business }: { business: BusinessSearchResult }) {
  const image = publicBusinessImage(business.logo_path);
  return (
    <article className="group flex min-h-[250px] flex-col rounded-[24px] border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted/70">
            {image ? (
              <img src={image} alt={`${business.business_name} logo`} className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <Store className="h-5 w-5 text-muted-foreground" />
            )}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-semibold">{business.business_name}</h3>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{business.category_name ?? "Student business"}</p>
          </div>
        </div>
        {business.is_sponsored && (
          <Badge variant="secondary" className="shrink-0 rounded-full bg-primary/10 text-primary">
            {business.placement_label ?? "Sponsored"}
          </Badge>
        )}
      </div>

      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">{business.description}</p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />
          {business.city}, {business.state}
        </span>
        {(business.college_name || business.university_name) && (
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="h-3.5 w-3.5" />
            {business.college_name ?? business.university_name}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="text-xs font-medium capitalize text-muted-foreground">{business.business_type}</span>
        <Button asChild size="sm" variant="outline" className="rounded-lg">
          <Link to="/business-hub/$slug" params={{ slug: business.slug }}>
            View business <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

function CategoryPill({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full border px-3 py-1.5 text-xs font-medium transition",
        active ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function BusinessGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-[24px] border border-border bg-card p-5 shadow-sm">
          <div className="h-14 w-14 animate-pulse rounded-2xl bg-muted" />
          <div className="mt-4 h-4 w-24 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-3 w-full animate-pulse rounded bg-muted" />
          <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-muted" />
          <div className="mt-6 h-20 animate-pulse rounded-2xl bg-muted" />
        </div>
      ))}
    </div>
  );
}
