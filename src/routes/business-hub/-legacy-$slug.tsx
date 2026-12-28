import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Flag,
  GraduationCap,
  MapPin,
  MessageCircle,
  Send,
  Store,
  Tag,
  Globe2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { businessDb, errorMessage, formatRupees, publicBusinessImage } from "@/lib/business-hub";

// Legacy standalone Business Hub route intentionally disabled.
// The active app-native experience lives under the authenticated dashboard.
export {};

type BusinessDetail = {
  id: string;
  name: string;
  slug: string;
  business_type: string;
  description: string;
  city: string;
  state: string;
  logo_path: string | null;
  cover_path: string | null;
  website_url: string | null;
  whatsapp_url: string | null;
  instagram_url: string | null;
  category_id: string;
  university_id: string | null;
  college_id: string | null;
  featured_until: string | null;
  feature_label: "Sponsored" | "Featured" | null;
  created_at: string;
  business_categories: { name: string } | null;
  universities: { name: string } | null;
  colleges: { name: string } | null;
};

type BusinessProduct = {
  id: string;
  business_id: string;
  title: string;
  description: string;
  listing_type: "product" | "service";
  price_minor: number;
  currency: string;
  image_paths: string[];
  availability: string;
};

type ContactLink = {
  href: string;
  label: "WhatsApp" | "Instagram" | "Website";
  icon: "website" | "whatsapp" | "instagram";
};

