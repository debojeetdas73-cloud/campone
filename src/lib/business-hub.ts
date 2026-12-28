import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const businessDb = supabase as unknown as SupabaseClient;
export const BUSINESS_CATALOGUE_BUCKET = "business-catalogue";
export const BUSINESS_VERIFICATION_BUCKET = "business-verification-private";
export const BUSINESS_MEDIA_MAX_BYTES = 5 * 1024 * 1024;
export const BUSINESS_EVIDENCE_MAX_BYTES = 10 * 1024 * 1024;
export const BUSINESS_HUB_IMAGE_LIMIT = 4;

export type BusinessType = "product" | "service" | "startup";
export type ListingStatus =
  "draft" | "pending_review" | "changes_requested" | "published" | "archived" | "removed";
export type BusinessStatus =
  | "draft"
  | "pending_review"
  | "changes_requested"
  | "approved"
  | "rejected"
  | "suspended"
  | "archived";

export type BusinessCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
};

export type BusinessPlan = {
  id: string;
  code: string;
  name: string;
  price_monthly_minor: number;
  currency: string;
  active_listing_limit: number;
  gallery_image_limit: number;
  featured_placements_per_month: number;
  featured_duration_days: number;
  benefits: string[];
  is_active: boolean;
};

export type BusinessSearchResult = {
  business_id: string;
  business_name: string;
  slug: string;
  business_type: BusinessType;
  description: string;
  city: string;
  state: string;
  logo_path: string | null;
  cover_path: string | null;
  category_id: string;
  category_name: string | null;
  university_id: string | null;
  university_name: string | null;
  college_id: string | null;
  college_name: string | null;
  created_at: string;
  is_sponsored: boolean;
  placement_label: "Sponsored" | "Featured" | null;
};

const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const evidenceTypes: Record<string, string> = {
  ...imageTypes,
  "application/pdf": "pdf",
};

export function formatRupees(amountMinor: number | null | undefined) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format((Number(amountMinor) || 0) / 100);
}

export function publicBusinessImage(path: string | null | undefined) {
  if (!path) return null;
  return businessDb.storage.from(BUSINESS_CATALOGUE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function uploadBusinessImage(file: File, userId: string, businessId: string) {
  const extension = imageTypes[file.type];
  if (!extension) throw new Error("Choose a JPG, PNG, or WebP image.");
  if (file.size > BUSINESS_MEDIA_MAX_BYTES) throw new Error("Images must be 5 MB or smaller.");
  const path = `${userId}/${businessId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await businessDb.storage.from(BUSINESS_CATALOGUE_BUCKET).upload(path, file, {
    cacheControl: "3600",
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  return path;
}

export async function uploadVerificationFile(file: File, userId: string, businessId: string) {
  const extension = evidenceTypes[file.type];
  if (!extension) throw new Error("Choose a JPG, PNG, WebP, or PDF file.");
  if (file.size > BUSINESS_EVIDENCE_MAX_BYTES)
    throw new Error("Verification files must be 10 MB or smaller.");
  const path = `${userId}/${businessId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await businessDb.storage.from(BUSINESS_VERIFICATION_BUCKET).upload(path, file, {
    cacheControl: "3600",
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  return path;
}

export function errorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (error instanceof Error && error.message) return error.message;
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return fallback;
}
