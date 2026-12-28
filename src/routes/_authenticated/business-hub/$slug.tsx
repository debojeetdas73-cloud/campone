import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Flag,
  Globe2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Send,
  Store,
  Tag,
} from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { businessDb, errorMessage, formatRupees, publicBusinessImage } from "@/lib/business-hub";

export const Route = createFileRoute("/_authenticated/business-hub/$slug")({
  ssr: false,
  component: BusinessDetailPage,
});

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

function BusinessDetailPage() {
  const { slug } = Route.useParams();
  const queryClient = useQueryClient();
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reportDescription, setReportDescription] = useState("");
  const [reportReason, setReportReason] = useState("other");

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

  const enquiry = useMutation({
    mutationFn: async (payload: { name: string; email: string; message: string }) => {
      if (!business.data?.id) throw new Error("Business not found.");
      const { error } = await businessDb.from("business_enquiries").insert({
        business_id: business.data.id,
        sender_name: payload.name,
        sender_email: payload.email || null,
        message: payload.message,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      toast.success("Your enquiry was sent to the seller.");
      setShowEnquiry(false);
      await queryClient.invalidateQueries({ queryKey: ["business-hub", "enquiries"] });
    },
    onError: (error) => toast.error(errorMessage(error, "We couldn't send that enquiry.")),
  });

  const report = useMutation({
    mutationFn: async () => {
      if (!business.data?.id) throw new Error("Business not found.");
      const { error } = await businessDb.from("business_reports").insert({
        business_id: business.data.id,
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
    if (!current) return [] as Array<{ href: string; label: string; icon: string }>;
    return [
      current.whatsapp_url ? { href: current.whatsapp_url, label: "WhatsApp", icon: "whatsapp" } : null,
      current.website_url ? { href: current.website_url, label: "Website", icon: "website" } : null,
      current.instagram_url ? { href: current.instagram_url, label: "Instagram", icon: "instagram" } : null,
    ].filter(Boolean) as Array<{ href: string; label: string; icon: string }>;
  }, [business.data]);

  if (business.isLoading) {
    return (
      <AppShell title="Business details">
        <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
          <div className="h-56 animate-pulse rounded-[28px] bg-muted" />
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="h-80 animate-pulse rounded-[28px] bg-muted" />
            <div className="h-80 animate-pulse rounded-[28px] bg-muted" />
          </div>
        </div>
      </AppShell>
    );
  }

  if (!business.data) {
    return (
      <AppShell title="Business details">
        <div className="mx-auto max-w-3xl p-4 sm:p-6">
          <div className="rounded-[28px] border border-border bg-card p-8 text-center">
            <Store className="mx-auto h-10 w-10 text-muted-foreground" />
            <h2 className="mt-4 font-display text-2xl font-semibold">Business not found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This shop may have been removed or is still pending approval.
            </p>
            <Link to="/business-hub" className="mt-5 inline-flex items-center text-sm font-medium text-primary">
              Back to Business Hub
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const item = business.data;
  const cover = publicBusinessImage(item.cover_path);
  const logo = publicBusinessImage(item.logo_path);
  const isFeatured = !!item.featured_until && new Date(item.featured_until).getTime() > Date.now();

  return (
    <AppShell title="Business profile">
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <div className="overflow-hidden rounded-[30px] border border-border bg-card shadow-sm">
          <div className="relative h-48 bg-muted sm:h-64">
            {cover ? (
              <img src={cover} alt={`${item.name} cover`} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-primary/15 via-muted to-primary/5" />
            )}
            {isFeatured && (
              <Badge className="absolute right-4 top-4 rounded-full border-transparent bg-primary/10 px-3 py-1 text-primary">
                {item.feature_label ?? "Featured"}
              </Badge>
            )}
          </div>

          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[24px] border-4 border-background bg-card text-primary shadow-sm sm:h-24 sm:w-24">
                  {logo ? (
                    <img src={logo} alt={`${item.name} logo`} className="h-full w-full object-cover" />
                  ) : (
                    <Store className="h-7 w-7" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-2xl font-bold sm:text-3xl">{item.name}</h1>
                    {item.feature_label && <BadgeCheck className="h-5 w-5 text-primary" />}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Tag className="h-3.5 w-3.5" /> {item.business_categories?.name ?? "Student business"}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {item.city}, {item.state}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/business-hub">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to hub
                  </Link>
                </Button>
                {contactLinks.length > 0 && (
                  <Button asChild className="rounded-full bg-primary text-primary-foreground">
                    <a href={contactLinks[0].href} target="_blank" rel="noreferrer" onClick={() => {}}>
                      Contact seller <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-6">
              <h2 className="font-display text-xl font-semibold">About this shop</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
            </div>

            <div className="rounded-[28px] border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-semibold">Products & services</h2>
                <span className="text-sm text-muted-foreground">{products.data?.length ?? 0} live</span>
              </div>

              {products.isLoading ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="h-52 animate-pulse rounded-2xl bg-muted" />
                  <div className="h-52 animate-pulse rounded-2xl bg-muted" />
                </div>
              ) : (products.data?.length ?? 0) === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
                  This shop has no published listings yet.
                </div>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {(products.data ?? []).map((product) => {
                    const firstImage = product.image_paths?.[0] ? publicBusinessImage(product.image_paths[0]) : null;
                    return (
                      <article key={product.id} className="overflow-hidden rounded-[24px] border border-border bg-muted/20">
                        <div className="relative h-44 bg-muted">
                          {firstImage ? (
                            <img src={firstImage} alt={product.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full items-center justify-center text-muted-foreground"><Store className="h-8 w-8" /></div>
                          )}
                        </div>
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-lg font-semibold">{product.title}</h3>
                              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">{product.listing_type}</p>
                            </div>
                            <Badge variant="secondary" className="rounded-full bg-emerald-50 text-emerald-700">{product.availability}</Badge>
                          </div>
                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{product.description}</p>
                          <div className="mt-4 flex items-center justify-between gap-2">
                            <span className="font-display text-xl font-semibold">{formatRupees(product.price_minor)}</span>
                            {contactLinks.length > 0 && (
                              <Button asChild size="sm" variant="outline" className="rounded-full">
                                <a href={contactLinks[0].href} target="_blank" rel="noreferrer">Contact</a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-border bg-card p-5 shadow-sm">
              <h2 className="font-display text-xl font-semibold">Seller info</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" /> {item.universities?.name ?? "Campus student seller"}</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {item.city}, {item.state}</div>
                <div className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-primary" /> {item.business_type}</div>
              </div>

              {contactLinks.length > 0 && (
                <div className="mt-5 space-y-2">
                  {contactLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-border bg-muted/20 px-3 py-2 text-sm font-medium text-foreground"
                    >
                      <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-primary" />{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-[28px] border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold">Quick contact</h2>
                <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setShowEnquiry((v) => !v)}>
                  {showEnquiry ? "Close" : "Message"}
                </Button>
              </div>

              {showEnquiry && (
                <form
                  className="mt-4 space-y-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const payload = {
                      name: String(formData.get("name") ?? "").trim(),
                      email: String(formData.get("email") ?? "").trim(),
                      message: String(formData.get("message") ?? "").trim(),
                    };
                    if (!payload.name || !payload.message) {
                      toast.error("Name and message are required.");
                      return;
                    }
                    enquiry.mutate(payload);
                  }}
                >
                  <Input name="name" placeholder="Your name" />
                  <Input name="email" type="email" placeholder="Your email (optional)" />
                  <Textarea name="message" rows={4} placeholder="Ask about availability, pricing, or custom work..." />
                  <Button type="submit" className="w-full rounded-full bg-primary text-primary-foreground" disabled={enquiry.isPending}>
                    {enquiry.isPending ? "Sending..." : "Send enquiry"}
                  </Button>
                </form>
              )}
            </div>

            <div className="rounded-[28px] border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold">Report</h2>
                <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setShowReport((v) => !v)}>
                  {showReport ? "Close" : "Flag"}
                </Button>
              </div>

              {showReport && (
                <div className="mt-4 space-y-3">
                  <select
                    value={reportReason}
                    onChange={(event) => setReportReason(event.target.value)}
                    className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                  >
                    <option value="other">Other</option>
                    <option value="spam">Spam or scam</option>
                    <option value="misleading">Misleading details</option>
                    <option value="harassment">Harassment</option>
                  </select>
                  <Textarea
                    rows={4}
                    value={reportDescription}
                    onChange={(event) => setReportDescription(event.target.value)}
                    placeholder="Tell us what looks wrong."
                  />
                  <Button className="w-full rounded-full" variant="outline" onClick={() => report.mutate()} disabled={report.isPending}>
                    {report.isPending ? "Submitting..." : "Submit report"}
                  </Button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