function BusinessDetailPage() {
  const slug = "";
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reportDescription, setReportDescription] = useState("");
  const [reportReason, setReportReason] = useState("other");
  const queryClient = useQueryClient();

  const business = useQuery({
    queryKey: ["business-hub", "detail", slug],
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("businesses")
        .select(
          "id,name,slug,business_type,description,city,state,logo_path,cover_path,website_url,whatsapp_url,instagram_url,category_id,university_id,college_id,featured_until,feature_label,created_at,business_categories(name),universities(name),colleges(name)",
        )
        .eq("slug", slug)
        .eq("status", "approved")
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as BusinessDetail | null;
    },
  });

  const products = useQuery({
    queryKey: ["business-hub", "products", business.data?.id],
    enabled: !!business.data?.id,
    queryFn: async () => {
      const { data, error } = await businessDb
        .from("business_products")
        .select(
          "id,business_id,title,description,listing_type,price_minor,currency,image_paths,availability",
        )
        .eq("business_id", business.data!.id)
        .eq("status", "published")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as BusinessProduct[];
    },
  });

  useEffect(() => {
    const id = business.data?.id;
    if (!id) return;
    const key = `business-hub:view:${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    void businessDb
      .from("business_analytics_events")
      .insert({ business_id: id, event_type: "profile_view" });
  }, [business.data?.id]);

  const enquiry = useMutation({
    mutationFn: async (formData: FormData) => {
      const { error } = await businessDb.from("business_enquiries").insert({
        business_id: business.data!.id,
        sender_name: String(formData.get("name") ?? "").trim(),
        sender_email: String(formData.get("email") ?? "").trim() || null,
        message: String(formData.get("message") ?? "").trim(),
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      toast.success("Your enquiry was sent to the business.");
      setShowEnquiry(false);
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "enquiries"] });
    },
    onError: (error) => toast.error(errorMessage(error, "We couldn't send that enquiry.")),
  });

  const report = useMutation({
    mutationFn: async () => {
      const { error } = await businessDb.from("business_reports").insert({
        business_id: business.data!.id,
        reason: reportReason,
        description: reportDescription.trim(),
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Thanks. The CampOne team will review this report.");
      setShowReport(false);
      setReportDescription("");
    },
    onError: (error) => toast.error(errorMessage(error, "We couldn't submit that report.")),
  });

  const contactLinks = useMemo(() => {
    const current = business.data;
    if (!current) return [];
    return [
      safeExternalLink(current.whatsapp_url, "whatsapp"),
      safeExternalLink(current.website_url, "website"),
      safeExternalLink(current.instagram_url, "instagram"),
    ].filter((link): link is ContactLink => link !== null);
  }, [business.data]);

  if (business.isLoading) return <BusinessDetailSkeleton />;
  if (business.error) {
    return (
      <DetailMessage
        title="This business page could not be loaded"
        message="Check your connection and try again."
        action={() => void business.refetch()}
      />
    );
  }
  if (!business.data) {
    return (
      <DetailMessage
        title="Business not found"
        message="This page may have moved or the business is no longer published."
      />
    );
  }

  const item = business.data;
  const cover = publicBusinessImage(item.cover_path);
  const logo = publicBusinessImage(item.logo_path);
  const isFeatured = !!item.featured_until && new Date(item.featured_until).getTime() > Date.now();

  function trackContact() {
    void businessDb
      .from("business_analytics_events")
      .insert({ business_id: item.id, event_type: "contact_click" });
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/business-hub"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Business Hub
          </Link>
          <Link to="/" className="font-display text-sm font-bold">
            Camp<span className="text-primary">One</span>
          </Link>
          <Button asChild variant="outline" size="sm" className="rounded-xl">
            <Link to="/business-hub/seller">Register a business</Link>
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="relative h-44 bg-gradient-to-br from-primary/15 via-muted to-primary/5 sm:h-64">
            {cover && (
              <img src={cover} alt={`${item.name} cover`} className="h-full w-full object-cover" />
            )}
            {isFeatured && (
              <Badge className="absolute right-4 top-4 rounded-full shadow-sm">
                {item.feature_label ?? "Sponsored"}
              </Badge>
            )}
          </div>
          <div className="px-5 pb-6 sm:px-8 sm:pb-8">
            <div className="-mt-11 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex min-w-0 items-end gap-4">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-background shadow-md sm:h-28 sm:w-28">
                  {logo ? (
                    <img
                      src={logo}
                      alt={`${item.name} logo`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Store className="h-8 w-8 text-muted-foreground" />
                  )}
                </span>
                <div className="min-w-0 pb-1 sm:pb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {item.name}
                    </h1>
                    <Badge variant="secondary" className="rounded-full capitalize">
                      {item.business_type}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.business_categories?.name ?? "Student business"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:pb-2">
                {contactLinks.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant={link.icon === "whatsapp" ? "default" : "outline"}
                    className="rounded-xl"
                    onClick={trackContact}
                  >
                    <a href={link.href} rel="noreferrer">
                      {link.icon === "whatsapp" ? (
                        <MessageCircle className="mr-2 h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="mr-2 h-4 w-4" />
                      )}
                      {link.label}
                    </a>
                  </Button>
                ))}
                <Button
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => setShowEnquiry((shown) => !shown)}
                >
                  <Send className="mr-2 h-4 w-4" /> Send enquiry
                </Button>
              </div>
            </div>

            <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_300px]">
              <div>
                <h2 className="font-display text-lg font-semibold">About</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                {showEnquiry && (
                  <form
                    className="mt-6 rounded-2xl border border-border bg-muted/30 p-4 sm:p-5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void enquiry.mutateAsync(new FormData(event.currentTarget));
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">Contact this business</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Your message and contact details will be shared with the business owner.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowEnquiry(false)}
                        aria-label="Close enquiry form"
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        Close
                      </button>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <label className="space-y-1.5 text-sm font-medium">
                        Your name
                        <Input
                          name="name"
                          autoComplete="name"
                          required
                          minLength={2}
                          maxLength={100}
                        />
                      </label>
                      <label className="space-y-1.5 text-sm font-medium">
                        Email (optional)
                        <Input name="email" type="email" autoComplete="email" maxLength={254} />
                      </label>
                    </div>
                    <label className="mt-3 block space-y-1.5 text-sm font-medium">
                      Message
                      <Textarea
                        name="message"
                        required
                        minLength={10}
                        maxLength={3000}
                        rows={4}
                        placeholder="What would you like to ask?"
                      />
                    </label>
                    <Button type="submit" className="mt-4 rounded-xl" disabled={enquiry.isPending}>
                      {enquiry.isPending ? "Sending..." : "Send enquiry"}
                    </Button>
                  </form>
                )}

                <div className="mt-9 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold">Products & services</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Current catalogue from this business.
                    </p>
                  </div>
                  <Badge variant="outline" className="rounded-full">
                    {products.data?.length ?? 0} listed
                  </Badge>
                </div>
                {products.isLoading ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <Skeleton className="h-52 rounded-2xl" />
                    <Skeleton className="h-52 rounded-2xl" />
                  </div>
                ) : products.error ? (
                  <p className="mt-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-muted-foreground">
                    The catalogue could not be loaded.
                  </p>
                ) : products.data?.length ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {products.data.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-2xl border border-dashed border-border bg-muted/20 p-6 text-sm text-muted-foreground">
                    This business has not published catalogue listings yet.
                  </div>
                )}

                <div className="mt-8 border-t border-border pt-5">
                  {!showReport ? (
                    <button
                      type="button"
                      onClick={() => setShowReport(true)}
                      className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <Flag className="h-3.5 w-3.5" /> Report this business
                    </button>
                  ) : (
                    <form
                      className="max-w-xl rounded-2xl border border-border p-4"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (reportDescription.trim().length < 10) {
                          toast.error("Please describe the issue in at least 10 characters.");
                          return;
                        }
                        report.mutate();
                      }}
                    >
                      <p className="font-medium">Report this business</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr]">
                        <select
                          value={reportReason}
                          onChange={(event) => setReportReason(event.target.value)}
                          className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
                        >
                          <option value="misleading">Misleading details</option>
                          <option value="spam">Spam</option>
                          <option value="unsafe">Unsafe</option>
                          <option value="prohibited">Prohibited content</option>
                          <option value="other">Other</option>
                        </select>
                        <Textarea
                          value={reportDescription}
                          onChange={(event) => setReportDescription(event.target.value)}
                          minLength={10}
                          maxLength={2000}
                          required
                          rows={3}
                          placeholder="Describe the concern"
                        />
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          className="rounded-lg"
                          disabled={report.isPending}
                        >
                          Submit report
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setShowReport(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-2xl border border-border bg-muted/25 p-5">
                  <h2 className="font-display text-base font-semibold">Business details</h2>
                  <div className="mt-4 space-y-4 text-sm">
                    <DetailRow
                      icon={<MapPin className="h-4 w-4" />}
                      label="Based in"
                      value={`${item.city}, ${item.state}`}
                    />
                    {(item.colleges?.name || item.universities?.name) && (
                      <DetailRow
                        icon={<GraduationCap className="h-4 w-4" />}
                        label="Campus connection"
                        value={[item.colleges?.name, item.universities?.name]
                          .filter(Boolean)
                          .join(" · ")}
                      />
                    )}
                    <DetailRow
                      icon={<Tag className="h-4 w-4" />}
                      label="Category"
                      value={item.business_categories?.name ?? "Student business"}
                    />
                    <DetailRow
                      icon={<BadgeCheck className="h-4 w-4" />}
                      label="Listing status"
                      value="Approved by CampOne"
                    />
                    <DetailRow
                      icon={<Store className="h-4 w-4" />}
                      label="Added"
                      value={new Date(item.created_at).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                      })}
                    />
                  </div>
                </div>
                {contactLinks.length > 0 && (
                  <div className="rounded-2xl border border-border bg-card p-5">
                    <h2 className="font-display text-base font-semibold">Find them online</h2>
                    <div className="mt-3 space-y-2">
                      {contactLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          rel="noreferrer"
                          onClick={trackContact}
                          className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-sm transition hover:bg-muted"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-muted-foreground">
          CampOne approval reviews submitted listing details. It does not imply business
          registration or legal verification.
        </div>
      </div>
    </main>
  );
}

function safeExternalLink(value: string | null, kind: ContactLink["icon"]): ContactLink | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (kind === "whatsapp" && !(url.hostname === "wa.me" || url.hostname === "api.whatsapp.com"))
      return null;
    if (
      kind === "instagram" &&
      !(url.hostname === "instagram.com" || url.hostname === "www.instagram.com")
    )
      return null;
    return {
      href: url.toString(),
      label: kind === "whatsapp" ? "WhatsApp" : kind === "instagram" ? "Instagram" : "Website",
      icon: kind,
    } as const;
  } catch {
    return null;
  }
}

function ProductCard({ product }: { product: BusinessProduct }) {
  const imagePath = product.image_paths[0];
  const image = publicBusinessImage(imagePath);
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex h-40 items-center justify-center bg-muted/40">
        {image ? (
          <img
            src={image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Store className="h-7 w-7 text-muted-foreground" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-semibold">{product.title}</h3>
          <Badge variant="outline" className="shrink-0 rounded-full capitalize">
            {product.listing_type}
          </Badge>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-semibold">
            {product.price_minor === 0 ? "Contact for price" : formatRupees(product.price_minor)}
          </span>
          <span className="text-xs capitalize text-muted-foreground">
            {product.availability.replaceAll("_", " ")}
          </span>
        </div>
      </div>
    </article>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-0.5 leading-5">{value}</p>
      </div>
    </div>
  );
}

function BusinessDetailSkeleton() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6">
      <Skeleton className="h-64 rounded-3xl" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-56 w-full" />
        </div>
        <Skeleton className="h-56 rounded-2xl" />
      </div>
    </main>
  );
}

function DetailMessage({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <Globe2 className="h-5 w-5" />
        </span>
        <h1 className="mt-4 font-display text-xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <div className="mt-5 flex justify-center gap-2">
          <Button asChild variant="outline" className="rounded-xl">
            <Link to="/business-hub">Back to Business Hub</Link>
          </Button>
          {action && (
            <Button className="rounded-xl" onClick={action}>
              Try again
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}
