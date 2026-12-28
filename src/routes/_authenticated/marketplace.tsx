import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/app-shell";
import { useProfile } from "@/hooks/use-profile";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  ShoppingBag,
  Loader2,
  Plus,
  Trash2,
  Pencil,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { toast } from "sonner";
import { ImageUploader } from "@/components/image-uploader";
import { SignedImage } from "@/components/signed-image";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/marketplace")({
  component: MarketplacePage,
});

type ContactMethod = "whatsapp" | "call";

type MarketplaceItem = {
  id: string;
  seller_id: string;
  title: string;
  description: string | null;
  price: number;
  original_price: number | null;
  negotiable: boolean;
  category: string | null;
  condition: string | null;
  subject: string | null;
  author: string | null;
  edition: string | null;
  address: string | null;
  free_after: string | null;
  contact: string | null;
  contact_method: ContactMethod;
  auto_hide: boolean;
  expires_at: string | null;
  status: string;
  images: string[];
  created_at: string;
};

/* ============================================================
   NOTICE BOARD THEME + SMALL HELPERS
============================================================ */

const INK = "#1F1B16";
const PAPER = "#FFFBF0";
const ACCENT = "#E5484D";
const LISTING_DAYS = 30;

const FONT = {
  display: "'Bricolage Grotesque', sans-serif",
  hand: "'Caveat', cursive",
  mono: "'Space Mono', monospace",
};

// Cork board background
const CORK: React.CSSProperties = {
  backgroundColor: "#D6A66A",
  backgroundImage:
    "radial-gradient(rgba(90,52,18,.28) 1.2px, transparent 1.4px), radial-gradient(rgba(255,235,200,.22) 1px, transparent 1.3px)",
  backgroundSize: "14px 14px, 23px 23px",
  backgroundPosition: "0 0, 7px 9px",
  color: INK,
  fontFamily: FONT.display,
  // tilted slips never cause sideways scrolling on small screens
  overflowX: "hidden",
};

// Each listing is a different coloured slip, pinned at a slight angle
const SLIPS = [
  { paper: "#FFFBF0", tint: "#FFE9B8", rot: -1.5, pin: ["#FF8A8A", "#C92A2A"] },
  { paper: "#EAF4FF", tint: "#BFD9FF", rot: 1.2, pin: ["#8AB4FF", "#1F4FBF"] },
  { paper: "#FFF0F4", tint: "#FFC8D6", rot: -0.8, pin: ["#FFE58A", "#C99A06"] },
  { paper: "#F0FBE9", tint: "#C8EDB0", rot: 1.6, pin: ["#FF8A8A", "#C92A2A"] },
  { paper: "#FFF7D6", tint: "#FFD97A", rot: -1.2, pin: ["#8AE6B8", "#0E8F6A"] },
  { paper: "#F3EEFF", tint: "#D9CCFF", rot: 0.9, pin: ["#8AB4FF", "#1F4FBF"] },
];

const CATEGORY_SUGGESTIONS = [
  "Books",
  "Electronics",
  "Hostel",
  "Cycles",
  "Stationery",
];
const CONDITIONS = ["New", "Like new", "Good", "Fair"];

const fieldCls =
  "rounded-none border-2 border-[#1F1B16] bg-white text-base sm:text-sm text-[#1F1B16] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-[4px_4px_0_#1F1B16]";
const labelCls = "text-xs font-bold tracking-wide text-[#1F1B16]";

const dialogPaperCls =
  "w-[calc(100vw-1.5rem)] max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-none border-0 p-4 sm:p-7 shadow-[0_14px_24px_rgba(60,35,10,.4)]";

function stickerButton(extra = "") {
  return `inline-flex items-center justify-center gap-1.5 font-extrabold text-white bg-[#E5484D] shadow-[0_4px_0_rgba(60,35,10,.35)] hover:brightness-110 disabled:opacity-60 transition ${extra}`;
}

