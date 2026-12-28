import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock3,
  FileText,
  ImagePlus,
  Loader2,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  UserRoundCheck,
} from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import {
  businessDb,
  errorMessage,
  publicBusinessImage,
  uploadBusinessImage,
  type BusinessCategory,
  type BusinessStatus,
  type ListingStatus,
} from "@/lib/business-hub";
import { BUSINESS_HUB_IMAGE_LIMIT, businessHubTokens } from "@/lib/business-hub-tokens";

export const Route = createFileRoute("/_authenticated/business-hub/seller")({
  component: SellerBusinessHub,
});

type SellerBusiness = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  business_type: string;
  category_id: string | null;
  description: string;
  city: string;
  state: string;
  logo_path: string | null;
  cover_path: string | null;
  website_url: string | null;
  whatsapp_url: string | null;
  instagram_url: string | null;
  university_id: string | null;
  college_id: string | null;
  status: BusinessStatus;
  contact_verification_status: string;
  student_affiliation_status: string;
  registration_verification_status: string;
  created_at: string;
  updated_at: string;
};

type SellerProduct = {
  id: string;
  business_id: string;
  owner_id: string;
  title: string;
  description: string;
  listing_type: "product" | "service";
  price_minor: number;
  currency: string;
  image_paths: string[];
  availability: string;
  status: ListingStatus;
  seller_feedback: string | null;
  created_at: string;
};

type ShopDraft = {
  name: string;
  description: string;
  city: string;
  state: string;
  business_type: "product" | "service" | "startup";
};

type ListingDraft = {
  title: string;
  description: string;
  listing_type: "product" | "service";
  price_minor: string;
  availability: string;
  category_id: string;
  delivery_info: string;
  image_paths: string[];
};

const EMPTY_SHOP: ShopDraft = {
  name: "",
  description: "",
  city: "",
  state: "",
  business_type: "product",
};

const EMPTY_LISTING: ListingDraft = {
  title: "",
  description: "",
  listing_type: "product",
  price_minor: "",
  availability: "in_stock",
  category_id: "",
  delivery_info: "",
  image_paths: [],
};

