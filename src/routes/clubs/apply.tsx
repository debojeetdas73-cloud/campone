import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  FileImage,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { normalizeClubLinkUrl } from "@/lib/club-links";
import { toast } from "sonner";
import { z } from "zod";
import type { Json } from "@/integrations/supabase/types";

export const Route = createFileRoute("/clubs/apply")({
  ssr: false,
  validateSearch: z
    .object({
      submission: z.string().uuid().optional(),
      edit: z.coerce.boolean().optional(),
    })
    .refine((search) => !search.edit || !!search.submission, {
      message: "A club application is required to edit a listing.",
    }),
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  head: () => ({ meta: [{ title: "List your club — CampOne" }] }),
  component: ClubApplication,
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
type Institution = {
  id: string;
  name: string;
  kind: "college" | "university";
  university_id: string | null;
};
type ClubForm = {
  name: string;
  institutionId: string;
  category: string;
  description: string;
  establishedYear: string;
  organizerName: string;
  organizerRole: string;
  email: string;
  website: string;
  instagram: string;
  whatsapp: string;
  discord: string;
  eligibilityType: string;
  eligibilityInstitutionIds: string[];
  eligibilityDetails: string;
  authorized: boolean;
};
type Evidence = {
  poster: File | null;
  events: File[];
  idCard: File | null;
  applicantNotes: string;
  existingPosterPath: string | null;
  existingEventPaths: string[];
  existingIdCardPath: string | null;
};

const emptyForm: ClubForm = {
  name: "",
  institutionId: "",
  category: "",
  description: "",
  establishedYear: "",
  organizerName: "",
  organizerRole: "",
  email: "",
  website: "",
  instagram: "",
  whatsapp: "",
  discord: "",
  eligibilityType: "everyone",
  eligibilityInstitutionIds: [],
  eligibilityDetails: "",
  authorized: false,
};

function ClubApplication() {
  const { submission, edit = false } = Route.useSearch();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ClubForm>(emptyForm);
  const [evidence, setEvidence] = useState<Evidence>({
    poster: null,
    events: [],
    idCard: null,
    applicantNotes: "",
    existingPosterPath: null,
    existingEventPaths: [],
    existingIdCardPath: null,
  });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [institutionSearch, setInstitutionSearch] = useState("");
  const [debouncedInstitutionSearch, setDebouncedInstitutionSearch] = useState("");
  const [institutionPickerOpen, setInstitutionPickerOpen] = useState(false);
  const [eligibilityPickerOpen, setEligibilityPickerOpen] = useState(false);
  const [eligibilityInstitutionKind, setEligibilityInstitutionKind] = useState<
    "all" | "college" | "university"
  >("all");
  const [eligibilityInstitutionSearch, setEligibilityInstitutionSearch] = useState("");
  const [debouncedEligibilityInstitutionSearch, setDebouncedEligibilityInstitutionSearch] =
    useState("");
  const [selectedInstitution, setSelectedInstitution] = useState<Institution | null>(null);
  const applicationId = useMemo(() => submission ?? crypto.randomUUID(), [submission]);

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setDebouncedInstitutionSearch(institutionSearch.trim()),
      250,
    );
    return () => window.clearTimeout(timeout);
  }, [institutionSearch]);
  useEffect(() => {
    const timeout = window.setTimeout(
      () => setDebouncedEligibilityInstitutionSearch(eligibilityInstitutionSearch.trim()),
      250,
    );
    return () => window.clearTimeout(timeout);
  }, [eligibilityInstitutionSearch]);

  const institutionSearchTerm = (
    eligibilityPickerOpen ? debouncedEligibilityInstitutionSearch : debouncedInstitutionSearch
  )
    .replace(/[%_\\]/g, "")
    .trim();
  const institutionQuery = useQuery({
    queryKey: ["club-application-institutions", institutionSearchTerm],
    enabled: institutionSearchTerm.length >= 2,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
    queryFn: async ({ signal }): Promise<{ institutions: Institution[]; hasMore: boolean }> => {
      const pattern = `%${institutionSearchTerm}%`;
      const [universityResult, collegeResult] = await Promise.all([
        supabase
          .from("universities")
          .select("id, name")
          .ilike("name", pattern)
          .order("name")
          .limit(51)
          .abortSignal(signal),
        supabase
          .from("colleges")
          .select("id, name, university_id")
          .is("deleted_at", null)
          .ilike("name", pattern)
          .order("name")
          .limit(51)
          .abortSignal(signal),
      ]);
      if (universityResult.error) throw universityResult.error;
      if (collegeResult.error) throw collegeResult.error;
      const universities = universityResult.data ?? [];
      const colleges = collegeResult.data ?? [];
      return {
        institutions: [
          ...universities.slice(0, 50).map((item) => ({
            ...item,
            kind: "university" as const,
            university_id: item.id,
          })),
          ...colleges.slice(0, 50).map((item) => ({ ...item, kind: "college" as const })),
        ],
        hasMore: universities.length > 50 || colleges.length > 50,
      };
    },
  });
  const selectedEligibilityInstitutionsQuery = useQuery({
    queryKey: ["club-selected-eligibility-institutions", form.eligibilityInstitutionIds],
    enabled: form.eligibilityInstitutionIds.length > 0,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<Institution[]> => {
      const ids = form.eligibilityInstitutionIds;
      const [universities, colleges] = await Promise.all([
        supabase.from("universities").select("id, name").in("id", ids),
        supabase
          .from("colleges")
          .select("id, name, university_id")
          .is("deleted_at", null)
          .in("id", ids),
      ]);
      if (universities.error) throw universities.error;
      if (colleges.error) throw colleges.error;
      return [
        ...(universities.data ?? []).map((item) => ({
          ...item,
          kind: "university" as const,
          university_id: item.id,
        })),
        ...(colleges.data ?? []).map((item) => ({ ...item, kind: "college" as const })),
      ];
    },
  });
  const selectedEligibilityInstitutions = useMemo(() => {
    const knownInstitutions = [
      ...(selectedEligibilityInstitutionsQuery.data ?? []),
      ...(institutionQuery.data?.institutions ?? []),
    ];
    const selectedIds = new Set(form.eligibilityInstitutionIds);
    return knownInstitutions.filter(
      (item, index) =>
        selectedIds.has(item.id) &&
        knownInstitutions.findIndex(
          (candidate) => candidate.id === item.id && candidate.kind === item.kind,
        ) === index,
    );
  }, [
    form.eligibilityInstitutionIds,
    institutionQuery.data?.institutions,
    selectedEligibilityInstitutionsQuery.data,
  ]);
  const existingApplicationQuery = useQuery({
    queryKey: ["club-application-resubmit", submission, edit],
    enabled: !!submission,
    queryFn: async () => {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!auth.user) throw new Error("Sign in to update this application.");
      const { data: row, error } = await supabase
        .from("club_verification_submissions")
        .select(
          "id, club_id, poster_path, event_photo_paths, college_id_path, applicant_notes, status, submission_type, proposed_changes",
        )
        .eq("id", submission!)
        .eq("applicant_id", auth.user.id)
        .maybeSingle();
      if (error) throw error;
      if (
        !row ||
        (edit
          ? row.status !== "approved" &&
            !(row.status === "more_info" && row.submission_type === "edit")
          : row.status !== "more_info" || row.submission_type === "edit")
      )
        throw new Error("This application is not available for editing or resubmission.");
      const { data: club, error: clubError } = await supabase
        .from("clubs")
        .select(
          "name, university_id, college_id, category, description, established_year, organizer_name, organizer_role, public_contact_email, eligibility_type, eligibility_institution_ids, eligibility_details",
        )
        .eq("id", row.club_id)
        .maybeSingle();
      if (clubError) throw clubError;
      if (!club) throw new Error("The club details for this application are unavailable.");
      const institutionPromise: Promise<Institution> = (async () => {
        if (club.college_id) {
          const { data, error } = await supabase
            .from("colleges")
            .select("id, name, university_id")
            .eq("id", club.college_id)
            .maybeSingle();
          if (error) throw error;
          if (!data) throw new Error("The club's college is unavailable.");
          return { ...data, kind: "college" };
        }
        if (club.university_id) {
          const { data, error } = await supabase
            .from("universities")
            .select("id, name")
            .eq("id", club.university_id)
            .maybeSingle();
          if (error) throw error;
          if (!data) throw new Error("The club's university is unavailable.");
          return { ...data, kind: "university", university_id: data.id };
        }
        throw new Error("The club has no associated institution.");
      })();
      const [linksResult, institution, approvedSubmissionResult] = await Promise.all([
        supabase
          .from("club_links")
          .select("platform, url, review_status")
          .eq("club_id", row.club_id),
        institutionPromise,
        edit
          ? supabase
              .from("club_verification_submissions")
              .select("id")
              .eq("club_id", row.club_id)
              .eq("applicant_id", auth.user.id)
              .eq("status", "approved")
              .order("reviewed_at", { ascending: false })
              .limit(1)
              .maybeSingle()
          : Promise.resolve({ data: { id: row.id }, error: null }),
      ]);
      const { data: links, error: linksError } = linksResult;
      if (linksError) throw linksError;
      if (approvedSubmissionResult.error) throw approvedSubmissionResult.error;
      if (!approvedSubmissionResult.data)
        throw new Error("The approved club application is unavailable.");
      const proposal = asJsonObject(row.proposed_changes);
      const proposedClub = asJsonObject(proposal?.club);
      const proposedLinks = Array.isArray(proposal?.links)
        ? proposal.links.filter(isClubLinkProposal)
        : null;
      const clubDetails = proposedClub
        ? {
            ...club,
            name: jsonString(proposedClub.name) ?? club.name,
            description: jsonString(proposedClub.description) ?? club.description,
            category: jsonString(proposedClub.category) ?? club.category,
            established_year:
              jsonString(proposedClub.established_year) ??
              club.established_year?.toString() ??
              null,
            organizer_name: jsonString(proposedClub.organizer_name) ?? club.organizer_name,
            organizer_role: jsonString(proposedClub.organizer_role) ?? club.organizer_role,
            public_contact_email:
              jsonString(proposedClub.public_contact_email) ?? club.public_contact_email,
            eligibility_type: jsonString(proposedClub.eligibility_type) ?? club.eligibility_type,
            eligibility_institution_ids: Array.isArray(proposedClub.eligibility_institution_ids)
              ? proposedClub.eligibility_institution_ids.filter(
                  (id): id is string => typeof id === "string",
                )
              : club.eligibility_institution_ids,
            eligibility_details:
              jsonString(proposedClub.eligibility_details) ?? club.eligibility_details,
          }
        : club;
      const valueFor = (platform: string) =>
        proposedLinks
          ? (proposedLinks.find((link) => link.platform === platform)?.url ?? "")
          : (links?.find(
              (link) => link.platform === platform && (!edit || link.review_status === "approved"),
            )?.url ?? "");
      return {
        row,
        club: clubDetails,
        institution,
        baseSubmissionId: approvedSubmissionResult.data.id,
        links: {
          website: valueFor("website"),
          instagram: valueFor("instagram"),
          whatsapp: valueFor("whatsapp"),
          discord: valueFor("discord"),
        },
      };
    },
  });

  useEffect(() => {
    const application = existingApplicationQuery.data;
    if (!application) return;
    const { club } = application;
    setSelectedInstitution(application.institution);
    setForm({
      name: club.name,
      institutionId: club.college_id ?? club.university_id ?? "",
      category: club.category,
      description: club.description,
      establishedYear: club.established_year?.toString() ?? "",
      organizerName: club.organizer_name,
      organizerRole: club.organizer_role,
      email: club.public_contact_email ?? "",
      ...application.links,
      eligibilityType: club.eligibility_type === "any_college" ? "everyone" : club.eligibility_type,
      eligibilityInstitutionIds: club.eligibility_institution_ids ?? [],
      eligibilityDetails: club.eligibility_details ?? "",
      authorized: false,
    });
    setEvidence({
      poster: null,
      events: [],
      idCard: null,
      applicantNotes: application.row.applicant_notes ?? "",
      existingPosterPath: application.row.poster_path,
      existingEventPaths: application.row.event_photo_paths,
      existingIdCardPath: application.row.college_id_path,
    });
  }, [existingApplicationQuery.data]);

  function set<K extends keyof ClubForm>(key: K, value: ClubForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function checkStep(): boolean {
    if (step === 0) {
      if (!form.name.trim() || form.name.trim().length < 2) return fail("Enter the club name.");
      if (!selectedInstitution) return fail("Choose a valid college or university.");
      if (
        form.eligibilityType === "selected_institutions" &&
        form.eligibilityInstitutionIds.length === 0
      )
        return fail("Select at least one college or university for club visibility.");
      if (!form.category) return fail("Choose a club category.");
      if (form.description.trim().length < 20)
        return fail("Add a description of at least 20 characters.");
      if (!form.organizerName.trim() || !form.organizerRole.trim())
        return fail("Organizer name and role are required.");
      if (!form.authorized) return fail("Confirm that you are authorized to represent this club.");
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        return fail("Enter a valid contact email.");
      for (const [platform, value] of [
        ["website", form.website],
        ["instagram", form.instagram],
        ["whatsapp", form.whatsapp],
        ["discord", form.discord],
      ] as const) {
        if (value && !validLink(platform, value))
          return fail(`Enter a valid HTTPS ${platform} URL.`);
      }
      const suppliedLinks = [form.website, form.instagram, form.whatsapp, form.discord]
        .map((url) => url.trim())
        .filter(Boolean)
        .map(normalizeClubLinkUrl);
      if (new Set(suppliedLinks).size !== suppliedLinks.length)
        return fail("Enter each club link only once.");
    }
    if (step === 1 && !evidence.poster && !evidence.existingPosterPath)
      return fail("Upload the official club poster.");
    if (step === 1 && evidence.events.length + evidence.existingEventPaths.length > 5)
      return fail("Upload no more than five event photos.");
    if (
      step === 1 &&
      evidence.events.length + evidence.existingEventPaths.length < 1 &&
      evidence.applicantNotes.trim().length < 10
    )
      return fail(
        "Without an event photo, describe the faculty coordinator confirmation for manual review.",
      );
    if (step === 2 && ((!evidence.idCard && !evidence.existingIdCardPath) || !consent))
      return fail("Upload your institution ID and provide consent.");
    return true;
  }

  async function submit() {
    if (!checkStep()) return;
    setBusy(true);
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId || !selectedInstitution) {
      setBusy(false);
      toast.error("Your session expired. Sign in again to submit.");
      return;
    }
    const uploadedPaths: string[] = [];
    const uploadFile = async (file: File, slot: string): Promise<string> => {
      const extension =
        file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
      const path = `${userId}/${applicationId}/${slot}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage
        .from("club-verification-private")
        .upload(path, file, {
          contentType: file.type,
          upsert: false,
        });
      if (error) throw error;
      uploadedPaths.push(path);
      return path;
    };

    try {
      const posterPath = evidence.poster
        ? await uploadFile(evidence.poster, "poster")
        : evidence.existingPosterPath!;
      const eventPaths: string[] = [...evidence.existingEventPaths];
      for (const [index, file] of evidence.events.entries()) {
        eventPaths.push(await uploadFile(file, `event-${index + 1}`));
      }
      const idPath = evidence.idCard
        ? await uploadFile(evidence.idCard, "organizer-id")
        : evidence.existingIdCardPath!;
      const links = [
        { platform: "website", url: form.website },
        { platform: "instagram", url: form.instagram },
        { platform: "whatsapp", url: form.whatsapp },
        { platform: "discord", url: form.discord },
      ].filter((link) => link.url.trim());
      const payload = {
        club: {
          name: form.name.trim(),
          university_id:
            selectedInstitution.kind === "college"
              ? selectedInstitution.university_id
              : selectedInstitution.id,
          college_id: selectedInstitution.kind === "college" ? selectedInstitution.id : null,
          category: form.category,
          description: form.description.trim(),
          established_year: form.establishedYear,
          organizer_name: form.organizerName.trim(),
          organizer_role: form.organizerRole.trim(),
          public_contact_email: form.email.trim(),
          eligibility_type: form.eligibilityType,
          eligibility_institution_ids:
            form.eligibilityType === "selected_institutions" ? form.eligibilityInstitutionIds : [],
          eligibility_details: form.eligibilityDetails.trim(),
          authorized: form.authorized,
        },
        evidence: {
          poster_path: posterPath,
          event_photo_paths: eventPaths,
          college_id_path: idPath,
          applicant_notes: evidence.applicantNotes.trim(),
          id_consent: consent,
        },
        links,
      };
      const { error } =
        submission && edit
          ? await supabase.rpc("submit_club_edit", {
              _club_id: existingApplicationQuery.data!.row.club_id,
              _base_submission_id: existingApplicationQuery.data!.baseSubmissionId,
              _submission_id: applicationId,
              _payload: payload,
            })
          : submission
            ? await supabase.rpc("resubmit_club_application", {
                _submission_id: applicationId,
                _payload: payload,
              })
            : await supabase.rpc("submit_club_application", {
                _application_id: applicationId,
                _payload: payload,
              });
      if (error) throw error;
      setStep(4);
    } catch (error) {
      if (uploadedPaths.length) {
        const { error: cleanupError } = await supabase.storage
          .from("club-verification-private")
          .remove(uploadedPaths);
        if (cleanupError)
          console.error("Unable to clean up failed club application uploads", cleanupError);
      }
      toast.error("Application wasn't submitted", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  function fail(message: string): false {
    toast.error(message);
    return false;
  }

  if (submission && existingApplicationQuery.isLoading) {
    return (
      <AppShell title={edit ? "Edit club listing" : "Update club application"}>
        <div className="p-8 text-muted-foreground">Loading your application…</div>
      </AppShell>
    );
  }
  if (submission && existingApplicationQuery.isError) {
    return (
      <AppShell title={edit ? "Edit club listing" : "Update club application"}>
        <div className="mx-auto max-w-2xl p-8 text-center">
          <h1 className="font-display text-xl font-semibold">Application unavailable</h1>
          <p className="mt-2 text-sm text-destructive">{existingApplicationQuery.error.message}</p>
          <Button asChild className="mt-4" variant="outline">
            <a href="/clubs/my-applications">Back to my applications</a>
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={edit ? "Edit club listing" : submission ? "Update club application" : "List Your Club"}
    >
      <div className="mx-auto max-w-3xl px-4 py-7 sm:px-6">
        <div className="mb-7">
          <p className="text-sm font-semibold text-primary">CAMPONE CLUBS</p>
          <h1 className="mt-2 font-display text-3xl font-bold">
            {edit
              ? "Edit your club listing"
              : submission
                ? "Update your application"
                : "Club verification"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Share your club details and evidence.{" "}
            {edit
              ? "Your proposed edits will not change the public listing until they are approved."
              : "Your listing stays private until our team approves it."}
          </p>
        </div>
        {step < 4 && (
          <div className="mb-6 grid grid-cols-4 gap-2" aria-label={`Step ${step + 1} of 4`}>
            {["Club details", "Evidence", "Organizer ID", "Review"].map((label, index) => (
              <div
                key={label}
                className={`border-t-2 pt-2 text-[11px] font-semibold sm:text-xs ${index <= step ? "border-primary text-primary" : "border-muted text-muted-foreground"}`}
              >
                {index + 1}. {label}
              </div>
            ))}
          </div>
        )}

        <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-semibold">Club details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Club name">
                  <Input
                    value={form.name}
                    onChange={(event) => set("name", event.target.value)}
                    maxLength={100}
                  />
                </Field>
                <Field label="Club's institution">
                  <Popover open={institutionPickerOpen} onOpenChange={setInstitutionPickerOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={institutionPickerOpen}
                        disabled={edit}
                        className="w-full justify-between font-normal"
                      >
                        <span className="truncate">
                          {selectedInstitution
                            ? `${selectedInstitution.name} (${selectedInstitution.kind})`
                            : "Search for and select the club's institution"}
                        </span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="w-[--radix-popover-trigger-width] max-w-[calc(100vw-2rem)] p-0"
                    >
                      <Command shouldFilter={false}>
                        <CommandInput
                          value={institutionSearch}
                          onValueChange={setInstitutionSearch}
                          placeholder="Search by institution name..."
                        />
                        <CommandList>
                          {institutionSearchTerm.length < 2 ? (
                            <CommandEmpty>Type at least 2 characters to search.</CommandEmpty>
                          ) : institutionQuery.isError ? (
                            <CommandEmpty>Couldn't load institutions.</CommandEmpty>
                          ) : institutionQuery.isFetching &&
                            !institutionQuery.data?.institutions.length ? (
                            <CommandEmpty>Searching institutions...</CommandEmpty>
                          ) : !institutionQuery.data?.institutions.length ? (
                            <CommandEmpty>No matching institutions found.</CommandEmpty>
                          ) : (
                            <CommandGroup heading="Matching institutions">
                              {institutionQuery.data.institutions.map((item) => (
                                <CommandItem
                                  key={`${item.kind}-${item.id}`}
                                  value={`${item.name} ${item.kind}`}
                                  onSelect={() => {
                                    setSelectedInstitution(item);
                                    set("institutionId", item.id);
                                    setInstitutionPickerOpen(false);
                                    setInstitutionSearch("");
                                  }}
                                >
                                  <Check
                                    className={`mr-2 h-4 w-4 ${selectedInstitution?.id === item.id && selectedInstitution.kind === item.kind ? "opacity-100" : "opacity-0"}`}
                                  />
                                  <span className="min-w-0 truncate">{item.name}</span>
                                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                                    {item.kind}
                                  </span>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          )}
                        </CommandList>
                        {institutionQuery.data?.hasMore && (
                          <p className="border-t px-3 py-2 text-xs text-muted-foreground">
                            Showing the first 50 matches of each type. Refine your search for more
                            specific results.
                          </p>
                        )}
                        {institutionQuery.isError && institutionSearchTerm.length >= 2 && (
                          <div className="flex items-center justify-between gap-2 border-t p-3">
                            <p className="text-xs text-destructive">
                              {institutionQuery.error.message}
                            </p>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => void institutionQuery.refetch()}
                            >
                              Retry
                            </Button>
                          </div>
                        )}
                      </Command>
                    </PopoverContent>
                  </Popover>
                  {edit && (
                    <p className="text-xs text-muted-foreground">
                      The club institution can’t be changed through a listing edit.
                    </p>
                  )}
                </Field>
                <Field label="Category">
                  <Select
                    value={form.category}
                    onValueChange={(value) => set("category", value ?? "")}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Established year (optional)">
                  <Input
                    type="number"
                    min="1800"
                    max={new Date().getFullYear()}
                    value={form.establishedYear}
                    onChange={(event) => set("establishedYear", event.target.value)}
                  />
                </Field>
              </div>
              <Field label="Description">
                <Textarea
                  value={form.description}
                  onChange={(event) => set("description", event.target.value)}
                  rows={4}
                  maxLength={4000}
                  placeholder="What does your club do, and who should join?"
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Organizer full name">
                  <Input
                    value={form.organizerName}
                    onChange={(event) => set("organizerName", event.target.value)}
                  />
                </Field>
                <Field label="Organizer role">
                  <Input
                    value={form.organizerRole}
                    onChange={(event) => set("organizerRole", event.target.value)}
                    placeholder="e.g. President"
                  />
                </Field>
                <Field label="Public contact email (optional)">
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(event) => set("email", event.target.value)}
                  />
                </Field>
                <Field label="Eligibility">
                  <Select
                    value={form.eligibilityType}
                    onValueChange={(value) => set("eligibilityType", value ?? "everyone")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="everyone">Open to everyone</SelectItem>
                      <SelectItem value="institution">This institution only</SelectItem>
                      <SelectItem value="selected_institutions">Selected institutions</SelectItem>
                      <SelectItem value="application">Application or organizer approval</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <div className="rounded-xl border border-emerald-600/20 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-100 sm:col-span-2">
                  <p className="font-semibold">What students will see</p>
                  <p className="mt-1">
                    {form.eligibilityType === "institution"
                      ? `Only students at ${selectedInstitution?.name ?? "the institution selected above"} can discover this club.`
                      : form.eligibilityType === "selected_institutions"
                        ? "Only students belonging to the colleges or universities you select below can discover this club."
                        : form.eligibilityType === "application"
                          ? "Students can discover this club, but should apply or get organizer approval to join."
                          : "Students from every institution can discover this club."}
                  </p>
                  {form.eligibilityType === "institution" && !selectedInstitution && (
                    <p className="mt-2 font-medium">
                      Select the exact college or university above to set the visibility scope.
                    </p>
                  )}
                  {form.eligibilityType === "selected_institutions" && (
                    <div className="mt-4 space-y-3">
                      <p className="font-medium">Choose one or more institutions</p>
                      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[160px_minmax(0,1fr)]">
                        <Select
                          value={eligibilityInstitutionKind}
                          onValueChange={(value) => {
                            setEligibilityInstitutionKind(
                              value === "college" || value === "university" ? value : "all",
                            );
                            setEligibilityInstitutionSearch("");
                            setDebouncedEligibilityInstitutionSearch("");
                          }}
                        >
                          <SelectTrigger className="min-w-0 border-emerald-700/20 bg-background text-foreground">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All institutions</SelectItem>
                            <SelectItem value="college">Colleges</SelectItem>
                            <SelectItem value="university">Universities</SelectItem>
                          </SelectContent>
                        </Select>
                        <Popover
                          open={eligibilityPickerOpen}
                          onOpenChange={(open) => {
                            setEligibilityPickerOpen(open);
                            if (!open) setEligibilityInstitutionSearch("");
                          }}
                        >
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="w-full min-w-0 justify-between gap-2 border-emerald-700/20 bg-background text-foreground"
                            >
                              <span className="min-w-0 truncate">Search and add institutions</span>
                              <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            align="start"
                            className="w-[--radix-popover-trigger-width] max-w-[calc(100vw-2rem)] p-0"
                          >
                            <Command shouldFilter={false}>
                              <CommandInput
                                value={eligibilityInstitutionSearch}
                                onValueChange={setEligibilityInstitutionSearch}
                                placeholder="Type at least 2 characters..."
                              />
                              <CommandList>
                                {institutionSearchTerm.length < 2 ? (
                                  <CommandEmpty>Type at least 2 characters to search.</CommandEmpty>
                                ) : institutionQuery.isError ? (
                                  <CommandEmpty>Couldn't load institutions.</CommandEmpty>
                                ) : institutionQuery.isFetching &&
                                  !institutionQuery.data?.institutions.length ? (
                                  <CommandEmpty>Searching institutions...</CommandEmpty>
                                ) : (
                                  (() => {
                                    const matches = (
                                      institutionQuery.data?.institutions ?? []
                                    ).filter(
                                      (item) =>
                                        eligibilityInstitutionKind === "all" ||
                                        item.kind === eligibilityInstitutionKind,
                                    );
                                    return matches.length ? (
                                      <CommandGroup heading="Matching institutions">
                                        {matches.map((item) => {
                                          const selected = form.eligibilityInstitutionIds.includes(
                                            item.id,
                                          );
                                          return (
                                            <CommandItem
                                              key={`${item.kind}-${item.id}`}
                                              value={`${item.name} ${item.kind}`}
                                              onSelect={() => {
                                                if (
                                                  !selected &&
                                                  form.eligibilityInstitutionIds.length >= 50
                                                ) {
                                                  toast.error(
                                                    "You can select up to 50 institutions.",
                                                  );
                                                  return;
                                                }
                                                set(
                                                  "eligibilityInstitutionIds",
                                                  selected
                                                    ? form.eligibilityInstitutionIds.filter(
                                                        (id) => id !== item.id,
                                                      )
                                                    : [...form.eligibilityInstitutionIds, item.id],
                                                );
                                              }}
                                            >
                                              <span
                                                className={`mr-2 grid h-4 w-4 shrink-0 place-items-center rounded-sm border border-primary ${
                                                  selected
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-background"
                                                }`}
                                              >
                                                {selected && <Check className="h-3 w-3" />}
                                              </span>
                                              <span className="min-w-0 truncate">{item.name}</span>
                                              <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                                                {item.kind}
                                              </span>
                                            </CommandItem>
                                          );
                                        })}
                                      </CommandGroup>
                                    ) : (
                                      <CommandEmpty>
                                        No matching{" "}
                                        {eligibilityInstitutionKind === "all"
                                          ? "institutions"
                                          : eligibilityInstitutionKind + "s"}{" "}
                                        found.
                                      </CommandEmpty>
                                    );
                                  })()
                                )}
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </div>
                      {selectedEligibilityInstitutions.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {selectedEligibilityInstitutions.map((item) => (
                            <button
                              key={`${item.kind}-${item.id}`}
                              type="button"
                              onClick={() =>
                                set(
                                  "eligibilityInstitutionIds",
                                  form.eligibilityInstitutionIds.filter((id) => id !== item.id),
                                )
                              }
                              className="rounded-full border border-emerald-700/20 bg-background px-3 py-1 text-xs text-foreground hover:bg-emerald-500/10"
                            >
                              {item.name} ({item.kind}) ×
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs">
                          No institutions selected. Search above and select at least one.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <Field label="Eligibility details (optional)">
                <Input
                  value={form.eligibilityDetails}
                  onChange={(event) => set("eligibilityDetails", event.target.value)}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Official website (HTTPS)">
                  <Input
                    type="url"
                    value={form.website}
                    onChange={(event) => set("website", event.target.value)}
                    placeholder="https://"
                  />
                </Field>
                <Field label="Instagram profile">
                  <Input
                    type="url"
                    value={form.instagram}
                    onChange={(event) => set("instagram", event.target.value)}
                    placeholder="https://instagram.com/..."
                  />
                </Field>
                <Field label="WhatsApp group">
                  <Input
                    type="url"
                    value={form.whatsapp}
                    onChange={(event) => set("whatsapp", event.target.value)}
                    placeholder="https://chat.whatsapp.com/..."
                  />
                </Field>
                <Field label="Discord invite">
                  <Input
                    type="url"
                    value={form.discord}
                    onChange={(event) => set("discord", event.target.value)}
                    placeholder="https://discord.gg/..."
                  />
                </Field>
              </div>
              <label className="flex items-start gap-3 rounded-xl border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.authorized}
                  onChange={(event) => set("authorized", event.target.checked)}
                  className="mt-1 accent-primary"
                />
                <span>I am authorized to submit this application on behalf of this club.</span>
              </label>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-semibold">Club evidence</h2>
              <p className="text-sm text-muted-foreground">
                Upload an official club poster and one to five photos from an event, meeting,
                workshop, or activity. JPG, PNG, and WebP up to 8 MB each.
              </p>
              <FileField
                label="Official poster"
                file={evidence.poster}
                onChange={(file) => setEvidence((current) => ({ ...current, poster: file }))}
              />
              {!evidence.poster && evidence.existingPosterPath && (
                <p className="-mt-3 text-xs text-muted-foreground">
                  An existing private poster will be reused unless you replace it.
                </p>
              )}
              <div>
                <Label>
                  Event photos ({evidence.events.length + evidence.existingEventPaths.length}/5)
                </Label>
                <div className="mt-2 space-y-2">
                  {evidence.existingEventPaths.map((path, index) => (
                    <div
                      key={path}
                      className="flex items-center gap-2 rounded-lg border p-2 text-sm"
                    >
                      <FileImage className="h-4 w-4 text-primary" />
                      <span className="min-w-0 flex-1 truncate">
                        Saved evidence photo {index + 1}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove saved event photo ${index + 1}`}
                        onClick={() =>
                          setEvidence((current) => ({
                            ...current,
                            existingEventPaths: current.existingEventPaths.filter(
                              (_, i) => i !== index,
                            ),
                          }))
                        }
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {evidence.events.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center gap-2 rounded-lg border p-2 text-sm"
                    >
                      <FilePreview file={file} className="h-12 w-12 rounded-md object-cover" />
                      <FileImage className="h-4 w-4 text-primary" />
                      <span className="min-w-0 flex-1 truncate">{file.name}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() =>
                          setEvidence((current) => ({
                            ...current,
                            events: current.events.filter((_, i) => i !== index),
                          }))
                        }
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {evidence.events.length + evidence.existingEventPaths.length < 5 && (
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={(event) => {
                        const chosen = Array.from(event.target.files ?? []);
                        const remaining =
                          5 - evidence.events.length - evidence.existingEventPaths.length;
                        if (chosen.length > remaining)
                          toast.error(`You can add ${remaining} more event photo(s).`);
                        const valid = chosen.slice(0, remaining).filter((file) => checkImage(file));
                        setEvidence((current) => ({
                          ...current,
                          events: [...current.events, ...valid].slice(0, 5),
                        }));
                        event.target.value = "";
                      }}
                    />
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-muted-foreground">
                New clubs without event photos must describe the faculty coordinator confirmation
                below. The application will remain pending for manual review.
              </div>
              <div className="space-y-2">
                <Label htmlFor="club-evidence-notes">
                  Evidence notes or faculty coordinator confirmation
                </Label>
                <Textarea
                  id="club-evidence-notes"
                  value={evidence.applicantNotes}
                  onChange={(event) =>
                    setEvidence((current) => ({
                      ...current,
                      applicantNotes: event.target.value,
                    }))
                  }
                  maxLength={2000}
                  rows={3}
                  placeholder="Explain evidence context or provide faculty coordinator confirmation details."
                />
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-semibold">Organizer verification</h2>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-4 w-4 text-primary" /> Your ID stays private
                </p>
                <p className="mt-2 text-muted-foreground">
                  Only authorized CampOne club reviewers can access the ID image for verification.
                  It is never shown on the public club page. Before launch, the operator must
                  publish the retention duration and configure deletion after the review/appeal
                  period; until then, this feature is not ready for production use.
                </p>
              </div>
              <FileField
                label="Photo of your institution ID card"
                file={evidence.idCard}
                onChange={(file) => setEvidence((current) => ({ ...current, idCard: file }))}
              />
              {!evidence.idCard && evidence.existingIdCardPath && (
                <p className="-mt-3 text-xs text-muted-foreground">
                  An existing private ID image will be reused unless you replace it.
                </p>
              )}
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-1 accent-primary"
                />
                <span>
                  I consent to authorized CampOne reviewers accessing this document for club
                  verification.
                </span>
              </label>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-semibold">Review your application</h2>
              <Summary
                label="Club"
                value={`${form.name} · ${selectedInstitution?.name ?? "Institution"} · ${form.category}`}
              />
              <Summary label="Description" value={form.description} />
              <Summary label="Organizer" value={`${form.organizerName} (${form.organizerRole})`} />
              <Summary
                label="Eligibility"
                value={form.eligibilityDetails || form.eligibilityType.replaceAll("_", " ")}
              />
              <Summary
                label="Evidence"
                value={`${evidence.poster?.name ?? (evidence.existingPosterPath ? "Existing poster" : "No poster")} · ${evidence.events.length + evidence.existingEventPaths.length} event photo(s) · ${evidence.idCard?.name ?? (evidence.existingIdCardPath ? "Existing private ID image" : "No ID image")}`}
              />
              <Summary
                label="Submitted links"
                value={
                  [form.website, form.instagram, form.whatsapp, form.discord]
                    .filter(Boolean)
                    .join(" · ") || "No external links"
                }
              />
              <div className="rounded-xl border bg-muted/40 p-4 text-sm text-muted-foreground">
                Submitting creates a private application. Your club is not visible to students
                unless it is approved.
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="py-8 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600">
                <Check className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold">
                {edit
                  ? "Edits submitted for approval"
                  : submission
                    ? "Application resubmitted"
                    : "Application submitted"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                {edit
                  ? "Your proposed changes have been submitted for review. Your current public listing stays unchanged unless a reviewer approves the edits."
                  : submission
                    ? "Your updated application has been submitted successfully and returned to the verification queue. The club remains private while it is reviewed."
                    : "Your application has been submitted successfully. Your club will remain private while our verification team reviews your information. You will receive a notification when a decision is made. Once approved, your club will become publicly visible on CampOne."}
              </p>
              <Button asChild className="mt-6">
                <a href="/clubs/my-applications">View my applications</a>
              </Button>
            </div>
          )}
          {step < 4 && (
            <div className="mt-7 flex flex-col-reverse justify-between gap-2 border-t pt-5 sm:flex-row">
              <Button
                variant="ghost"
                disabled={step === 0 || busy}
                onClick={() => setStep((current) => current - 1)}
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back
              </Button>
              {step < 3 ? (
                <Button
                  onClick={() => {
                    if (checkStep()) setStep((current) => current + 1);
                  }}
                >
                  <span>Continue</span>
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={() => void submit()} disabled={busy}>
                  {busy
                    ? "Submitting securely…"
                    : submission
                      ? edit
                        ? "Submit edits for approval"
                        : "Resubmit for Verification"
                      : "Submit for Verification"}
                </Button>
              )}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-b pb-3 sm:grid-cols-[150px_1fr]">
      <span className="text-sm font-semibold">{label}</span>
      <span className="break-words text-sm text-muted-foreground">{value}</span>
    </div>
  );
}

function FileField({
  label,
  file,
  onChange,
}: {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="mt-2 flex flex-wrap items-center gap-3 rounded-xl border border-dashed p-4">
        {file ? (
          <FilePreview file={file} className="h-20 w-20 rounded-lg object-cover" />
        ) : (
          <Upload className="h-5 w-5 text-primary" />
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const next = event.target.files?.[0] ?? null;
            if (next && checkImage(next)) onChange(next);
            event.target.value = "";
          }}
        />
        {file && <span className="w-full truncate text-xs text-muted-foreground">{file.name}</span>}
      </div>
      {file && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="mt-2 text-xs font-medium text-destructive"
        >
          Remove file
        </button>
      )}
    </div>
  );
}

function FilePreview({ file, className }: { file: File; className: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);
  return url ? <img src={url} alt={`Preview of ${file.name}`} className={className} /> : null;
}

function checkImage(file: File): boolean {
  const allowed = ["image/jpeg", "image/png", "image/webp"];
  if (!allowed.includes(file.type)) {
    toast.error("Choose a JPG, PNG, or WebP image.");
    return false;
  }
  if (file.size > 8 * 1024 * 1024) {
    toast.error("Each image must be 8 MB or smaller.");
    return false;
  }
  return true;
}

function asJsonObject(value: Json | undefined | null): Record<string, Json | undefined> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
}

function jsonString(value: Json | undefined): string | null {
  return typeof value === "string" ? value : null;
}

function isClubLinkProposal(value: Json): value is { platform: string; url: string } {
  const link = asJsonObject(value);
  return typeof link?.platform === "string" && typeof link.url === "string";
}

function validLink(platform: string, value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (platform === "instagram") return ["instagram.com", "www.instagram.com"].includes(host);
    if (platform === "whatsapp")
      return ["chat.whatsapp.com", "wa.me", "whatsapp.com", "www.whatsapp.com"].includes(host);
    if (platform === "discord")
      return ["discord.gg", "discord.com", "www.discord.com"].includes(host);
    return !!host;
  } catch {
    return false;
  }
}

