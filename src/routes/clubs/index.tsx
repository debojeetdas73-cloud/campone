import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BadgeCheck, Building2, Heart, Search, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { toast } from "sonner";

export const Route = createFileRoute("/clubs/")({
  ssr: false,
  head: () => ({ meta: [{ title: "Clubs & Communities — CampOne" }] }),
  component: ClubsDirectory,
});

const categories = [
  "Technical & Coding",
  "Robotics & Engineering",
  "Cultural & Music",
  "Arts & Photography",
  "Sports & Fitness",
  "Entrepreneurship",
  "Social Service",
  "Academic & Research",
  "Literature & Debate",
  "Other",
];

type Club = {
  id: string;
  name: string;
  description: string;
  category: string;
  university_id: string | null;
  college_id: string | null;
  eligibility_type: string;
  eligibility_details: string | null;
  status: string;
  created_at: string;
};

type ClubTab = "my-camp" | "following" | "all";
type InstitutionKindFilter = "all" | "college" | "university";

function ClubsDirectory() {
  const { data: profileData } = useProfile();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<ClubTab>("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [institution, setInstitution] = useState("all");
  const [institutionKind, setInstitutionKind] = useState<InstitutionKindFilter>("all");
  const [page, setPage] = useState(0);
  const profile = profileData?.profile;
  const institutionId = profile?.college_id ?? profile?.university_id ?? null;

  const institutionsQuery = useQuery({
    queryKey: ["club-institutions"],
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const [universities, colleges] = await Promise.all([
        supabase.from("universities").select("id, name").order("name"),
        supabase
          .from("colleges")
          .select("id, name, university_id")
          .is("deleted_at", null)
          .order("name"),
      ]);
      if (universities.error) throw universities.error;
      if (colleges.error) throw colleges.error;
      return {
        universities: universities.data ?? [],
        colleges: colleges.data ?? [],
      };
    },
  });
  const institutionUniversityId =
    profile?.university_id ??
    institutionsQuery.data?.colleges.find((item) => item.id === profile?.college_id)
      ?.university_id ??
    null;
  const availableInstitutions = [
    ...(institutionKind !== "college"
      ? (institutionsQuery.data?.universities ?? []).map((item) => ({
          ...item,
          kind: "university" as const,
        }))
      : []),
    ...(institutionKind !== "university"
      ? (institutionsQuery.data?.colleges ?? []).map((item) => ({
          ...item,
          kind: "college" as const,
        }))
      : []),
  ];

  const authQuery = useQuery({
    queryKey: ["club-directory-user"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user?.id ?? null;
    },
  });

  const followsQuery = useQuery({
    queryKey: ["club-follows", authQuery.data],
    enabled: !!authQuery.data,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("club_follows")
        .select("club_id")
        .eq("user_id", authQuery.data!);
      if (error) throw error;
      return new Set((data ?? []).map((row) => row.club_id));
    },
  });

  const followedClubIds = useMemo(() => [...(followsQuery.data ?? [])].sort(), [followsQuery.data]);
  const clubsQuery = useQuery({
    queryKey: [
      "clubs-directory",
      tab,
      page,
      institution,
      institutionKind,
      category,
      profile?.college_id,
      institutionUniversityId,
      followedClubIds,
      availableInstitutions,
    ],
    enabled:
      tab !== "following" || (authQuery.isFetched && (!authQuery.data || followsQuery.isSuccess)),
    refetchInterval: 60_000,
    queryFn: async (): Promise<{ clubs: Club[]; hasMore: boolean }> => {
      const columns =
        "id, name, description, category, university_id, college_id, eligibility_type, eligibility_details, status, created_at";
      let request = supabase
        .from("clubs")
        .select(columns)
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      let myCampFilter: string | null = null;
      if (tab === "my-camp") {
        if (profile?.college_id) {
          myCampFilter = `college_id.eq.${profile.college_id}`;
        } else if (profile?.university_id) {
          myCampFilter = `and(college_id.is.null,university_id.eq.${profile.university_id})`;
        } else {
          return { clubs: [], hasMore: false };
        }
      } else if (tab === "following") {
        if (!followedClubIds.length) return { clubs: [], hasMore: false };
        request = request.in("id", followedClubIds);
      }
      let selectedInstitutionFilter: string | null = null;
      if (institution !== "all") {
        const selected = availableInstitutions.find((item) => item.id === institution);
        if (selected?.kind === "college") {
          selectedInstitutionFilter = `or(college_id.eq.${selected.id},and(college_id.is.null,university_id.eq.${selected.university_id}))`;
        } else if (selected) {
          selectedInstitutionFilter = `and(college_id.is.null,university_id.eq.${selected.id})`;
        }
      }
      if (myCampFilter && selectedInstitutionFilter) {
        request = request.or(`and(${myCampFilter},${selectedInstitutionFilter})`);
      } else if (myCampFilter) {
        request = request.or(myCampFilter);
      } else if (selectedInstitutionFilter) {
        request = request.or(selectedInstitutionFilter);
      }
      if (institutionKind === "college") request = request.not("college_id", "is", null);
      if (institutionKind === "university") request = request.is("college_id", null);
      if (category !== "all") request = request.eq("category", category);

      const start = page * 24;
      const { data, error } = await request.range(start, start + 24);
      if (error) throw error;
      const rows = data ?? [];
      return {
        clubs: rows.slice(0, 24) as Club[],
        hasMore: rows.length > 24,
      };
    },
  });

  const followMutation = useMutation({
    mutationFn: async ({ clubId, following }: { clubId: string; following: boolean }) => {
      if (!authQuery.data) throw new Error("Sign in to follow clubs.");
      const result = following
        ? await supabase
            .from("club_follows")
            .delete()
            .eq("user_id", authQuery.data)
            .eq("club_id", clubId)
        : await supabase.from("club_follows").insert({ user_id: authQuery.data, club_id: clubId });
      if (result.error) throw result.error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["club-follows"] });
    },
    onError: (error) =>
      toast.error("Couldn't update your followed clubs", { description: error.message }),
  });

  const clubs = useMemo(() => clubsQuery.data?.clubs ?? [], [clubsQuery.data?.clubs]);
  const filtered = useMemo(() => {
    let result = clubs;
    const term = search.trim().toLowerCase();
    if (term) {
      const collegeNames = institutionsQuery.data?.colleges ?? [];
      const universityNames = institutionsQuery.data?.universities ?? [];
      result = result.filter((club) => {
        const institutionName = [
          collegeNames.find((item) => item.id === club.college_id)?.name,
          universityNames.find((item) => item.id === club.university_id)?.name,
        ]
          .filter(Boolean)
          .join(" ");
        return `${club.name} ${club.description} ${club.category} ${institutionName}`
          .toLowerCase()
          .includes(term);
      });
    }
    return result;
  }, [clubs, institutionsQuery.data, search]);

  const tabs: Array<{ key: ClubTab; label: string }> = [
    { key: "my-camp", label: "My Camp" },
    { key: "following", label: "Following" },
    { key: "all", label: "Explore All" },
  ];
  const isDirectoryLoading =
    clubsQuery.isLoading ||
    (tab === "following" && (authQuery.isLoading || (!!authQuery.data && followsQuery.isLoading)));
  const institutionName = (club: Club) => {
    const college = institutionsQuery.data?.colleges.find((item) => item.id === club.college_id);
    const university = institutionsQuery.data?.universities.find(
      (item) => item.id === club.university_id,
    );
    return [college?.name, university?.name].filter(Boolean).join(" · ") || "Institution";
  };
  const institutionGroups = (() => {
    const groups = new Map<string, Club[]>();
    for (const club of filtered) {
      const name = institutionName(club);
      groups.set(name, [...(groups.get(name) ?? []), club]);
    }
    return [...groups.entries()];
  })();
  const renderClubCard = (club: Club) => {
    const isFollowing = followsQuery.data?.has(club.id) ?? false;
    return (
      <article
        key={club.id}
        className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-5"
      >
        <div
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary"
          aria-hidden="true"
        >
          {club.name.slice(0, 1).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold">{club.name}</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <BadgeCheck className="h-3.5 w-3.5" /> Verified
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {club.category}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            {institutionName(club)} · Eligibility:{" "}
            {club.eligibility_details ||
              (club.eligibility_type === "institution"
                ? "This institution only"
                : club.eligibility_type.replaceAll("_", " "))}
          </p>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{club.description}</p>
        </div>
        <div className="flex shrink-0 gap-2 sm:ml-auto">
          <Button
            variant="outline"
            className="h-10 w-10 px-0"
            aria-label={isFollowing ? `Unfollow ${club.name}` : `Follow ${club.name}`}
            disabled={followMutation.isPending || !authQuery.data}
            onClick={() => followMutation.mutate({ clubId: club.id, following: isFollowing })}
          >
            <Heart className={`h-4 w-4 ${isFollowing ? "fill-current text-primary" : ""}`} />
          </Button>
          <Button asChild className="h-10 rounded-xl">
            <a href={`/clubs/${club.id}`}>View club</a>
          </Button>
        </div>
      </article>
    );
  };

  return (
    <AppShell title="Clubs & Communities">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Your student community
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Clubs & Communities
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Find your community. Explore your interests. Connect beyond your campus.
            </p>
          </div>
          <Button asChild className="shrink-0 rounded-xl">
            <a href="/clubs/apply">List your club</a>
          </Button>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[264px_minmax(0,1fr)]">
          <aside className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Filters</h2>
              <button
                type="button"
                className="text-xs font-semibold text-primary underline"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                  setInstitution("all");
                  setInstitutionKind("all");
                  setPage(0);
                }}
              >
                Clear all
              </button>
            </div>
            <label className="relative block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(0);
                }}
                placeholder="Search clubs, interests..."
                className="h-10 rounded-xl pl-9"
              />
            </label>
            <fieldset>
              <legend className="mb-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Category
              </legend>
              <div className="space-y-3">
                {(showAllCategories ? categories : categories.slice(0, 6)).map((item) => (
                  <label key={item} className="flex cursor-pointer items-start gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      checked={category === item}
                      onChange={() => {
                        setCategory(category === item ? "all" : item);
                        setPage(0);
                      }}
                      className="mt-0.5 accent-primary"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                className="mt-3 text-xs font-semibold text-primary underline"
                onClick={() => setShowAllCategories((value) => !value)}
              >
                {showAllCategories ? "Show fewer" : "Show more"}
              </button>
            </fieldset>
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Institution type
              </label>
              <Select
                value={institutionKind}
                onValueChange={(value) => {
                  setInstitutionKind(value === "college" || value === "university" ? value : "all");
                  setInstitution("all");
                  setPage(0);
                }}
              >
                <SelectTrigger className="h-10 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Colleges and universities</SelectItem>
                  <SelectItem value="college">Colleges</SelectItem>
                  <SelectItem value="university">Universities</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Institution
              </label>
              <Select
                value={institution}
                onValueChange={(value) => {
                  setInstitution(value ?? "all");
                  setPage(0);
                }}
              >
                <SelectTrigger className="h-10 rounded-xl">
                  <SelectValue
                    placeholder={
                      institutionKind === "college"
                        ? "All colleges"
                        : institutionKind === "university"
                          ? "All universities"
                          : "All institutions"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {institutionKind === "college"
                      ? "All colleges"
                      : institutionKind === "university"
                        ? "All universities"
                        : "All institutions"}
                  </SelectItem>
                  {availableInstitutions.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name} ({item.kind})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between border-t pt-4 text-sm">
              <span>Verified clubs only</span>
              <BadgeCheck className="h-4 w-4 text-emerald-600" aria-label="Verified clubs only" />
            </div>
          </aside>

          <section className="min-w-0 space-y-4">
            <div
              className="flex gap-1 overflow-x-auto rounded-xl bg-muted/70 p-1"
              role="tablist"
              aria-label="Club discovery"
            >
              {tabs.map(({ key, label }) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => {
                    setTab(key);
                    setPage(0);
                  }}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    tab === key
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{filtered.length + (clubsQuery.data?.hasMore ? "+" : "")} clubs found</span>
            </div>
            {!institutionId && tab !== "all" && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
                Select your institution in your profile to personalize club discovery. Explore All
                remains available.
              </div>
            )}

            {isDirectoryLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="h-28 animate-pulse rounded-2xl border bg-card" />
                ))}
              </div>
            ) : clubsQuery.isError ? (
              <div className="rounded-2xl border border-destructive/30 p-8 text-center">
                <p className="font-semibold">Couldn't load clubs.</p>
                <p className="mt-1 text-sm text-muted-foreground">{clubsQuery.error.message}</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => void clubsQuery.refetch()}
                >
                  Try again
                </Button>
              </div>
            ) : filtered.length ? (
              <>
                {tab === "all" ? (
                  <div className="space-y-7">
                    {institutionGroups.map(([name, groupClubs]) => (
                      <section key={name} className="space-y-3">
                        <div className="flex items-center gap-2 border-b pb-2">
                          <Building2 className="h-4 w-4 text-primary" />
                          <h2 className="font-display text-lg font-semibold">{name}</h2>
                          <span className="text-xs text-muted-foreground">
                            {groupClubs.length} {groupClubs.length === 1 ? "club" : "clubs"}
                          </span>
                        </div>
                        <div className="space-y-3">{groupClubs.map(renderClubCard)}</div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">{filtered.map(renderClubCard)}</div>
                )}
                <div className="flex justify-center gap-2 pt-1">
                  <Button
                    variant="outline"
                    disabled={page === 0}
                    onClick={() => setPage((current) => current - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    disabled={!clubsQuery.data?.hasMore}
                    onClick={() => setPage((current) => current + 1)}
                  >
                    Load more
                  </Button>
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed bg-card p-10 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-muted">
                  <Users className="h-5 w-5 text-muted-foreground" />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold">
                  {tab === "following" ? "You aren't following any clubs yet." : "No clubs found."}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {tab === "my-camp"
                    ? "No verified clubs are available at this institution yet."
                    : "Try another search or category, or explore all approved clubs."}
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                    setInstitution("all");
                    setInstitutionKind("all");
                    setTab("all");
                    setPage(0);
                  }}
                >
                  Explore all clubs
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </AppShell>
  );
}