function SellerBusinessHub() {
  const queryClient = useQueryClient();
  const profile = useProfile();
  const [tab, setTab] = useState<"overview" | "catalogue" | "verification">("overview");
  const [shopDraft, setShopDraft] = useState<ShopDraft>(EMPTY_SHOP);
  const [listingStep, setListingStep] = useState(1);
  const [listingDraft, setListingDraft] = useState<ListingDraft>(EMPTY_LISTING);
  const [editingListingId, setEditingListingId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [replaceImageIndex, setReplaceImageIndex] = useState<number | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const userQuery = useQuery({
    queryKey: ["business-hub", "seller-user"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user;
    },
  });
  const user = userQuery.data;

  const business = useQuery({
    queryKey: ["business-hub", "seller-business", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("businesses")
        .select("*")
        .eq("owner_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as SellerBusiness | null;
    },
  });

  const businessId = business.data?.id;

  const categories = useQuery({
    queryKey: ["business-hub", "seller-categories"],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_categories")
        .select("id,name,slug,description,sort_order,is_active")
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as BusinessCategory[];
    },
  });

  const products = useQuery({
    queryKey: ["business-hub", "seller-products", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_products")
        .select(
          "id,business_id,owner_id,title,description,listing_type,price_minor,currency,image_paths,availability,status,seller_feedback,created_at",
        )
        .eq("business_id", businessId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as SellerProduct[];
    },
  });

  const enquiries = useQuery({
    queryKey: ["business-hub", "seller-enquiries", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_enquiries")
        .select("id,sender_name,sender_email,message,status,created_at")
        .eq("business_id", businessId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Array<{
        id: string;
        sender_name: string;
        sender_email: string | null;
        message: string;
        status: string;
        created_at: string;
      }>;
    },
  });

  const verification = useQuery({
    queryKey: ["business-hub", "seller-verification", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_verification_documents")
        .select("id,verification_type,storage_path,status,seller_feedback,created_at")
        .eq("business_id", businessId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Array<{
        id: string;
        verification_type: string;
        storage_path: string;
        status: string;
        seller_feedback: string | null;
        created_at: string;
      }>;
    },
  });

  const analytics = useQuery({
    queryKey: ["business-hub", "seller-analytics", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const [views, clicks] = await Promise.all([
        businessDb
          .from("business_analytics_events")
          .select("id", { count: "exact", head: true })
          .eq("business_id", businessId)
          .eq("event_type", "profile_view"),
        businessDb
          .from("business_analytics_events")
          .select("id", { count: "exact", head: true })
          .eq("business_id", businessId)
          .eq("event_type", "contact_click"),
      ]);
      if (views.error) throw views.error;
      if (clicks.error) throw clicks.error;
      return { views: views.count ?? 0, clicks: clicks.count ?? 0 };
    },
  });

  const publishedCount = products.data?.filter((item) => item.status === "published").length ?? 0;
  const waitingCount = products.data?.filter((item) => item.status === "pending_review").length ?? 0;
  const changesCount = products.data?.filter((item) => item.status === "changes_requested").length ?? 0;
  const rejectedCount = products.data?.filter((item) => item.status === "removed").length ?? 0;
  const businessStatus = business.data?.status ?? "draft";
  const shopLogo = business.data ? publicBusinessImage(business.data.logo_path) : null;
  const profileName = profile.data?.profile?.full_name || profile.data?.profile?.email || "Student";
  const maxImagesNotice = `Free listing photos: up to ${BUSINESS_HUB_IMAGE_LIMIT} images`;
  const listingImageUrls = listingDraft.image_paths
    .map((path) => publicBusinessImage(path))
    .filter(Boolean) as string[];

  const resetListingDraft = () => {
    setListingDraft(EMPTY_LISTING);
    setListingStep(1);
    setEditingListingId(null);
    setReplaceImageIndex(null);
    setUploadProgress(0);
    setUploadError(null);
    setUploadingImages(false);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const handleListingImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!user?.id || !businessId) {
      toast.error("Create your shop first before uploading gallery photos.");
      event.target.value = "";
      return;
    }

    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    const maxPhotos = BUSINESS_HUB_IMAGE_LIMIT;
    const currentPhotos = listingDraft.image_paths.length;
    const isReplacing = replaceImageIndex !== null && replaceImageIndex >= 0 && replaceImageIndex < currentPhotos;
    const allowedFiles = files.slice(0, Math.max(0, isReplacing ? 1 : maxPhotos - currentPhotos));

    if (!allowedFiles.length) {
      toast.error(`You can only upload up to ${maxPhotos} photos per listing.`);
      event.target.value = "";
      return;
    }

    setUploadingImages(true);
    setUploadError(null);
    try {
      const nextPaths = [...listingDraft.image_paths];
      for (let index = 0; index < allowedFiles.length; index += 1) {
        const file = allowedFiles[index];
        setUploadProgress(Math.round(((index + 1) / allowedFiles.length) * 100));
        const uploadedPath = await uploadBusinessImage(file, user.id, businessId);

        if (!uploadedPath) throw new Error("The image upload did not return a file path.");
        if (replaceImageIndex !== null && replaceImageIndex >= 0 && replaceImageIndex < nextPaths.length) {
          nextPaths[replaceImageIndex] = uploadedPath;
          setReplaceImageIndex(null);
        } else {
          nextPaths.push(uploadedPath);
        }
      }

      setListingDraft((current) => ({
        ...current,
        image_paths: nextPaths.slice(0, maxPhotos),
      }));
      toast.success(`Photo${allowedFiles.length > 1 ? "s" : ""} uploaded.`);
    } catch (error) {
      const message = errorMessage(error, "We could not upload your photos right now.");
      setUploadError(message);
      toast.error(message);
    } finally {
      setUploadingImages(false);
      setUploadProgress(0);
      event.target.value = "";
    }
  };

  const saveShop = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Please sign in to create your shop.");
      const payload = {
        owner_id: user.id,
        name: shopDraft.name.trim(),
        description:
          shopDraft.description.trim() ||
          "Student-led business selling quality products and services.",
        city: shopDraft.city.trim() || "Campus",
        state: shopDraft.state.trim() || "India",
        business_type: shopDraft.business_type,
        status: "draft",
      };
      if (!payload.name) throw new Error("Add your shop name before saving.");

      if (business.data?.id) {
        const { error } = await businessDb
          .from("businesses")
          .update(payload)
          .eq("id", business.data.id);
        if (error) throw error;
        return "updated";
      }

      const { data, error } = await businessDb
        .from("businesses")
        .insert([payload])
        .select("id")
        .single();
      if (error) throw error;
      return data.id;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-business"] });
      toast.success("Your shop is ready. You can add listings now.");
      setTab("catalogue");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "We could not save your shop."));
    },
  });

  const createListing = useMutation({
    mutationFn: async () => {
      if (!businessId) throw new Error("Create your shop first.");
      const title = listingDraft.title.trim();
      const baseDescription = listingDraft.description.trim();
      const deliveryInfo = listingDraft.delivery_info.trim();
      const description = [baseDescription, deliveryInfo ? `Delivery / pickup: ${deliveryInfo}` : ""]
        .filter(Boolean)
        .join("\n\n");
      const priceMinor = Number(listingDraft.price_minor || 0);
      if (!title || !baseDescription) throw new Error("Add a product name and short description.");

      const payload = {
        business_id: businessId,
        owner_id: user!.id,
        title,
        description,
        listing_type: listingDraft.listing_type,
        price_minor: priceMinor,
        currency: "INR",
        image_paths: listingDraft.image_paths.slice(0, BUSINESS_HUB_IMAGE_LIMIT),
        availability: listingDraft.availability,
      };

      if (editingListingId) {
        const { error } = await businessDb
          .from("business_products")
          .update(payload)
          .eq("id", editingListingId)
          .eq("business_id", businessId);
        if (error) throw error;
        return "updated";
      }

      const { error } = await businessDb.from("business_products").insert({
        ...payload,
        status: "draft",
      });
      if (error) throw error;
      return "created";
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
      resetListingDraft();
      toast.success(
        editingListingId
          ? "Listing updated. Submit it for review when you are ready."
          : "Listing saved as draft. Add photos and submit for review when ready.",
      );
      setTab("catalogue");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "We could not save your listing."));
    },
  });

  const submitForReview = useMutation({
    mutationFn: async (productId: string) => {
      const { error } = await businessDb
        .from("business_products")
        .update({ status: "pending_review" })
        .eq("id", productId)
        .eq("business_id", businessId!);
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
      toast.success("Your listing has been sent for review.");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "We could not submit the listing."));
    },
  });

  const deleteListing = useMutation({
    mutationFn: async (productId: string) => {
      const { error } = await businessDb
        .from("business_products")
        .delete()
        .eq("id", productId)
        .eq("business_id", businessId!);
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "seller-products"] });
      toast.success("Listing removed.");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "We could not remove the listing."));
    },
  });

  const startEditingListing = (product: SellerProduct) => {
    setEditingListingId(product.id);
    setListingDraft({
      title: product.title,
      description: product.description.replace(/\n\nDelivery \/ pickup:.*$/s, "") || product.description,
      listing_type: product.listing_type,
      price_minor: String(product.price_minor),
      availability: product.availability,
      category_id: "",
      delivery_info: product.description.includes("Delivery / pickup:")
        ? product.description.split("Delivery / pickup:")[1]?.trim() ?? ""
        : "",
      image_paths: product.image_paths ?? [],
    });
    setListingStep(1);
    setTab("catalogue");
    setUploadError(null);
  };

  const removeListingImage = (index: number) => {
    setListingDraft((current) => ({
      ...current,
      image_paths: current.image_paths.filter((_, currentIndex) => currentIndex !== index),
    }));
  };

  return (
    <AppShell title={business ? "My Shop" : "Create your shop"}>
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-sm">
          <div className="flex flex-col gap-6 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <Badge
                variant="secondary"
                className="rounded-full border-transparent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]"
                style={{
                  backgroundColor: businessHubTokens.verifiedBadgeBg,
                  color: businessHubTokens.verifiedBadgeText,
                }}
              >
                Free student business
              </Badge>
              <div>
                <h1
                  className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: businessHubTokens.text }}
                >
                  {business.data ? business.data.name : `Welcome, ${profileName}`}
                </h1>
                <p
                  className="mt-2 max-w-2xl text-sm sm:text-base"
                  style={{ color: businessHubTokens.mutedText }}
                >
                  List products and services for free, respond to buyers, and keep your student
                  shop live with simple approval.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {!business.data && (
                <Button
                  className="rounded-full bg-[#5b3df5] px-5 text-white hover:bg-[#4d33d3]"
                  onClick={() => saveShop.mutate()}
                  disabled={saveShop.isPending}
                >
                  {saveShop.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2 h-4 w-4" />
                  )}
                  Create shop
                </Button>
              )}
              {business.data && (
                <Button asChild className="rounded-full bg-[#5b3df5] px-5 text-white hover:bg-[#4d33d3]">
                  <Link to="/business-hub" className="inline-flex items-center">
                    <Store className="mr-2 h-4 w-4" /> View public shop
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Live listings"
            value={publishedCount}
            caption="Approved and visible to buyers"
            icon={<CheckCircle2 className="h-4 w-4" />}
            loading={products.isLoading}
          />
          <MetricCard
            title="Waiting for review"
            value={waitingCount}
            caption="Submitted for moderation"
            icon={<Clock3 className="h-4 w-4" />}
            loading={products.isLoading}
          />
          <MetricCard
            title="Needs changes"
            value={changesCount}
            caption="Seller feedback pending"
            icon={<FileText className="h-4 w-4" />}
            loading={products.isLoading}
          />
          <MetricCard
            title="Buyer enquiries"
            value={enquiries.data?.length ?? 0}
            caption="Messages from campus shoppers"
            icon={<MessageCircle className="h-4 w-4" />}
            loading={enquiries.isLoading}
          />
        </div>

        <div className="rounded-[28px] border border-border bg-card p-3 shadow-sm">
          <div className="flex flex-wrap gap-2">
            {[
              { value: "overview", label: "Overview" },
              { value: "catalogue", label: "Catalogue" },
              { value: "verification", label: "Verification" },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setTab(item.value as typeof tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  tab === item.value
                    ? "bg-[#5b3df5] text-white"
                    : "bg-muted text-[#4a4666] hover:bg-muted/80"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === "overview" && (
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="rounded-[28px] border border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Shop status</CardTitle>
                <CardDescription>
                  Keep your shop organised and easy to understand for buyers.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <StatusRow
                  label="Shop status"
                  value={businessStatus.replaceAll("_", " ") || "Draft"}
                  icon={<Store className="h-4 w-4" />}
                />
                <StatusRow
                  label="Verification"
                  value={business.data?.contact_verification_status?.replaceAll("_", " ") || "Not started"}
                  icon={<ShieldCheck className="h-4 w-4" />}
                />
                <StatusRow
                  label="Student approval"
                  value={business.data?.student_affiliation_status?.replaceAll("_", " ") || "Not started"}
                  icon={<UserRoundCheck className="h-4 w-4" />}
                />
                <StatusRow
                  label="Profile views"
                  value={analytics.data?.views ?? 0}
                  icon={<Building2 className="h-4 w-4" />}
                />
                <StatusRow
                  label="Contact clicks"
                  value={analytics.data?.clicks ?? 0}
                  icon={<MessageCircle className="h-4 w-4" />}
                />
              </CardContent>
            </Card>

            <Card className="rounded-[28px] border border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Quick setup</CardTitle>
                <CardDescription>Everything is free. No paid plans or subscriptions.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {!business.data ? (
                  <div className="space-y-3">
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Shop name
                      <Input
                        value={shopDraft.name}
                        onChange={(event) =>
                          setShopDraft((current) => ({ ...current, name: event.target.value }))
                        }
                        placeholder="e.g. Namma Bakes"
                      />
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      What do you sell?
                      <Input
                        value={shopDraft.description}
                        onChange={(event) =>
                          setShopDraft((current) => ({ ...current, description: event.target.value }))
                        }
                        placeholder="Handmade candles, mentoring, coding support..."
                      />
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                        City
                        <Input
                          value={shopDraft.city}
                          onChange={(event) =>
                            setShopDraft((current) => ({ ...current, city: event.target.value }))
                          }
                          placeholder="Bengaluru"
                        />
                      </label>
                      <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                        State
                        <Input
                          value={shopDraft.state}
                          onChange={(event) =>
                            setShopDraft((current) => ({ ...current, state: event.target.value }))
                          }
                          placeholder="Karnataka"
                        />
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="rounded-full bg-[#5b3df5] text-white"
                        disabled={saveShop.isPending}
                        onClick={() => saveShop.mutate()}
                      >
                        {saveShop.isPending ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Plus className="mr-2 h-4 w-4" />
                        )}
                        Save my shop
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-muted/40 p-3">
                      {shopLogo ? (
                        <img
                          src={shopLogo}
                          alt={business.data?.name ?? "Shop"}
                          className="h-14 w-14 rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5b3df5]/10 text-[#5b3df5]">
                          <Store className="h-5 w-5" />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-[#14112b]">{business.data?.name}</p>
                        <p className="text-sm text-[#4a4666]">
                          {business.data?.city}, {business.data?.state}
                        </p>
                      </div>
                    </div>
                    <Button className="w-full rounded-full" variant="outline" onClick={() => setTab("catalogue")}>
                      Add a new listing
                    </Button>
                    <Button className="w-full rounded-full" variant="outline" onClick={() => setTab("verification")}>
                      Complete student verification
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "catalogue" && (
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="rounded-[28px] border border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Add listing</CardTitle>
                <CardDescription>
                  Four quick steps. Simple and student-friendly. {maxImagesNotice}.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((number) => (
                    <div
                      key={number}
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                        listingStep >= number ? "bg-[#5b3df5] text-white" : "bg-muted text-[#4a4666]"
                      }`}
                    >
                      {number}
                    </div>
                  ))}
                </div>

                {listingStep === 1 && (
                  <div className="space-y-4">
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Product or service name
                      <Input
                        value={listingDraft.title}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, title: event.target.value }))
                        }
                        placeholder="Fresh brownies, coding help..."
                      />
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      One-line description
                      <Input
                        value={listingDraft.description}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, description: event.target.value }))
                        }
                        placeholder="Handmade snack box for hostel students"
                      />
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Category
                      <select
                        className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        value={listingDraft.category_id}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, category_id: event.target.value }))
                        }
                      >
                        <option value="">Choose a category</option>
                        {(categories.data ?? []).map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                )}

                {listingStep === 2 && (
                  <div className="space-y-4">
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Listing type
                      <select
                        className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        value={listingDraft.listing_type}
                        onChange={(event) =>
                          setListingDraft((current) => ({
                            ...current,
                            listing_type: event.target.value as "product" | "service",
                          }))
                        }
                      >
                        <option value="product">Product</option>
                        <option value="service">Service</option>
                      </select>
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Price
                      <Input
                        type="number"
                        value={listingDraft.price_minor}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, price_minor: event.target.value }))
                        }
                        placeholder="299"
                      />
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Availability
                      <select
                        className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        value={listingDraft.availability}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, availability: event.target.value }))
                        }
                      >
                        <option value="in_stock">In stock</option>
                        <option value="pre_order">Pre-order</option>
                        <option value="limited">Limited quantity</option>
                      </select>
                    </label>
                  </div>
                )}

                {listingStep === 3 && (
                  <div className="space-y-4">
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Product details
                      <Textarea
                        value={listingDraft.description}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, description: event.target.value }))
                        }
                        rows={6}
                        placeholder="Write clear and honest details about what you are selling."
                      />
                    </label>
                    <label className="block space-y-2 text-sm font-medium text-[#14112b]">
                      Delivery / pickup info
                      <Textarea
                        value={listingDraft.delivery_info}
                        onChange={(event) =>
                          setListingDraft((current) => ({ ...current, delivery_info: event.target.value }))
                        }
                        rows={3}
                        placeholder="Pickup available near campus, or same-day delivery in the city."
                      />
                    </label>

                    <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-4 text-sm text-[#4a4666]">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-medium text-[#14112b]">
                          <ImagePlus className="h-4 w-4" /> Photos
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="rounded-full"
                          disabled={uploadingImages || listingDraft.image_paths.length >= BUSINESS_HUB_IMAGE_LIMIT}
                          onClick={() => imageInputRef.current?.click()}
                        >
                          {uploadingImages ? "Uploading..." : "Add photos"}
                        </Button>
                      </div>
                      <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        className="hidden"
                        onChange={handleListingImageUpload}
                      />

                      {uploadingImages && (
                        <div className="mt-3 space-y-2">
                          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-[#5b3df5] transition-all duration-200"
                              style={{ width: `${uploadProgress}%` }}
                            />
                          </div>
                          <p className="text-xs text-[#4a4666]">Uploading {uploadProgress}%</p>
                        </div>
                      )}

                      {uploadError && (
                        <p className="mt-3 text-xs font-medium text-red-600">{uploadError}</p>
                      )}

                      {listingImageUrls.length > 0 ? (
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {listingImageUrls.map((imageUrl, index) => (
                            <div key={`${imageUrl}-${index}`} className="relative overflow-hidden rounded-2xl border border-border bg-background">
                              <img src={imageUrl} alt={`Listing preview ${index + 1}`} className="h-24 w-full object-cover" />
                              <div className="absolute inset-x-0 bottom-0 flex gap-1 bg-gradient-to-t from-black/70 to-transparent p-2">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="secondary"
                                  className="h-7 rounded-full bg-white/90 px-2 text-[10px] text-[#14112b]"
                                  onClick={() => {
                                    setReplaceImageIndex(index);
                                    imageInputRef.current?.click();
                                  }}
                                >
                                  Replace
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="secondary"
                                  className="h-7 rounded-full bg-white/90 px-2 text-[10px] text-[#14112b]"
                                  onClick={() => removeListingImage(index)}
                                >
                                  Remove
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-[#4a4666]">
                          Add up to 4 photos for free. Uploads can be added later while you review the listing.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {listingStep === 4 && (
                  <div className="space-y-4 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-[#4a4666]">
                    <h3 className="font-display text-lg text-[#14112b]">Review before publishing</h3>
                    <ul className="space-y-2">
                      <li>
                        <span className="font-medium text-[#14112b]">Name:</span>{" "}
                        {listingDraft.title || "Not added"}
                      </li>
                      <li>
                        <span className="font-medium text-[#14112b]">Type:</span> {listingDraft.listing_type}
                      </li>
                      <li>
                        <span className="font-medium text-[#14112b]">Price:</span> ₹
                        {Number(listingDraft.price_minor || 0).toLocaleString("en-IN")}
                      </li>
                      <li>
                        <span className="font-medium text-[#14112b]">Availability:</span>{" "}
                        {listingDraft.availability}
                      </li>
                      <li>
                        <span className="font-medium text-[#14112b]">Photos:</span> {listingDraft.image_paths.length}/4 uploaded
                      </li>
                    </ul>
                    <p>
                      {listingDraft.delivery_info
                        ? `Delivery / pickup: ${listingDraft.delivery_info}`
                        : "No delivery details added yet."}
                    </p>
                    <p>CampOne reviews new listings for quality and campus-fit before they go live.</p>
                  </div>
                )}

                <div className="flex justify-between gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full"
                    disabled={listingStep === 1}
                    onClick={() => setListingStep((current) => Math.max(1, current - 1))}
                  >
                    Back
                  </Button>
                  {listingStep < 4 ? (
                    <Button
                      type="button"
                      className="rounded-full bg-[#5b3df5] text-white"
                      onClick={() => setListingStep((current) => Math.min(4, current + 1))}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      className="rounded-full bg-[#5b3df5] text-white"
                      disabled={createListing.isPending}
                      onClick={() => createListing.mutate()}
                    >
                      {createListing.isPending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                      )}
                      Save listing
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[28px] border border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">My listings</CardTitle>
                <CardDescription>Free, simple, and visible after review.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {products.isLoading ? (
                  <div className="space-y-3">
                    <Skeleton className="h-20 rounded-2xl" />
                    <Skeleton className="h-20 rounded-2xl" />
                  </div>
                ) : products.data?.length ? (
                  products.data.map((product) => (
                    <div key={product.id} className="rounded-2xl border border-border bg-muted/40 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#14112b]">{product.title}</p>
                          <p className="mt-1 text-sm text-[#4a4666]">{product.description}</p>
                        </div>
                        <Badge className="rounded-full bg-[#e9ffa8] text-[#2c3a00]">
                          {product.status}
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3 text-sm text-[#4a4666]">
                        <span>₹{(product.price_minor || 0).toLocaleString("en-IN")}</span>
                        <span>{product.availability}</span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.status === "draft" && (
                          <Button
                            type="button"
                            size="sm"
                            className="rounded-full bg-[#5b3df5] text-white"
                            onClick={() => submitForReview.mutate(product.id)}
                            disabled={submitForReview.isPending}
                          >
                            Submit for review
                          </Button>
                        )}
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="rounded-full"
                          onClick={() => startEditingListing(product)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="rounded-full"
                          onClick={() => deleteListing.mutate(product.id)}
                          disabled={deleteListing.isPending}
                        >
                          <Trash2 className="mr-2 h-3.5 w-3.5" /> Delete
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-6 text-center text-sm text-[#4a4666]">
                    You have no listings yet. Create your first student listing to start selling.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "verification" && (
          <Card className="rounded-[28px] border border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-xl">Student verification</CardTitle>
              <CardDescription>
                Upload college or student proof to keep your shop trustworthy.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {verification.isLoading ? (
                <Skeleton className="h-24 rounded-2xl" />
              ) : verification.data?.length ? (
                verification.data.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-4"
                  >
                    <div>
                      <p className="font-medium text-[#14112b]">{item.verification_type}</p>
                      <p className="text-sm text-[#4a4666]">{item.status}</p>
                    </div>
                    <Badge className="rounded-full bg-[#e9ffa8] text-[#2c3a00]">Verified</Badge>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-6 text-sm text-[#4a4666]">
                  Upload a student ID, admission letter, or official college proof to complete
                  verification.
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function MetricCard({
  title,
  value,
  caption,
  icon,
  loading,
}: {
  title: string;
  value: string | number;
  caption: string;
  icon: React.ReactNode;
  loading?: boolean;
}) {
  return (
    <Card className="rounded-[24px] border border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-[#4a4666]">{title}</CardTitle>
        <div className="rounded-xl bg-[#5b3df5]/10 p-2 text-[#5b3df5]">{icon}</div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-16 rounded-md" />
        ) : (
          <div className="text-2xl font-bold text-[#14112b]">{value}</div>
        )}
        <p className="mt-1 text-xs text-[#4a4666]">{caption}</p>
      </CardContent>
    </Card>
  );
}

function StatusRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/35 px-3 py-2 text-sm">
      <div className="flex items-center gap-2 text-[#4a4666]">
        <div className="rounded-lg bg-[#5b3df5]/10 p-2 text-[#5b3df5]">{icon}</div>
        {label}
      </div>
      <span className="font-medium capitalize text-[#14112b]">{value}</span>
    </div>
  );
}
