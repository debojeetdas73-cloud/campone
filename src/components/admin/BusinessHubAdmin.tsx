import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";
import {
  Building2,
  Check,
  CreditCard,
  FileCheck2,
  Flag,
  Loader2,
  ShieldCheck,
  Sparkles,
  Store,
  Tag,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import {
  BUSINESS_VERIFICATION_BUCKET,
  businessDb,
  errorMessage,
  formatRupees,
  publicBusinessImage,
  type BusinessCategory,
  type BusinessPlan,
} from "@/lib/business-hub";

type BusinessRow = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  business_type: string;
  description: string;
  city: string;
  state: string;
  logo_path: string | null;
  website_url: string | null;
  whatsapp_url: string | null;
  instagram_url: string | null;
  university_id: string | null;
  college_id: string | null;
  status: string;
  created_at: string;
  business_categories: { name: string } | { name: string }[] | null;
  universities: { name: string } | { name: string }[] | null;
  colleges: { name: string } | { name: string }[] | null;
};
type ProductRow = {
  id: string;
  business_id: string;
  owner_id: string;
  title: string;
  description: string;
  price_minor: number;
  status: string;
  listing_type: string;
  seller_feedback: string | null;
  created_at: string;
};
type PaymentRow = {
  id: string;
  business_id: string;
  owner_id: string;
  plan_id: string | null;
  promotion_id: string | null;
  amount_minor: number;
  currency: string;
  claimed_reference: string | null;
  confirmed_reference: string | null;
  status: string;
  failure_reason: string | null;
  created_at: string;
};
type PromotionRow = {
  id: string;
  business_id: string;
  owner_id: string;
  is_plan_benefit: boolean;
  price_minor: number;
  status: string;
  starts_at: string | null;
  ends_at: string | null;
  seller_feedback: string | null;
  created_at: string;
};
type VerificationRow = {
  id: string;
  business_id: string;
  owner_id: string;
  verification_type: string;
  storage_path: string;
  status: string;
  seller_feedback: string | null;
  created_at: string;
};
type ReportRow = {
  id: string;
  business_id: string | null;
  product_id: string | null;
  reporter_id: string | null;
  reason: string;
  description: string;
  status: string;
  resolution_notes: string | null;
  created_at: string;
};
type AuditRow = {
  id: string;
  business_id: string | null;
  actor_id: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  previous_status: string | null;
  new_status: string | null;
  reason: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
};
type ProfileName = { user_id: string; full_name: string | null; email: string | null };

const views = [
  "submissions",
  "listings",
  "payments",
  "verification",
  "campaigns",
  "reports",
  "categories-plans",
  "audit",
] as const;
type View = (typeof views)[number];