function useNoticeBoardFonts() {
  useEffect(() => {
    const id = "noticeboard-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@600;700&family=Space+Mono:wght@400;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

function isBooks(category: string | null | undefined) {
  return (category ?? "").trim().toLowerCase() === "books";
}

// "45% off" when an original price higher than the asking price is set
function discountPct(price: number, original: number | null) {
  if (!original || original <= price || price < 0) return null;
  return Math.round(((original - price) / original) * 100);
}

function inDays(days: number) {
  return new Date(Date.now() + days * 86_400_000).toISOString();
}

function isExpired(item: MarketplaceItem) {
  return (
    item.auto_hide &&
    !!item.expires_at &&
    new Date(item.expires_at).getTime() < Date.now()
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// WhatsApp / call link, only when the contact looks like a phone number
function contactAction(item: MarketplaceItem) {
  const digits = (item.contact ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;

  const num = digits.length === 10 ? `91${digits}` : digits;

  return item.contact_method === "call"
    ? { href: `tel:+${num}`, label: "Call seller", call: true }
    : {
      href: `https://wa.me/${num}`,
      label: "Message on WhatsApp",
      call: false,
    };
}

/* ---------- small UI pieces ---------- */

function Pin({ colors }: { colors: string[] }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-3 left-1/2 -ml-3 h-6 w-6 rounded-full shadow-md"
      style={{
        background: `radial-gradient(circle at 35% 30%, ${colors[0]}, ${colors[1]} 70%)`,
      }}
    />
  );
}

function Tag({
  children,
  dashed,
  solid,
}: {
  children: React.ReactNode;
  dashed?: boolean;
  solid?: boolean;
}) {
  return (
    <span
      className="px-2 py-0.5 text-[11px]"
      style={{
        fontFamily: FONT.mono,
        border: `1.5px ${dashed ? "dashed" : "solid"} ${INK}`,
        background: solid ? INK : "transparent",
        color: solid ? PAPER : INK,
      }}
    >
      {children}
    </span>
  );
}

function Price({
  value,
  original,
  size = 34,
}: {
  value: number;
  original?: number | null;
  size?: number;
}) {
  const showOriginal = !!original && original > value;
  return (
    <span className="inline-flex shrink-0 flex-wrap items-baseline justify-end gap-x-2">
      <span
        className="whitespace-nowrap font-bold leading-none -rotate-3"
        style={{ fontFamily: FONT.hand, fontSize: size, color: ACCENT }}
      >
        ₹{Number(value).toLocaleString("en-IN")}
      </span>
      {showOriginal && (
        <span
          className="text-xs line-through opacity-60"
          style={{ fontFamily: FONT.mono }}
        >
          ₹{Number(original).toLocaleString("en-IN")}
        </span>
      )}
    </span>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="min-h-10 px-3.5 py-2 text-xs transition-colors sm:min-h-0 sm:px-3 sm:py-1.5"
      style={{
        fontFamily: FONT.mono,
        border: `2px solid ${INK}`,
        background: active ? INK : "#fff",
        color: active ? PAPER : INK,
      }}
    >
      {children}
    </button>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className="flex h-[30px] w-[52px] shrink-0 items-center px-[3px]"
        style={{
          border: `2.5px solid ${INK}`,
          background: checked ? ACCENT : "#fff",
          justifyContent: checked ? "flex-end" : "flex-start",
        }}
      >
        <span
          className="h-5 w-5"
          style={{ background: PAPER, border: `2px solid ${INK}` }}
        />
      </button>
      <span className="text-sm font-bold">{label}</span>
    </div>
  );
}

function SectionTitle({
  n,
  title,
  hint,
}: {
  n: number;
  title: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold"
        style={{ background: INK, color: PAPER }}
      >
        {n}
      </span>
      <span className="text-xl font-extrabold">{title}</span>
      {hint && (
        <span
          className="text-xl font-bold opacity-70"
          style={{ fontFamily: FONT.hand }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

/* ============================================================
   PAGE
============================================================ */

function MarketplacePage() {
  useNoticeBoardFonts();

  const { data: p } = useProfile();
  const qc = useQueryClient();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [editingItem, setEditingItem] =
    useState<MarketplaceItem | null>(null);

  // item currently shown in the details dialog
  const [viewing, setViewing] =
    useState<MarketplaceItem | null>(null);

  const q = useQuery({
    queryKey: ["marketplace"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marketplace_items")
        .select(`
          id,
          seller_id,
          title,
          description,
          price,
          original_price,
          negotiable,
          category,
          condition,
          subject,
          author,
          edition,
          address,
          free_after,
          contact,
          contact_method,
          auto_hide,
          expires_at,
          status,
          images,
          created_at
        `)
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      return (data ?? []) as MarketplaceItem[];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("marketplace_items")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },

    onSuccess: () => {
      toast.success("Listing removed");

      qc.invalidateQueries({
        queryKey: ["marketplace"],
      });
    },

    onError: (e) => {
      toast.error((e as Error).message);
    },
  });

  const myId = p?.profile?.user_id;

  const filtered =
    q.data?.filter((r) => {
      // Auto-hidden listings stay visible to their seller only
      if (isExpired(r) && r.seller_id !== myId) return false;

      const term = search.trim().toLowerCase();

      if (!term) return true;

      return (
        r.title?.toLowerCase().includes(term) ||
        r.description?.toLowerCase().includes(term) ||
        r.category?.toLowerCase().includes(term) ||
        r.condition?.toLowerCase().includes(term) ||
        r.subject?.toLowerCase().includes(term) ||
        r.author?.toLowerCase().includes(term) ||
        r.contact?.toLowerCase().includes(term) ||
        r.address?.toLowerCase().includes(term)
      );
    }) ?? [];

  function startEdit(item: MarketplaceItem) {
    setViewing(null);
    setEditingItem(item);
    setEditOpen(true);
  }

  function closeEdit() {
    setEditOpen(false);
    setEditingItem(null);
  }

  return (
    <AppShell title="Marketplace">
      {/* cork fills the screen below the header (3.5rem on phones, 4rem from sm up) */}
      <div
        className="min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)]"
        style={CORK}
      >
        <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 sm:space-y-8">

          {/* HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <h1
                className="inline-block -rotate-2 px-4 py-1 text-2xl sm:text-3xl font-extrabold tracking-tight shadow-[0_3px_0_rgba(60,35,10,.25)]"
                style={{
                  background: PAPER,
                  borderTop: "10px solid rgba(255,214,102,.85)",
                }}
              >
                Marketplace
              </h1>

              <p
                className="mt-2 text-xl sm:text-2xl font-bold"
                style={{ fontFamily: FONT.hand, color: "#3B2410" }}
              >
                buy &amp; sell within your university
              </p>
            </div>

            <div className="flex w-full items-center gap-3 sm:w-auto">

              <Input
                placeholder="Search the board..."
                aria-label="Search listings"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className={`h-11 min-w-0 flex-1 sm:w-60 sm:flex-none shadow-[0_3px_0_rgba(60,35,10,.25)] ${fieldCls}`}
                style={{ fontFamily: FONT.mono }}
              />

              {/* ADD LISTING */}
              <Dialog
                open={open}
                onOpenChange={setOpen}
              >
                <DialogTrigger asChild>
                  <button
                    className={stickerButton(
                      "h-11 shrink-0 px-4 text-sm sm:px-6 sm:text-base rotate-2"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                    Sell something
                  </button>
                </DialogTrigger>

                <DialogContent
                  className={`max-w-2xl ${dialogPaperCls}`}
                  style={{ background: PAPER, fontFamily: FONT.display }}
                >
                  <DialogHeader>
                    <p
                      className="text-2xl font-bold -rotate-2 origin-left"
                      style={{ fontFamily: FONT.hand, color: ACCENT }}
                    >
                      new on the board
                    </p>
                    <DialogTitle className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                      List something
                    </DialogTitle>
                  </DialogHeader>

                  <NewItemForm
                    onDone={() => {
                      setOpen(false);

                      qc.invalidateQueries({
                        queryKey: ["marketplace"],
                      });
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* LISTINGS */}
          {q.isLoading ? (
            <div
              className="inline-flex items-center gap-2 px-5 py-3 shadow-md"
              style={{ background: PAPER, fontFamily: FONT.mono }}
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading the board...
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="mx-auto max-w-md -rotate-1 p-10 text-center shadow-lg"
              style={{ background: "#FFE066" }}
            >
              <p
                className="text-3xl font-bold"
                style={{ fontFamily: FONT.hand }}
              >
                Nothing pinned here yet.
              </p>
              <p
                className="mt-2 text-xs"
                style={{ fontFamily: FONT.mono }}
              >
                Be the first to list something.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {filtered.map((item, i) => {
                const slip = SLIPS[i % SLIPS.length];
                const mine = item.seller_id === myId;
                const off = discountPct(
                  item.price,
                  item.original_price
                );
                const expired = isExpired(item);

                return (
                  <article
                    key={item.id}
                    className="relative flex flex-col gap-3 p-4 pb-5 shadow-[0_8px_16px_rgba(60,35,10,.32)] transition-transform duration-200 rotate-[var(--r)] md:hover:rotate-0 md:hover:-translate-y-1.5"
                    style={
                      {
                        background: slip.paper,
                        "--r": `${slip.rot}deg`,
                        opacity: expired ? 0.7 : 1,
                      } as React.CSSProperties
                    }
                  >
                    <Pin colors={slip.pin} />

                    {/* IMAGE */}
                    <button
                      type="button"
                      onClick={() => setViewing(item)}
                      aria-label={`View ${item.title}`}
                      className="block w-full"
                    >
                      {item.images?.[0] ? (
                        <SignedImage
                          bucket="marketplace-images"
                          path={item.images[0]}
                          className="w-full h-44 object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-44 flex items-center justify-center"
                          style={{ background: slip.tint }}
                        >
                          <ShoppingBag
                            className="h-12 w-12"
                            strokeWidth={1.6}
                          />
                        </div>
                      )}
                    </button>

                    {/* TITLE + PRICE */}
                    <div className="flex items-start justify-between gap-2">

                      <h3 className="min-w-0 break-words text-xl font-extrabold leading-tight tracking-tight line-clamp-2">
                        {item.title}
                      </h3>

                      <Price
                        value={item.price}
                        original={item.original_price}
                      />

                    </div>

                    {/* EDITION / AUTHOR (books) */}
                    {(item.edition || item.author) && (
                      <div
                        className="text-xs opacity-80 line-clamp-1"
                        style={{ fontFamily: FONT.mono }}
                      >
                        {[
                          item.edition ? `${item.edition} ed.` : null,
                          item.author,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    )}

                    {/* DESCRIPTION */}
                    {item.description && (
                      <p
                        className="text-xs line-clamp-2 opacity-75"
                        style={{ fontFamily: FONT.mono }}
                      >
                        {item.description}
                      </p>
                    )}

                    {/* CATEGORY + CONDITION + PRICE TAGS */}
                    <div className="flex flex-wrap gap-2">
                      {item.category && (
                        <Tag>{item.category}</Tag>
                      )}

                      {item.condition && (
                        <Tag dashed>{item.condition}</Tag>
                      )}

                      {item.negotiable && (
                        <Tag dashed>Negotiable</Tag>
                      )}

                      {off !== null && (
                        <Tag solid>{off}% off</Tag>
                      )}

                      {expired && <Tag solid>Hidden: expired</Tag>}
                    </div>

                    {/* ADDRESS */}
                    {item.address && (
                      <div
                        className="flex items-center gap-1.5 text-xs opacity-80"
                        style={{ fontFamily: FONT.mono }}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {item.address}
                        {item.free_after
                          ? ` · free after ${item.free_after}`
                          : ""}
                      </div>
                    )}

                    {/* CONTACT */}
                    {item.contact && (
                      <div
                        className="text-xs opacity-80"
                        style={{ fontFamily: FONT.mono }}
                      >
                        Contact: {item.contact}
                      </div>
                    )}

                    {/* ACTIONS */}
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">

                      <button
                        type="button"
                        onClick={() => setViewing(item)}
                        className="min-h-11 min-w-[120px] flex-1 py-2.5 text-sm font-extrabold hover:brightness-125"
                        style={{ background: INK, color: PAPER }}
                      >
                        View listing
                      </button>

                      {mine && (
                        <>
                          {/* EDIT */}
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            aria-label="Edit listing"
                            className="flex h-11 items-center gap-1 px-3 text-xs font-bold hover:bg-black/5"
                            style={{ border: `2px solid ${INK}` }}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>

                          {/* DELETE */}
                          <button
                            type="button"
                            onClick={() =>
                              del.mutate(item.id)
                            }
                            disabled={del.isPending}
                            aria-label="Delete listing"
                            className="flex h-11 w-11 items-center justify-center text-[#C92A2A] hover:bg-[#C92A2A]/10 disabled:opacity-50"
                            style={{ border: "2px solid #C92A2A" }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}

                    </div>

                  </article>
                );
              })}

            </div>
          )}

          {/* FOOTER NOTE */}
          <p
            className="mx-auto w-fit max-w-full -rotate-1 px-4 py-3 text-center text-xl font-bold shadow-lg sm:px-6 sm:text-2xl"
            style={{ background: PAPER, fontFamily: FONT.hand }}
          >
            meet on campus · pay face to face · chat on WhatsApp
          </p>
        </div>
      </div>

      {/* ITEM DETAILS DIALOG */}
      <Dialog
        open={!!viewing}
        onOpenChange={(value) => {
          if (!value) setViewing(null);
        }}
      >
        <DialogContent
          className={`max-w-3xl ${dialogPaperCls}`}
          style={{ background: PAPER, fontFamily: FONT.display }}
        >
          {viewing && (
            <ItemDetails
              item={viewing}
              mine={viewing.seller_id === myId}
              deleting={del.isPending}
              onEdit={() => startEdit(viewing)}
              onDelete={() =>
                del.mutate(viewing.id, {
                  onSuccess: () => setViewing(null),
                })
              }
            />
          )}
        </DialogContent>
      </Dialog>

      {/* EDIT DIALOG */}
      <Dialog
        open={editOpen}
        onOpenChange={(value) => {
          if (!value) {
            closeEdit();
          }
        }}
      >
        <DialogContent
          className={`max-w-2xl ${dialogPaperCls}`}
          style={{ background: PAPER, fontFamily: FONT.display }}
        >
          <DialogHeader>
            <p
              className="text-2xl font-bold -rotate-2 origin-left"
              style={{ fontFamily: FONT.hand, color: ACCENT }}
            >
              fix it up
            </p>
            <DialogTitle className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Edit Listing
            </DialogTitle>
          </DialogHeader>

          {editingItem && (
            <EditItemForm
              item={editingItem}
              onDone={() => {
                closeEdit();

                qc.invalidateQueries({
                  queryKey: ["marketplace"],
                });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}


/* ============================================================
   ITEM DETAILS (opens when a slip is clicked)
============================================================ */

function ItemDetails({
  item,
  mine,
  deleting,
  onEdit,
  onDelete,
}: {
  item: MarketplaceItem;
  mine: boolean;
  deleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const images = item.images ?? [];
  const action = contactAction(item);
  const off = discountPct(item.price, item.original_price);

  const rows: [string, string | null][] = [
    ["Category", item.category],
    ["Subject", item.subject],
    ["Author", item.author],
    ["Edition", item.edition],
    ["Condition", item.condition],
    ["Pickup", item.address],
    ["Free after", item.free_after],
    [
      "Reach me by",
      item.contact_method === "call" ? "Call" : "WhatsApp",
    ],
    ["Contact", item.contact],
    ["Posted", item.created_at ? formatDate(item.created_at) : null],
    [
      "Listed until",
      item.auto_hide && item.expires_at
        ? formatDate(item.expires_at)
        : null,
    ],
  ];

  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-8">

      {/* PHOTOS */}
      <div className="md:w-[46%] space-y-4">
        <div
          className="relative p-3 -rotate-1 shadow-[0_10px_18px_rgba(60,35,10,.3)]"
          style={{ background: "#fff" }}
        >
          <Pin colors={["#FF8A8A", "#C92A2A"]} />
          {images[idx] ? (
            <SignedImage
              bucket="marketplace-images"
              path={images[idx]}
              className="w-full h-56 sm:h-72 object-cover"
            />
          ) : (
            <div
              className="flex h-56 w-full items-center justify-center sm:h-72"
              style={{ background: "#FFE9B8" }}
            >
              <ShoppingBag className="h-16 w-16" strokeWidth={1.4} />
            </div>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-3 pl-1">
            {images.map((path, n) => (
              <button
                key={path}
                type="button"
                onClick={() => setIdx(n)}
                aria-label={`Show photo ${n + 1}`}
                className="h-16 w-16 bg-white p-1 shadow-md"
                style={{
                  transform: `rotate(${n % 2 ? -2 : 2}deg)`,
                  outline: n === idx ? `3px solid ${ACCENT}` : "none",
                }}
              >
                <SignedImage
                  bucket="marketplace-images"
                  path={path}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* DETAILS */}
      <div className="flex-1 min-w-0 space-y-5">
        <DialogHeader className="space-y-3 text-left">
          <div className="flex flex-wrap gap-2">
            {item.category && <Tag>{item.category}</Tag>}
            {item.condition && <Tag dashed>{item.condition}</Tag>}
            {item.negotiable && <Tag dashed>Negotiable</Tag>}
            {off !== null && <Tag solid>{off}% off</Tag>}
          </div>

          <DialogTitle className="break-words text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">
            {item.title}
          </DialogTitle>
        </DialogHeader>

        <div>
          <Price
            value={item.price}
            original={item.original_price}
            size={60}
          />
        </div>

        {item.description && (
          <div>
            <div
              className="mb-1 text-xs font-bold"
              style={{ fontFamily: FONT.mono }}
            >
              NOTES
            </div>
            <p className="text-base leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>
        )}

        <dl
          className="grid grid-cols-[104px_1fr] gap-x-3 gap-y-2.5 pt-4 text-sm"
          style={{
            fontFamily: FONT.mono,
            borderTop: "2px dashed rgba(31,27,22,.35)",
          }}
        >
          {rows.map(
            ([k, v]) =>
              v && (
                <div key={k} className="contents">
                  <dt className="opacity-60">{k}</dt>
                  <dd className="font-bold break-words">{v}</dd>
                </div>
              )
          )}
        </dl>

        {action && (
          <a
            href={action.href}
            target={action.call ? undefined : "_blank"}
            rel="noreferrer"
            className="flex items-center justify-center gap-2 py-4 text-lg font-extrabold text-white shadow-[0_5px_0_rgba(60,35,10,.35)] hover:brightness-110"
            style={{ background: action.call ? INK : "#1F8F55" }}
          >
            {action.call ? (
              <Phone className="h-5 w-5" />
            ) : (
              <MessageCircle className="h-5 w-5" />
            )}
            {action.label}
          </a>
        )}

        <p
          className="text-xs opacity-70"
          style={{ fontFamily: FONT.mono }}
        >
          Meet in daylight at a public spot on campus and check the item
          before you pay.
        </p>

        {mine && (
          <div
            className="flex flex-wrap items-center gap-3 p-4 rotate-1 shadow-md"
            style={{ background: "#FFE066" }}
          >
            <span
              className="mr-auto text-xs font-bold"
              style={{ fontFamily: FONT.mono }}
            >
              YOUR LISTING
            </span>

            <button
              type="button"
              onClick={onEdit}
              className="flex items-center gap-1 px-4 py-2 text-sm font-extrabold"
              style={{ background: INK, color: PAPER }}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>

            <button
              type="button"
              onClick={onDelete}
              disabled={deleting}
              className="flex items-center gap-1 bg-white px-4 py-1.5 text-sm font-extrabold text-[#C92A2A] disabled:opacity-50"
              style={{ border: "2px solid #C92A2A" }}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


/* ============================================================
   SHARED FORM (used by both New and Edit)
============================================================ */

type FormState = {
  title: string;
  description: string;
  price: string;
  original_price: string;
  negotiable: boolean;
  category: string;
  condition: string;
  subject: string;
  author: string;
  edition: string;
  address: string;
  free_after: string;
  contact: string;
  contact_method: ContactMethod;
  auto_hide: boolean;
};

const emptyForm: FormState = {
  title: "",
  description: "",
  price: "0",
  original_price: "",
  negotiable: false,
  category: "",
  condition: "Good",
  subject: "",
  author: "",
  edition: "",
  address: "",
  free_after: "",
  contact: "",
  contact_method: "whatsapp",
  auto_hide: true,
};

function formFromItem(item: MarketplaceItem): FormState {
  return {
    title: item.title,
    description: item.description ?? "",
    price: String(item.price),
    original_price:
      item.original_price != null ? String(item.original_price) : "",
    negotiable: !!item.negotiable,
    category: item.category ?? "",
    condition: item.condition ?? "Good",
    subject: item.subject ?? "",
    author: item.author ?? "",
    edition: item.edition ?? "",
    address: item.address ?? "",
    free_after: item.free_after ?? "",
    contact: item.contact ?? "",
    contact_method: item.contact_method ?? "whatsapp",
    auto_hide: item.auto_hide ?? true,
  };
}

// Columns shared by insert and update
function toPayload(s: FormState, images: string[]) {
  const books = isBooks(s.category);
  const original = parseFloat(s.original_price);

  return {
    title: s.title,
    description: s.description || null,
    price: parseFloat(s.price) || 0,
    original_price: original > 0 ? original : null,
    negotiable: s.negotiable,
    category: s.category || null,
    condition: s.condition || null,
    // Book details are only saved for the Books category
    subject: books ? s.subject || null : null,
    author: books ? s.author || null : null,
    edition: books ? s.edition || null : null,
    address: s.address || null,
    free_after: s.free_after || null,
    contact: s.contact || null,
    contact_method: s.contact_method,
    auto_hide: s.auto_hide,
    images,
  };
}

function ItemFields({
  state,
  setState,
  images,
  setImages,
  userId,
  idp,
}: {
  state: FormState;
  setState: React.Dispatch<React.SetStateAction<FormState>>;
  images: string[];
  setImages: (v: string[]) => void;
  userId: string;
  idp: string; // id prefix so labels stay unique per dialog
}) {
  const upd =
    (k: keyof FormState) =>
      (
        e: React.ChangeEvent<
          HTMLInputElement |
          HTMLTextAreaElement
        >
      ) =>
        setState((s) => ({
          ...s,
          [k]: e.target.value,
        }));

  const put = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setState((s) => ({ ...s, [k]: v }));

  const mono = { fontFamily: FONT.mono };
  const off = discountPct(
    parseFloat(state.price) || 0,
    parseFloat(state.original_price) || null
  );

  return (
    <div className="space-y-6">

      {/* 1 PHOTOS */}
      <section className="space-y-3">
        <SectionTitle n={1} title="Photos" hint="first one is the cover" />
        <ImageUploader
          bucket="marketplace-images"
          userId={userId}
          value={images}
          onChange={setImages}
          max={4}
        />
      </section>

      {/* 2 ABOUT */}
      <section className="space-y-4">
        <SectionTitle n={2} title="About the item" />

        <div className="space-y-1.5">
          <label htmlFor={`${idp}-title`} className={labelCls} style={mono}>
            TITLE *
          </label>
          <Input
            id={`${idp}-title`}
            className={fieldCls}
            style={mono}
            value={state.title}
            onChange={upd("title")}
            required
          />
        </div>

        {/* CATEGORY (still free text, chips are just shortcuts) */}
        <div className="space-y-1.5">
          <label htmlFor={`${idp}-cat`} className={labelCls} style={mono}>
            CATEGORY
          </label>
          <Input
            id={`${idp}-cat`}
            className={fieldCls}
            style={mono}
            value={state.category}
            onChange={upd("category")}
            placeholder="Books"
          />
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORY_SUGGESTIONS.map((c) => (
              <Chip
                key={c}
                active={state.category === c}
                onClick={() => put("category", c)}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        {/* BOOK DETAILS: only for the Books category */}
        {isBooks(state.category) && (
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_110px]">
            <div className="space-y-1.5">
              <label htmlFor={`${idp}-subject`} className={labelCls} style={mono}>
                SUBJECT
              </label>
              <Input
                id={`${idp}-subject`}
                className={fieldCls}
                style={mono}
                value={state.subject}
                onChange={upd("subject")}
                placeholder="Computer Science"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`${idp}-author`} className={labelCls} style={mono}>
                AUTHOR
              </label>
              <Input
                id={`${idp}-author`}
                className={fieldCls}
                style={mono}
                value={state.author}
                onChange={upd("author")}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`${idp}-edition`} className={labelCls} style={mono}>
                EDITION
              </label>
              <Input
                id={`${idp}-edition`}
                className={fieldCls}
                style={mono}
                value={state.edition}
                onChange={upd("edition")}
                placeholder="3rd"
              />
            </div>
          </div>
        )}

        {/* CONDITION (still free text, chips are just shortcuts) */}
        <div className="space-y-1.5">
          <label htmlFor={`${idp}-cond`} className={labelCls} style={mono}>
            CONDITION
          </label>
          <Input
            id={`${idp}-cond`}
            className={fieldCls}
            style={mono}
            value={state.condition}
            onChange={upd("condition")}
          />
          <div className="flex flex-wrap gap-2 pt-1">
            {CONDITIONS.map((c) => (
              <Chip
                key={c}
                active={state.condition === c}
                onClick={() => put("condition", c)}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idp}-desc`} className={labelCls} style={mono}>
            NOTES
          </label>
          <Textarea
            id={`${idp}-desc`}
            className={fieldCls}
            style={mono}
            value={state.description}
            onChange={upd("description")}
            rows={3}
            placeholder="Highlights, missing pages, what's included..."
          />
        </div>
      </section>

      {/* 3 PRICE */}
      <section className="space-y-4">
        <SectionTitle n={3} title="Price" />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor={`${idp}-price`} className={labelCls} style={mono}>
              ASKING PRICE (₹) *
            </label>
            <Input
              id={`${idp}-price`}
              className={fieldCls}
              style={mono}
              type="number"
              inputMode="numeric"
              value={state.price}
              onChange={upd("price")}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={`${idp}-orig`} className={labelCls} style={mono}>
              ORIGINAL PRICE (₹)
            </label>
            <Input
              id={`${idp}-orig`}
              className={fieldCls}
              style={mono}
              type="number"
              inputMode="numeric"
              value={state.original_price}
              onChange={upd("original_price")}
            />
          </div>
        </div>

        {off !== null && (
          <p
            className="text-xl font-bold"
            style={{ fontFamily: FONT.hand, color: ACCENT }}
          >
            buyers will see {off}% off
          </p>
        )}

        <Toggle
          checked={state.negotiable}
          onChange={(v) => put("negotiable", v)}
          label="Price is negotiable"
        />
      </section>

      {/* 4 MEET + CONTACT */}
      <section className="space-y-4">
        <SectionTitle n={4} title="Meet and contact" />

        <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
          <div className="space-y-1.5">
            <label htmlFor={`${idp}-addr`} className={labelCls} style={mono}>
              PICKUP ADDRESS
            </label>
            <Input
              id={`${idp}-addr`}
              className={fieldCls}
              style={mono}
              value={state.address}
              onChange={upd("address")}
              placeholder="Enter pickup address"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={`${idp}-free`} className={labelCls} style={mono}>
              FREE AFTER
            </label>
            <Input
              id={`${idp}-free`}
              className={fieldCls}
              style={mono}
              value={state.free_after}
              onChange={upd("free_after")}
              placeholder="4 to 6 pm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`${labelCls} mr-1`} style={mono}>
            REACH ME BY
          </span>
          <Chip
            active={state.contact_method === "whatsapp"}
            onClick={() => put("contact_method", "whatsapp")}
          >
            WhatsApp
          </Chip>
          <Chip
            active={state.contact_method === "call"}
            onClick={() => put("contact_method", "call")}
          >
            Call
          </Chip>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idp}-contact`} className={labelCls} style={mono}>
            WHATSAPP / PHONE NUMBER
          </label>
          <Input
            id={`${idp}-contact`}
            className={fieldCls}
            style={mono}
            value={state.contact}
            onChange={upd("contact")}
            placeholder="10-digit number"
            type="tel"
            inputMode="numeric"
          />
        </div>

        <Toggle
          checked={state.auto_hide}
          onChange={(v) => put("auto_hide", v)}
          label={`Auto-hide this listing after ${LISTING_DAYS} days`}
        />
      </section>
    </div>
  );
}


/* ============================================================
   NEW ITEM FORM
============================================================ */

function NewItemForm({
  onDone,
}: {
  onDone: () => void;
}) {
  const { data: p } = useProfile();

  const [state, setState] =
    useState<FormState>(emptyForm);

  const [images, setImages] =
    useState<string[]>([]);

  const [busy, setBusy] =
    useState(false);

  async function submit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!p?.profile) return;

    setBusy(true);

    try {
      const { error } = await supabase
        .from("marketplace_items")
        .insert({
          seller_id:
            p.profile.user_id,

          university_id:
            p.profile.university_id!,

          ...toPayload(state, images),

          expires_at: state.auto_hide
            ? inDays(LISTING_DAYS)
            : null,
        });

      if (error) throw error;

      toast.success("Listed");

      onDone();

    } catch (e) {
      toast.error(
        (e as Error).message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-6"
    >
      <ItemFields
        idp="new"
        state={state}
        setState={setState}
        images={images}
        setImages={setImages}
        userId={p?.profile?.user_id ?? ""}
      />

      <button
        type="submit"
        disabled={busy}
        className={stickerButton("w-full py-4 text-xl")}
      >
        {busy && (
          <Loader2 className="h-4 w-4 animate-spin" />
        )}

        Pin it to the board →
      </button>

    </form>
  );
}


/* ============================================================
   EDIT ITEM FORM
============================================================ */

function EditItemForm({
  item,
  onDone,
}: {
  item: MarketplaceItem;
  onDone: () => void;
}) {
  const [state, setState] =
    useState<FormState>(() => formFromItem(item));

  const [images, setImages] =
    useState<string[]>(
      item.images ?? []
    );

  const [busy, setBusy] =
    useState(false);

  async function submit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setBusy(true);

    try {
      // Keep the current expiry while it is still running; start a fresh
      // 30 days if auto-hide was just turned on or the listing had expired.
      const keepExpiry =
        item.auto_hide && !!item.expires_at && !isExpired(item);

      const expires_at = !state.auto_hide
        ? null
        : keepExpiry
          ? item.expires_at
          : inDays(LISTING_DAYS);

      const { error } =
        await supabase
          .from("marketplace_items")
          .update({
            ...toPayload(state, images),
            expires_at,
          })
          .eq("id", item.id);

      if (error) throw error;

      toast.success(
        "Listing updated successfully"
      );

      onDone();

    } catch (e) {
      toast.error(
        (e as Error).message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-6"
    >
      <ItemFields
        idp="edit"
        state={state}
        setState={setState}
        images={images}
        setImages={setImages}
        userId={item.seller_id}
      />

      {/* BUTTONS */}
      <div className="flex gap-3 pt-2">

        <button
          type="button"
          className="flex-1 py-3.5 text-base font-extrabold disabled:opacity-60"
          style={{ border: `2px solid ${INK}`, background: "#fff" }}
          onClick={onDone}
          disabled={busy}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={stickerButton("flex-1 py-3.5 text-base")}
          disabled={busy}
        >
          {busy && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}

          Save Changes
        </button>

      </div>

    </form>
  );
}