export default function BusinessHubAdmin() {
  const [view, setView] = useState<View>("submissions");
  const queryClient = useQueryClient();
  const invalidateAll = async () => {
    await queryClient.invalidateQueries({ queryKey: ["business-hub", "admin"] });
  };

  const businesses = useQuery({
    queryKey: ["business-hub", "admin", "businesses"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("businesses")
        .select(
          "id,owner_id,name,slug,business_type,description,city,state,logo_path,website_url,whatsapp_url,instagram_url,university_id,college_id,status,created_at,business_categories(name),universities(name),colleges(name)",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as BusinessRow[];
    },
  });
  const products = useQuery({
    queryKey: ["business-hub", "admin", "products"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_products")
        .select(
          "id,business_id,owner_id,title,description,price_minor,status,listing_type,seller_feedback,created_at",
        )
        .in("status", ["pending_review", "changes_requested"])
        .order("created_at", { ascending: true })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as ProductRow[];
    },
  });
  const payments = useQuery({
    queryKey: ["business-hub", "admin", "payments"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_payments")
        .select(
          "id,business_id,owner_id,plan_id,promotion_id,amount_minor,currency,claimed_reference,confirmed_reference,status,failure_reason,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as PaymentRow[];
    },
  });
  const promotions = useQuery({
    queryKey: ["business-hub", "admin", "promotions"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_promotions")
        .select(
          "id,business_id,owner_id,is_plan_benefit,price_minor,status,starts_at,ends_at,seller_feedback,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as PromotionRow[];
    },
  });
  const verification = useQuery({
    queryKey: ["business-hub", "admin", "verification"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_verification_documents")
        .select(
          "id,business_id,owner_id,verification_type,storage_path,status,seller_feedback,created_at",
        )
        .eq("status", "pending")
        .order("created_at", { ascending: true })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as VerificationRow[];
    },
  });
  const reports = useQuery({
    queryKey: ["business-hub", "admin", "reports"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_reports")
        .select(
          "id,business_id,product_id,reporter_id,reason,description,status,resolution_notes,created_at",
        )
        .in("status", ["open", "reviewing"])
        .order("created_at", { ascending: true })
        .limit(500);
      if (error) throw error;
      return (data ?? []) as ReportRow[];
    },
  });
  const categories = useQuery({
    queryKey: ["business-hub", "admin", "categories"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_categories")
        .select("id,name,slug,description,sort_order,is_active")
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as BusinessCategory[];
    },
  });
  const plans = useQuery({
    queryKey: ["business-hub", "admin", "plans"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_plans")
        .select(
          "id,code,name,price_monthly_minor,currency,active_listing_limit,gallery_image_limit,featured_placements_per_month,featured_duration_days,benefits,is_active",
        )
        .order("price_monthly_minor");
      if (error) throw error;
      return (data ?? []) as BusinessPlan[];
    },
  });
  const settings = useQuery({
    queryKey: ["business-hub", "admin", "settings"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_settings")
        .select("key,value")
        .in("key", ["promotion_price_minor", "promotion_duration_days"]);
      if (error) throw error;
      return Object.fromEntries(
        (data ?? []).map((row: { key: string; value: unknown }) => [row.key, Number(row.value)]),
      ) as Record<string, number>;
    },
  });
  const audit = useQuery({
    queryKey: ["business-hub", "admin", "audit"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_audit_logs")
        .select(
          "id,business_id,actor_id,action,target_type,target_id,previous_status,new_status,reason,metadata,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return (data ?? []) as AuditRow[];
    },
  });

  const allBusiness = businesses.data ?? [];
  const ownerIds = [
    ...new Set([
      ...allBusiness.map((item) => item.owner_id),
      ...(payments.data ?? []).map((item) => item.owner_id),
      ...(promotions.data ?? []).map((item) => item.owner_id),
      ...(verification.data ?? []).map((item) => item.owner_id),
    ]),
  ];
  const owners = useQuery({
    queryKey: ["business-hub", "admin", "owners", ownerIds.join(",")],
    enabled: ownerIds.length > 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("user_id,full_name,email")
        .in("user_id", ownerIds);
      if (error) throw error;
      return (data ?? []) as ProfileName[];
    },
  });
  const ownerMap = new Map(
    (owners.data ?? []).map((profile) => [
      profile.user_id,
      profile.full_name || profile.email || profile.user_id,
    ]),
  );
  const businessMap = new Map(allBusiness.map((item) => [item.id, item]));

  const submitBusinessDecision = async (business: BusinessRow, status: string, reason: string) => {
    if (["changes_requested", "rejected", "suspended"].includes(status) && !reason.trim()) {
      toast.error("Add an explanation for the seller before continuing.");
      return;
    }
    try {
      if (reason.trim() || ["approved"].includes(status)) {
        const { data: existingDetails, error: lookupError } = await businessDb
          .from("business_private_details")
          .select("business_id")
          .eq("business_id", business.id)
          .maybeSingle();
        if (lookupError) throw lookupError;
        const result = existingDetails
          ? await businessDb
              .from("business_private_details")
              .update({ moderation_feedback: reason.trim() || null })
              .eq("business_id", business.id)
          : await businessDb.from("business_private_details").insert({
              business_id: business.id,
              owner_id: business.owner_id,
              moderation_feedback: reason.trim() || null,
            });
        if (result.error) throw result.error;
      }
      const { error } = await businessDb
        .from("businesses")
        .update({ status })
        .eq("id", business.id);
      if (error) throw error;
      await notifySeller(
        business,
        status === "approved"
          ? "Business approved"
          : status === "changes_requested"
            ? "More information requested"
            : status === "rejected"
              ? "Business submission declined"
              : status === "suspended"
                ? "Business suspended"
                : "Business restored",
        reason.trim() || statusNotification(status),
      );
      await invalidateAll();
      toast.success(`Business marked ${status.replaceAll("_", " ")}.`);
    } catch (error) {
      toast.error(errorMessage(error, "The review action could not be saved."));
    }
  };

  const markPayment = async (
    payment: PaymentRow,
    status: "verified" | "failed" | "refunded",
    reference: string,
    reason: string,
  ) => {
    if (status === "verified" && !reference.trim() && !payment.claimed_reference?.trim()) {
      toast.error("Enter the reference checked against payment evidence.");
      return;
    }
    if (status !== "verified" && !reason.trim()) {
      toast.error("Enter the reason before updating this payment.");
      return;
    }
    const { error } = await businessDb
      .from("business_payments")
      .update({
        status,
        confirmed_reference:
          status === "verified"
            ? reference.trim() || payment.claimed_reference
            : payment.confirmed_reference,
        failure_reason: status === "verified" ? null : reason.trim(),
      })
      .eq("id", payment.id);
    if (error) {
      toast.error(errorMessage(error, "The payment review could not be saved."));
      return;
    }
    const linked = businessMap.get(payment.business_id);
    if (linked)
      await notifySeller(
        linked,
        status === "verified"
          ? "Payment confirmed"
          : status === "refunded"
            ? "Payment refunded"
            : "Payment needs attention",
        status === "verified"
          ? "CampOne confirmed your payment. Plan access is reflected in your seller dashboard."
          : reason.trim(),
      );
    await invalidateAll();
    toast.success(
      status === "verified"
        ? "Payment verified and entitlements updated."
        : `Payment marked ${status}.`,
    );
  };

  const actOnPromotion = async (
    campaign: PromotionRow,
    status: "active" | "cancelled",
    reason: string,
  ) => {
    if (status === "cancelled" && !reason.trim()) {
      toast.error("Add a reason before cancelling this campaign.");
      return;
    }
    const { error } = await businessDb
      .from("business_promotions")
      .update({ status, seller_feedback: status === "cancelled" ? reason.trim() : null })
      .eq("id", campaign.id);
    if (error) {
      toast.error(errorMessage(error, "The campaign could not be updated."));
      return;
    }
    const linked = businessMap.get(campaign.business_id);
    if (linked)
      await notifySeller(
        linked,
        status === "active" ? "Promotion activated" : "Promotion not activated",
        status === "active" ? "Your time-limited placement is now active." : reason.trim(),
      );
    await invalidateAll();
    toast.success(status === "active" ? "Campaign approved and started." : "Campaign cancelled.");
  };

  const reviewVerification = async (
    document: VerificationRow,
    status: "verified" | "rejected",
    feedback: string,
    notes: string,
  ) => {
    if (status === "rejected" && !feedback.trim()) {
      toast.error("Give the seller a reason for the rejection.");
      return;
    }
    try {
      const { error } = await businessDb
        .from("business_verification_documents")
        .update({ status, seller_feedback: status === "rejected" ? feedback.trim() : null })
        .eq("id", document.id);
      if (error) throw error;
      const { error: noteError } = await businessDb.from("business_verification_reviews").upsert(
        {
          document_id: document.id,
          reviewer_id: (await supabase.auth.getUser()).data.user!.id,
          internal_notes: notes.trim() || null,
        },
        { onConflict: "document_id" },
      );
      if (noteError) throw noteError;
      const linked = businessMap.get(document.business_id);
      if (linked)
        await notifySeller(
          linked,
          status === "verified" ? "Verification completed" : "Verification needs attention",
          status === "verified" ? "Your submitted evidence has been reviewed." : feedback.trim(),
        );
      await invalidateAll();
      toast.success(`Verification marked ${status}.`);
    } catch (error) {
      toast.error(errorMessage(error, "The verification review could not be saved."));
    }
  };

  const updateReport = async (
    report: ReportRow,
    status: "reviewing" | "resolved" | "dismissed",
    notes: string,
  ) => {
    const { data: userData } = await supabase.auth.getUser();
    const { error } = await businessDb
      .from("business_reports")
      .update({
        status,
        resolution_notes: notes.trim() || null,
        resolved_by:
          status === "resolved" || status === "dismissed" ? (userData.user?.id ?? null) : null,
        resolved_at:
          status === "resolved" || status === "dismissed" ? new Date().toISOString() : null,
      })
      .eq("id", report.id);
    if (error) {
      toast.error(errorMessage(error));
      return;
    }
    await invalidateAll();
    toast.success("Report updated.");
  };

  if (businesses.isLoading)
    return (
      <div className="mt-5 space-y-3">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  if (businesses.error)
    return (
      <div
        role="alert"
        className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm"
      >
        {errorMessage(businesses.error, "Business Hub admin data could not be loaded.")}
      </div>
    );

  const pendingBusinessCount = allBusiness.filter(
    (item) => item.status === "pending_review",
  ).length;
  const pendingListingCount = (products.data ?? []).filter(
    (item) => item.status === "pending_review",
  ).length;
  const pendingPaymentCount = (payments.data ?? []).filter(
    (item) => item.status === "submitted",
  ).length;
  const pendingVerificationCount = verification.data?.length ?? 0;
  const pendingCampaignCount = (promotions.data ?? []).filter(
    (item) => item.status === "pending_review",
  ).length;
  const openReportCount = reports.data?.length ?? 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <CountCard
          title="Businesses"
          value={allBusiness.length}
          icon={<Store className="h-4 w-4" />}
        />
        <CountCard
          title="Submissions"
          value={pendingBusinessCount}
          icon={<Building2 className="h-4 w-4" />}
        />
        <CountCard
          title="Listings"
          value={pendingListingCount}
          icon={<Tag className="h-4 w-4" />}
        />
        <CountCard
          title="Payments"
          value={pendingPaymentCount}
          icon={<CreditCard className="h-4 w-4" />}
        />
        <CountCard
          title="Verification"
          value={pendingVerificationCount}
          icon={<ShieldCheck className="h-4 w-4" />}
        />
        <CountCard title="Reports" value={openReportCount} icon={<Flag className="h-4 w-4" />} />
      </div>

      <Tabs value={view} onValueChange={(value) => setView(value as View)}>
        <TabsList className="flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl bg-muted/70 p-1">
          <TabsTrigger value="submissions" className="shrink-0 rounded-lg">
            Submissions <CountDot value={pendingBusinessCount} />
          </TabsTrigger>
          <TabsTrigger value="listings" className="shrink-0 rounded-lg">
            Listings <CountDot value={pendingListingCount} />
          </TabsTrigger>
          <TabsTrigger value="payments" className="shrink-0 rounded-lg">
            Payments <CountDot value={pendingPaymentCount} />
          </TabsTrigger>
          <TabsTrigger value="verification" className="shrink-0 rounded-lg">
            Verification <CountDot value={pendingVerificationCount} />
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="shrink-0 rounded-lg">
            Campaigns <CountDot value={pendingCampaignCount} />
          </TabsTrigger>
          <TabsTrigger value="reports" className="shrink-0 rounded-lg">
            Reports <CountDot value={openReportCount} />
          </TabsTrigger>
          <TabsTrigger value="categories-plans" className="shrink-0 rounded-lg">
            Categories & plans
          </TabsTrigger>
          <TabsTrigger value="audit" className="shrink-0 rounded-lg">
            Audit history
          </TabsTrigger>
        </TabsList>

        <TabsContent value="submissions" className="mt-4 space-y-3">
          {allBusiness.filter((item) =>
            ["pending_review", "changes_requested", "rejected", "suspended"].includes(item.status),
          ).length ? (
            allBusiness
              .filter((item) =>
                ["pending_review", "changes_requested", "rejected", "suspended"].includes(
                  item.status,
                ),
              )
              .map((item) => (
                <BusinessReviewCard
                  key={item.id}
                  business={item}
                  sellerName={ownerMap.get(item.owner_id) ?? item.owner_id}
                  onDecision={(status, reason) => void submitBusinessDecision(item, status, reason)}
                />
              ))
          ) : (
            <EmptyAdmin
              icon={<Building2 className="h-5 w-5" />}
              title="No business reviews waiting"
              message="New seller submissions appear here after they submit their draft."
            />
          )}
        </TabsContent>

        <TabsContent value="listings" className="mt-4 space-y-3">
          {products.isLoading ? (
            <Skeleton className="h-40 rounded-2xl" />
          ) : (products.data ?? []).filter((item) =>
              ["pending_review", "changes_requested"].includes(item.status),
            ).length ? (
            (products.data ?? [])
              .filter((item) => ["pending_review", "changes_requested"].includes(item.status))
              .map((item) => (
                <ProductReviewCard
                  key={item.id}
                  product={item}
                  business={businessMap.get(item.business_id)}
                  sellerName={ownerMap.get(item.owner_id) ?? item.owner_id}
                  onReview={async (status, reason) => {
                    if (["changes_requested", "removed"].includes(status) && !reason.trim()) {
                      toast.error("Explain the reason to the seller.");
                      return;
                    }
                    const { error } = await businessDb
                      .from("business_products")
                      .update({
                        status,
                        seller_feedback:
                          status === "changes_requested" || status === "removed"
                            ? reason.trim()
                            : null,
                      })
                      .eq("id", item.id);
                    if (error) {
                      toast.error(errorMessage(error));
                      return;
                    }
                    await invalidateAll();
                    toast.success(`Listing marked ${status.replaceAll("_", " ")}.`);
                  }}
                />
              ))
          ) : (
            <EmptyAdmin
              icon={<Tag className="h-5 w-5" />}
              title="No catalogue reviews waiting"
              message="Submitted product and service listings appear here."
            />
          )}
        </TabsContent>

        <TabsContent value="payments" className="mt-4 space-y-3">
          {(payments.data ?? []).filter(
            (payment) => payment.status === "submitted" || payment.status === "verified",
          ).length ? (
            (payments.data ?? [])
              .filter((payment) => payment.status === "submitted" || payment.status === "verified")
              .map((payment) => (
                <PaymentReviewCard
                  key={payment.id}
                  payment={payment}
                  business={businessMap.get(payment.business_id)}
                  sellerName={ownerMap.get(payment.owner_id) ?? payment.owner_id}
                  plans={plans.data ?? []}
                  onAction={(status, reference, reason) =>
                    void markPayment(payment, status, reference, reason)
                  }
                />
              ))
          ) : (
            <EmptyAdmin
              icon={<CreditCard className="h-5 w-5" />}
              title="No payment requests"
              message="Seller-submitted manual payment requests will appear here."
            />
          )}
        </TabsContent>

        <TabsContent value="verification" className="mt-4 space-y-3">
          {verification.isLoading ? (
            <Skeleton className="h-48 rounded-2xl" />
          ) : (verification.data ?? []).length ? (
            (verification.data ?? []).map((doc) => (
              <VerificationReviewCard
                key={doc.id}
                document={doc}
                business={businessMap.get(doc.business_id)}
                sellerName={ownerMap.get(doc.owner_id) ?? doc.owner_id}
                onReview={(status, feedback, notes) =>
                  void reviewVerification(doc, status, feedback, notes)
                }
              />
            ))
          ) : (
            <EmptyAdmin
              icon={<ShieldCheck className="h-5 w-5" />}
              title="No verification evidence waiting"
              message="Private evidence remains separate from public business approval."
            />
          )}
        </TabsContent>

        <TabsContent value="campaigns" className="mt-4 space-y-3">
          {(promotions.data ?? []).filter(
            (item) =>
              item.status === "pending_payment" ||
              item.status === "pending_review" ||
              item.status === "active",
          ).length ? (
            (promotions.data ?? [])
              .filter(
                (item) =>
                  item.status === "pending_payment" ||
                  item.status === "pending_review" ||
                  item.status === "active",
              )
              .map((campaign) => (
                <CampaignReviewCard
                  key={campaign.id}
                  campaign={campaign}
                  business={businessMap.get(campaign.business_id)}
                  onAction={(status, reason) => void actOnPromotion(campaign, status, reason)}
                />
              ))
          ) : (
            <EmptyAdmin
              icon={<Sparkles className="h-5 w-5" />}
              title="No campaigns to review"
              message="Paid and Premium featured placements appear here for activation and expiration review."
            />
          )}
        </TabsContent>

        <TabsContent value="reports" className="mt-4 space-y-3">
          {(reports.data ?? []).length ? (
            (reports.data ?? []).map((report) => (
              <ReportReviewCard
                key={report.id}
                report={report}
                business={
                  report.business_id
                    ? businessMap.get(report.business_id)
                    : report.product_id
                      ? businessMap.get(
                          (products.data ?? []).find((item) => item.id === report.product_id)
                            ?.business_id ?? "",
                        )
                      : undefined
                }
                onAction={(status, notes) => void updateReport(report, status, notes)}
              />
            ))
          ) : (
            <EmptyAdmin
              icon={<Flag className="h-5 w-5" />}
              title="No open reports"
              message="Reports submitted by visitors appear here."
            />
          )}
        </TabsContent>

        <TabsContent value="categories-plans" className="mt-4 grid gap-4 xl:grid-cols-2">
          <CategoryManager
            categories={categories.data ?? []}
            loading={categories.isLoading}
            onChanged={invalidateAll}
          />
          <div className="space-y-4">
            <PromotionSettings
              settings={settings.data ?? {}}
              loading={settings.isLoading}
              onChanged={invalidateAll}
            />
            <PlanManager
              plans={plans.data ?? []}
              loading={plans.isLoading}
              onChanged={invalidateAll}
            />
          </div>
        </TabsContent>

        <TabsContent value="audit" className="mt-4">
          {audit.isLoading ? (
            <Skeleton className="h-60 rounded-2xl" />
          ) : (audit.data ?? []).length ? (
            <div className="space-y-2">
              {(audit.data ?? []).map((entry) => (
                <AuditCard
                  key={entry.id}
                  entry={entry}
                  business={entry.business_id ? businessMap.get(entry.business_id) : undefined}
                />
              ))}
            </div>
          ) : (
            <EmptyAdmin
              icon={<FileCheck2 className="h-5 w-5" />}
              title="No audit records yet"
              message="Sensitive review, payment, promotion, verification, and plan changes are recorded here."
            />
          )}
        </TabsContent>
      </Tabs>
      <p className="text-xs text-muted-foreground">
        Business approval, verification, plan entitlements, manual payment status, and paid
        placement are stored as separate records. This dashboard never grants itself administrative
        access; database policies check the CampOne site-admin role.
      </p>
    </div>
  );

  async function notifySeller(business: BusinessRow, title: string, body: string) {
    try {
      const { error } = await supabase.from("notifications").insert({
        user_id: business.owner_id,
        university_id: business.university_id,
        title: `Business Hub: ${title}`,
        body,
      });
      if (error)
        toast.error("Saved successfully, but the in-app notification could not be delivered.");
    } catch {
      toast.error("Saved successfully, but the in-app notification could not be delivered.");
    }
  }
}

function CountCard({ title, value, icon }: { title: string; value: number; icon: ReactNode }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex items-center justify-between p-4">
        <div>
          <p className="text-xs text-muted-foreground">{title}</p>
          <p className="mt-1 font-display text-2xl font-semibold">{value}</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </span>
      </CardContent>
    </Card>
  );
}

function CountDot({ value }: { value: number }) {
  return value > 0 ? (
    <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] leading-none text-primary-foreground">
      {value}
    </span>
  ) : null;
}

function relationName(
  relation:
    BusinessRow["business_categories"] | BusinessRow["universities"] | BusinessRow["colleges"],
) {
  return Array.isArray(relation) ? relation[0]?.name : relation?.name;
}

function BusinessReviewCard({
  business,
  sellerName,
  onDecision,
}: {
  business: BusinessRow;
  sellerName: string;
  onDecision: (status: string, reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  const image = publicBusinessImage(business.logo_path);
  const category = relationName(business.business_categories);
  const college = relationName(business.colleges);
  const university = relationName(business.universities);
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex min-w-0 flex-1 gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
              {image ? (
                <img src={image} alt="" className="h-full w-full object-cover" />
              ) : (
                <Store className="h-6 w-6 text-muted-foreground" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold">{business.name}</h3>
                <AdminStatus status={business.status} />
                <Badge variant="outline" className="rounded-full capitalize">
                  {business.business_type}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Submitted by {sellerName} ·{" "}
                {new Date(business.created_at).toLocaleDateString("en-IN")}
              </p>
              <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                {business.description}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{category ?? ""}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {business.city}, {business.state}
                {college ? ` · ${college}` : ""}
                {university ? ` · ${university}` : ""}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                {business.website_url && (
                  <a
                    href={business.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    Website
                  </a>
                )}
                {business.whatsapp_url && (
                  <a
                    href={business.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    WhatsApp
                  </a>
                )}
                {business.instagram_url && (
                  <a
                    href={business.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="w-full space-y-2 lg:w-72">
            <Textarea
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              rows={3}
              maxLength={2000}
              placeholder="Seller feedback (required for changes, rejection, or suspension)"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                className="rounded-lg"
                onClick={() => onDecision("approved", reason)}
              >
                <Check className="mr-1.5 h-3.5 w-3.5" />
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-lg"
                onClick={() => onDecision("changes_requested", reason)}
              >
                Request changes
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="rounded-lg"
                onClick={() => onDecision("rejected", reason)}
              >
                Reject
              </Button>
              {business.status === "approved" ? (
                <Button
                  size="sm"
                  variant="destructive"
                  className="rounded-lg"
                  onClick={() => onDecision("suspended", reason)}
                >
                  Suspend
                </Button>
              ) : null}
              {business.status === "suspended" && (
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-lg"
                  onClick={() => onDecision("approved", "")}
                >
                  Restore
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductReviewCard({
  product,
  business,
  sellerName,
  onReview,
}: {
  product: ProductRow;
  business?: BusinessRow;
  sellerName: string;
  onReview: (status: string, reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-semibold">{product.title}</h3>
              <AdminStatus status={product.status} />
              <Badge variant="outline" className="rounded-full capitalize">
                {product.listing_type}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {business?.name ?? "Business"} · {sellerName} · {formatRupees(product.price_minor)}
            </p>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">
              {product.description}
            </p>
          </div>
          <div className="w-full space-y-2 md:max-w-sm">
            <Textarea
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              rows={2}
              placeholder="Reason for requesting changes or removing a listing"
            />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" className="rounded-lg" onClick={() => onReview("published", "")}>
                Approve listing
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-lg"
                onClick={() => onReview("changes_requested", reason)}
              >
                Request changes
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="rounded-lg"
                onClick={() => onReview("removed", reason)}
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PaymentReviewCard({
  payment,
  business,
  sellerName,
  plans,
  onAction,
}: {
  payment: PaymentRow;
  business?: BusinessRow;
  sellerName: string;
  plans: BusinessPlan[];
  onAction: (status: "verified" | "failed" | "refunded", reference: string, reason: string) => void;
}) {
  const [reference, setReference] = useState(
    payment.confirmed_reference ?? payment.claimed_reference ?? "",
  );
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const plan = plans.find((item) => item.id === payment.plan_id);
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display font-semibold">{business?.name ?? "Business"}</h3>
              <AdminStatus status={payment.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {sellerName} ·{" "}
              {payment.plan_id ? (plan?.name ?? "Plan payment") : "Promotion campaign"} ·{" "}
              {formatRupees(payment.amount_minor)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Seller reference: {payment.claimed_reference || "Not provided"} · Submitted{" "}
              {new Date(payment.created_at).toLocaleString("en-IN")}
            </p>
            {payment.confirmed_reference && (
              <p className="mt-1 text-xs text-muted-foreground">
                Confirmed reference: {payment.confirmed_reference}
              </p>
            )}
          </div>
          <div className="w-full space-y-2 lg:max-w-sm">
            <Input
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              maxLength={200}
              placeholder="Reference checked against payment evidence"
              disabled={payment.status === "verified"}
            />
            <Textarea
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              rows={2}
              placeholder="Reason for failure or refund"
            />
            {payment.status === "submitted" ? (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="rounded-lg"
                  onClick={() => {
                    setBusy(true);
                    onAction("verified", reference, "");
                    setBusy(false);
                  }}
                  disabled={busy}
                >
                  Verify payment
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="rounded-lg"
                  onClick={() => onAction("failed", reference, reason)}
                >
                  Mark failed
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="destructive"
                className="rounded-lg"
                onClick={() => onAction("refunded", reference, reason)}
              >
                Record refund
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function VerificationReviewCard({
  document,
  business,
  sellerName,
  onReview,
}: {
  document: VerificationRow;
  business?: BusinessRow;
  sellerName: string;
  onReview: (status: "verified" | "rejected", feedback: string, notes: string) => void;
}) {
  const [feedback, setFeedback] = useState("");
  const [notes, setNotes] = useState("");
  const [signedUrl, setSignedUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const openDocument = async () => {
    setLoading(true);
    const { data, error } = await businessDb.storage
      .from(BUSINESS_VERIFICATION_BUCKET)
      .createSignedUrl(document.storage_path, 60);
    setLoading(false);
    if (error) {
      toast.error(errorMessage(error, "Private document could not be opened."));
      return;
    }
    setSignedUrl(data.signedUrl);
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 xl:flex-row">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display font-semibold">{business?.name ?? "Business"}</h3>
              <AdminStatus status={document.verification_type} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {sellerName} · {document.verification_type.replaceAll("_", " ")} · submitted{" "}
              {new Date(document.created_at).toLocaleDateString("en-IN")}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                className="rounded-lg"
                onClick={() => void openDocument()}
                disabled={loading}
              >
                {loading && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}Open private
                file
              </Button>
              {signedUrl && (
                <a
                  href={signedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary underline"
                >
                  Open signed link
                </a>
              )}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              The signed link expires after one minute. Do not copy it into public content.
            </p>
          </div>
          <div className="grid w-full gap-2 md:grid-cols-2 xl:max-w-2xl">
            <Textarea
              value={feedback}
              onChange={(event) => setFeedback(event.target.value)}
              rows={3}
              placeholder="Seller-facing explanation (required on rejection)"
            />
            <Textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              placeholder="Private reviewer notes"
            />
            <div className="flex gap-2 md:col-span-2">
              <Button
                size="sm"
                className="rounded-lg"
                onClick={() => onReview("verified", "", notes)}
              >
                Verify this evidence
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="rounded-lg"
                onClick={() => onReview("rejected", feedback, notes)}
              >
                Reject
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CampaignReviewCard({
  campaign,
  business,
  onAction,
}: {
  campaign: PromotionRow;
  business?: BusinessRow;
  onAction: (status: "active" | "cancelled", reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display font-semibold">{business?.name ?? "Business"}</h3>
            <AdminStatus status={campaign.status} />
            <Badge variant="outline" className="rounded-full">
              {campaign.is_plan_benefit ? "Premium benefit" : "Paid campaign"}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatRupees(campaign.price_minor)} · submitted{" "}
            {new Date(campaign.created_at).toLocaleDateString("en-IN")}
          </p>
          {campaign.status === "active" && (
            <p className="mt-1 text-xs text-muted-foreground">
              {campaign.starts_at ? new Date(campaign.starts_at).toLocaleString("en-IN") : ""} –{" "}
              {campaign.ends_at ? new Date(campaign.ends_at).toLocaleString("en-IN") : ""}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:max-w-lg">
          <Input
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={2000}
            placeholder="Reason if cancelling"
          />
          {campaign.status === "pending_review" ? (
            <>
              <Button size="sm" className="rounded-lg" onClick={() => onAction("active", "")}>
                Approve placement
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="rounded-lg"
                onClick={() => onAction("cancelled", reason)}
              >
                Cancel
              </Button>
            </>
          ) : campaign.status === "active" ? (
            <Button
              size="sm"
              variant="destructive"
              className="rounded-lg"
              onClick={() => onAction("cancelled", reason)}
            >
              End campaign
            </Button>
          ) : (
            <Badge variant="secondary" className="self-center rounded-full">
              Payment pending
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ReportReviewCard({
  report,
  business,
  onAction,
}: {
  report: ReportRow;
  business?: BusinessRow;
  onAction: (status: "reviewing" | "resolved" | "dismissed", notes: string) => void;
}) {
  const [notes, setNotes] = useState(report.resolution_notes ?? "");
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display font-semibold">{business?.name ?? "Reported listing"}</h3>
            <AdminStatus status={report.status} />
            <Badge variant="outline" className="rounded-full capitalize">
              {report.reason}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Reported {new Date(report.created_at).toLocaleString("en-IN")}
            {report.reporter_id ? ` · User ${report.reporter_id}` : " · Anonymous report"}
          </p>
          <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">
            {report.description}
          </p>
        </div>
        <div className="w-full space-y-2 lg:max-w-md">
          <Textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={2}
            placeholder="Resolution notes"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              className="rounded-lg"
              onClick={() => onAction("reviewing", notes)}
            >
              Mark reviewing
            </Button>
            <Button size="sm" className="rounded-lg" onClick={() => onAction("resolved", notes)}>
              Resolve
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="rounded-lg"
              onClick={() => onAction("dismissed", notes)}
            >
              Dismiss
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CategoryManager({
  categories,
  loading,
  onChanged,
}: {
  categories: BusinessCategory[];
  loading: boolean;
  onChanged: () => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      toast.error("Category name must contain at least two characters.");
      return;
    }
    const slug = trimmed
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setBusy(true);
    const { error } = await businessDb
      .from("business_categories")
      .insert({ name: trimmed, slug, sort_order: categories.length * 10 });
    setBusy(false);
    if (error) {
      toast.error(errorMessage(error));
      return;
    }
    setName("");
    await onChanged();
    toast.success("Category added.");
  };
  const change = async (category: BusinessCategory) => {
    const { error } = await businessDb
      .from("business_categories")
      .update({ is_active: !category.is_active })
      .eq("id", category.id);
    if (error) {
      toast.error(errorMessage(error));
      return;
    }
    await onChanged();
    toast.success(
      category.is_active ? "Category hidden from public filters." : "Category made available.",
    );
  };
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="font-display text-lg">Business categories</CardTitle>
        <CardDescription>
          Categories are stored in the database and can be changed without a frontend release.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
            placeholder="New category"
          />
          <Button className="shrink-0 rounded-xl" onClick={() => void save()} disabled={busy}>
            Add
          </Button>
        </div>
        {loading ? (
          <Skeleton className="mt-4 h-40" />
        ) : (
          <div className="mt-4 space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium">{category.name}</p>
                  <p className="text-xs text-muted-foreground">/{category.slug}</p>
                </div>
                <Button
                  size="sm"
                  variant={category.is_active ? "outline" : "secondary"}
                  className="rounded-lg"
                  onClick={() => void change(category)}
                >
                  {category.is_active ? "Hide" : "Restore"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PromotionSettings({
  settings,
  loading,
  onChanged,
}: {
  settings: Record<string, number>;
  loading: boolean;
  onChanged: () => Promise<void>;
}) {
  const [price, setPrice] = useState("");
  const [days, setDays] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async () => {
    const priceMinor = Math.round(Number(price) * 100);
    const duration = Number(days);
    if (
      !Number.isFinite(priceMinor) ||
      priceMinor < 9900 ||
      !Number.isInteger(duration) ||
      duration < 1 ||
      duration > 31
    ) {
      toast.error("Enter a campaign price of at least ₹99 and a duration from 1 to 31 days.");
      return;
    }
    setBusy(true);
    const updates = await Promise.all([
      businessDb
        .from("business_settings")
        .update({ value: priceMinor })
        .eq("key", "promotion_price_minor"),
      businessDb
        .from("business_settings")
        .update({ value: duration })
        .eq("key", "promotion_duration_days"),
    ]);
    setBusy(false);
    const error = updates.find((result) => result.error)?.error;
    if (error) {
      toast.error(errorMessage(error));
      return;
    }
    await onChanged();
    toast.success("Promotion pricing updated.");
  };
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="font-display text-lg">Promotion terms</CardTitle>
        <CardDescription>
          Changing these values affects new campaigns. Existing campaign terms remain recorded.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium">
            Campaign price (₹)
            <Input
              type="number"
              min="99"
              step="1"
              value={
                price ||
                (settings.promotion_price_minor
                  ? String(settings.promotion_price_minor / 100)
                  : "199")
              }
              onChange={(event) => setPrice(event.target.value)}
              disabled={loading}
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium">
            Duration (days)
            <Input
              type="number"
              min="1"
              max="31"
              value={days || String(settings.promotion_duration_days || 7)}
              onChange={(event) => setDays(event.target.value)}
              disabled={loading}
            />
          </label>
        </div>
        <Button className="mt-4 rounded-xl" disabled={busy || loading} onClick={() => void save()}>
          {busy ? "Saving..." : "Save terms"}
        </Button>
      </CardContent>
    </Card>
  );
}

function PlanManager({
  plans,
  loading,
  onChanged,
}: {
  plans: BusinessPlan[];
  loading: boolean;
  onChanged: () => Promise<void>;
}) {
  const [values, setValues] = useState<
    Record<
      string,
      { price: string; listings: string; gallery: string; placements: string; days: string }
    >
  >({});
  const [busyId, setBusyId] = useState("");
  const updateField = (plan: BusinessPlan, field: keyof (typeof values)[string], value: string) =>
    setValues((current) => ({
      ...current,
      [plan.id]: {
        ...(current[plan.id] ?? {
          price: String(plan.price_monthly_minor / 100),
          listings: String(plan.active_listing_limit),
          gallery: String(plan.gallery_image_limit),
          placements: String(plan.featured_placements_per_month),
          days: String(plan.featured_duration_days),
        }),
        [field]: value,
      },
    }));
  const save = async (plan: BusinessPlan) => {
    const fields = values[plan.id] ?? {
      price: String(plan.price_monthly_minor / 100),
      listings: String(plan.active_listing_limit),
      gallery: String(plan.gallery_image_limit),
      placements: String(plan.featured_placements_per_month),
      days: String(plan.featured_duration_days),
    };
    const payload = {
      price_monthly_minor: Math.round(Number(fields.price) * 100),
      active_listing_limit: Number(fields.listings),
      gallery_image_limit: Number(fields.gallery),
      featured_placements_per_month: Number(fields.placements),
      featured_duration_days: Number(fields.days),
    };
    if (
      !Number.isInteger(payload.price_monthly_minor) ||
      payload.price_monthly_minor < 0 ||
      !Number.isInteger(payload.active_listing_limit) ||
      payload.active_listing_limit < 1 ||
      !Number.isInteger(payload.gallery_image_limit) ||
      payload.gallery_image_limit < 1 ||
      payload.gallery_image_limit > 20 ||
      !Number.isInteger(payload.featured_placements_per_month) ||
      payload.featured_placements_per_month < 0 ||
      payload.featured_placements_per_month > 10 ||
      !Number.isInteger(payload.featured_duration_days) ||
      payload.featured_duration_days < 0 ||
      payload.featured_duration_days > 31
    ) {
      toast.error("Review the plan price and entitlement limits.");
      return;
    }
    setBusyId(plan.id);
    const { error } = await businessDb.from("business_plans").update(payload).eq("id", plan.id);
    setBusyId("");
    if (error) {
      toast.error(errorMessage(error));
      return;
    }
    await onChanged();
    toast.success(`${plan.name} plan updated.`);
  };
  if (loading)
    return (
      <Card className="rounded-2xl">
        <CardContent className="space-y-3 p-5">
          <Skeleton className="h-7" />
          <Skeleton className="h-32" />
        </CardContent>
      </Card>
    );
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="font-display text-lg">Plans & entitlements</CardTitle>
        <CardDescription>
          Price is in INR/month. Changes apply at the database layer.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {plans.map((plan) => {
          const current = values[plan.id] ?? {
            price: String(plan.price_monthly_minor / 100),
            listings: String(plan.active_listing_limit),
            gallery: String(plan.gallery_image_limit),
            placements: String(plan.featured_placements_per_month),
            days: String(plan.featured_duration_days),
          };
          return (
            <div key={plan.id} className="rounded-xl border border-border p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{plan.name}</p>
                  <p className="text-xs text-muted-foreground">{plan.code}</p>
                </div>
                <AdminStatus status={plan.is_active ? "active" : "inactive"} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <AdminField label="Monthly price (₹)">
                  <Input
                    type="number"
                    min="0"
                    step="1"
                    value={current.price}
                    onChange={(event) => updateField(plan, "price", event.target.value)}
                  />
                </AdminField>
                <AdminField label="Active listings">
                  <Input
                    type="number"
                    min="1"
                    value={current.listings}
                    onChange={(event) => updateField(plan, "listings", event.target.value)}
                  />
                </AdminField>
                <AdminField label="Images per listing">
                  <Input
                    type="number"
                    min="1"
                    max="20"
                    value={current.gallery}
                    onChange={(event) => updateField(plan, "gallery", event.target.value)}
                  />
                </AdminField>
                <AdminField label="Placements per term">
                  <Input
                    type="number"
                    min="0"
                    max="10"
                    value={current.placements}
                    onChange={(event) => updateField(plan, "placements", event.target.value)}
                  />
                </AdminField>
                <AdminField label="Placement duration (days)">
                  <Input
                    type="number"
                    min="0"
                    max="31"
                    value={current.days}
                    onChange={(event) => updateField(plan, "days", event.target.value)}
                  />
                </AdminField>
              </div>
              <Button
                size="sm"
                className="mt-3 rounded-lg"
                disabled={busyId === plan.id}
                onClick={() => void save(plan)}
              >
                {busyId === plan.id ? "Saving..." : "Save plan"}
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function AuditCard({ entry, business }: { entry: AuditRow; business?: BusinessRow }) {
  return (
    <Card className="rounded-xl">
      <CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-medium">
            {entry.action.replaceAll("_", " ")}{" "}
            <span className="font-normal text-muted-foreground">· {entry.target_type}</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {business?.name ?? (entry.business_id ? "Business" : "Business Hub settings")} · actor{" "}
            {entry.actor_id ?? "system"} · {new Date(entry.created_at).toLocaleString("en-IN")}
          </p>
          {entry.previous_status && (
            <p className="mt-1 text-xs text-muted-foreground">
              {entry.previous_status} → {entry.new_status}
            </p>
          )}
          {entry.reason && <p className="mt-2 text-sm text-muted-foreground">{entry.reason}</p>}
        </div>
        {entry.metadata && Object.keys(entry.metadata).length > 0 && (
          <pre className="max-w-full overflow-auto rounded-lg bg-muted/50 p-2 text-[10px] text-muted-foreground">
            {JSON.stringify(entry.metadata, null, 2)}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}

function AdminStatus({ status }: { status: string }) {
  const variant = ["approved", "verified", "published", "active", "resolved"].includes(status)
    ? "default"
    : ["rejected", "failed", "suspended", "removed", "refunded", "dismissed"].includes(status)
      ? "destructive"
      : "secondary";
  return (
    <Badge variant={variant} className="rounded-full capitalize">
      {status.replaceAll("_", " ")}
    </Badge>
  );
}

function EmptyAdmin({ icon, title, message }: { icon: ReactNode; title: string; message: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-5 py-12 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        {icon}
      </span>
      <h3 className="mt-3 font-display font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
function AdminField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
      {label}
      {children}
    </label>
  );
}

function statusNotification(status: string) {
  return `Your business review status is now ${status.replaceAll("_", " ")}. Open My Business for details.`;
}
