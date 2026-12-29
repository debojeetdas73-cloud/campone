import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { AppShell } from "@/components/app-shell";
import { SignedImage } from "@/components/signed-image";
import { supabase } from "@/integrations/supabase/client";

import {
    BookOpen,
    Search,
    MapPin,
    Phone,
    Eye,
    ShoppingBag,
    X,
    ChevronLeft,
    ChevronRight,
    MessageCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/books")({
    component: BooksPage,
});

type Book = {
    id: string;
    seller_id: string;
    university_id: string;
    title: string;
    description: string | null;
    price: number;
    category: string | null;
    condition: string | null;
    images: string[];
    contact: string | null;
    address: string | null;
    status: string;
    created_at: string;
    updated_at: string;
};

function BooksPage() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [imageIndex, setImageIndex] = useState(0);

    /*
     * Books are GLOBAL.
     * There is intentionally NO university/college filter.
     */
    const booksQuery = useQuery({
        queryKey: ["books-marketplace"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("marketplace_items")
                .select(`
          id,
          seller_id,
          university_id,
          title,
          description,
          price,
          category,
          condition,
          images,
          contact,
          address,
          status,
          created_at,
          updated_at
        `)
                .eq("status", "available")
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            return (data ?? []) as Book[];
        },
    });

    const books = booksQuery.data ?? [];

    /*
     * Get categories from marketplace listings.
     */
    const categories = useMemo(() => {
        const values = books
            .map((book) => book.category?.trim())
            .filter((value): value is string => Boolean(value));

        return ["All", ...Array.from(new Set(values))];
    }, [books]);

    /*
     * Search + category filtering.
     */
    const filteredBooks = useMemo(() => {
        const term = search.trim().toLowerCase();

        return books.filter((book) => {
            const matchesCategory =
                selectedCategory === "All" ||
                book.category?.toLowerCase() ===
                selectedCategory.toLowerCase();

            if (!matchesCategory) {
                return false;
            }

            if (!term) {
                return true;
            }

            return (
                book.title?.toLowerCase().includes(term) ||
                book.description?.toLowerCase().includes(term) ||
                book.category?.toLowerCase().includes(term) ||
                book.condition?.toLowerCase().includes(term) ||
                book.address?.toLowerCase().includes(term)
            );
        });
    }, [books, search, selectedCategory]);

    function openBook(book: Book) {
        setSelectedBook(book);
        setImageIndex(0);
    }

    function closeBook() {
        setSelectedBook(null);
        setImageIndex(0);
    }

    function previousImage() {
        if (!selectedBook?.images?.length) return;

        setImageIndex((current) =>
            current === 0
                ? selectedBook.images.length - 1
                : current - 1
        );
    }

    function nextImage() {
        if (!selectedBook?.images?.length) return;

        setImageIndex((current) =>
            current === selectedBook.images.length - 1
                ? 0
                : current + 1
        );
    }

    /*
     * Open WhatsApp when the seller has a phone number.
     */
    function contactSeller() {
        if (!selectedBook?.contact) {
            alert("The seller has not provided a WhatsApp number.");
            return;
        }

        // Remove spaces, +, -, brackets, etc.
        let phone = selectedBook.contact.trim().replace(/\D/g, "");

        // Indian 10-digit number → add country code
        if (phone.length === 10) {
            phone = `91${phone}`;
        }
        // Indian number entered as 0XXXXXXXXXX
        else if (phone.length === 11 && phone.startsWith("0")) {
            phone = `91${phone.substring(1)}`;
        }
        // Already entered with India's 91 country code
        else if (phone.length === 12 && phone.startsWith("91")) {
            // Keep as it is
        }
        else {
            alert(
                "Invalid WhatsApp number. Please enter a valid 10-digit Indian WhatsApp number."
            );
            return;
        }

        const message = encodeURIComponent(
            `Hi, I'm interested in your book "${selectedBook.title}" listed on CampOne. Is it still available?`
        );

        const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

        window.open(
            whatsappUrl,
            "_blank",
            "noopener,noreferrer"
        );
    }

    return (
        <AppShell title="Books">
            <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-6 w-6 text-primary" />

                            <h1 className="font-display text-2xl font-semibold">
                                Books
                            </h1>
                        </div>

                        <p className="text-sm text-muted-foreground mt-1">
                            Buy and discover books listed by students across CampOne.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ShoppingBag className="h-4 w-4" />

                        {filteredBooks.length}{" "}
                        {filteredBooks.length === 1 ? "book" : "books"} available
                    </div>
                </div>

                {/* SEARCH */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search books, subjects, categories..."
                        className="pl-9 pr-9"
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* CATEGORY FILTER */}
                {categories.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                type="button"
                                size="sm"
                                variant={
                                    selectedCategory === category
                                        ? "default"
                                        : "outline"
                                }
                                onClick={() => setSelectedCategory(category)}
                                className="whitespace-nowrap"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                )}

                {/* LOADING */}
                {booksQuery.isLoading && (
                    <Card>
                        <CardContent className="p-10 text-center text-muted-foreground">
                            Loading books...
                        </CardContent>
                    </Card>
                )}

                {/* ERROR */}
                {booksQuery.isError && (
                    <Card>
                        <CardContent className="p-10 text-center">
                            <p className="text-sm text-destructive">
                                Unable to load books.
                            </p>

                            <p className="text-xs text-muted-foreground mt-2">
                                {booksQuery.error instanceof Error
                                    ? booksQuery.error.message
                                    : "Something went wrong."}
                            </p>
                        </CardContent>
                    </Card>
                )}

                {/* EMPTY */}
                {!booksQuery.isLoading &&
                    !booksQuery.isError &&
                    filteredBooks.length === 0 && (
                        <Card>
                            <CardContent className="p-12 text-center">
                                <BookOpen className="h-10 w-10 mx-auto text-muted-foreground mb-3" />

                                <h3 className="font-semibold">
                                    No books found
                                </h3>

                                <p className="text-sm text-muted-foreground mt-1">
                                    Try a different search or category.
                                </p>
                            </CardContent>
                        </Card>
                    )}

                {/* BOOK GRID */}
                {!booksQuery.isLoading &&
                    !booksQuery.isError &&
                    filteredBooks.length > 0 && (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredBooks.map((book) => (
                                <Card
                                    key={book.id}
                                    className="overflow-hidden group"
                                >
                                    {/* BOOK IMAGE */}
                                    <div className="relative w-full h-52 bg-secondary overflow-hidden">
                                        {book.images?.length > 0 &&
                                            book.images[0] ? (
                                            <SignedImage
                                                bucket="marketplace-images"
                                                path={book.images[0]}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <BookOpen className="h-12 w-12 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>

                                    <CardContent className="p-4">

                                        {/* TITLE + PRICE */}
                                        <div className="flex items-start justify-between gap-3">
                                            <h2 className="font-display font-semibold line-clamp-2">
                                                {book.title}
                                            </h2>

                                            <div className="font-display font-semibold text-primary whitespace-nowrap">
                                                ₹
                                                {Number(book.price).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </div>
                                        </div>

                                        {/* CATEGORY + CONDITION */}
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {book.category && (
                                                <span className="px-2 py-1 rounded-full bg-secondary text-xs">
                                                    {book.category}
                                                </span>
                                            )}

                                            {book.condition && (
                                                <span className="px-2 py-1 rounded-full bg-secondary text-xs">
                                                    {book.condition}
                                                </span>
                                            )}
                                        </div>

                                        {/* ADDRESS */}
                                        {book.address && (
                                            <div className="flex items-start gap-2 mt-3 text-xs text-muted-foreground">
                                                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />

                                                <span className="line-clamp-2">
                                                    {book.address}
                                                </span>
                                            </div>
                                        )}

                                        {/* VIEW */}
                                        <Button
                                            type="button"
                                            className="w-full mt-4"
                                            variant="outline"
                                            onClick={() => openBook(book)}
                                        >
                                            <Eye className="h-4 w-4 mr-2" />
                                            View Book
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
            </div>

            {/* BOOK DETAILS */}
            <Dialog
                open={!!selectedBook}
                onOpenChange={(open) => {
                    if (!open) {
                        closeBook();
                    }
                }}
            >
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    {selectedBook && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="font-display text-xl">
                                    {selectedBook.title}
                                </DialogTitle>
                            </DialogHeader>

                            <div className="space-y-5">

                                {/* IMAGE GALLERY */}
                                <div className="relative w-full h-72 md:h-96 rounded-lg overflow-hidden bg-secondary">

                                    {selectedBook.images?.length > 0 &&
                                        selectedBook.images[imageIndex] ? (
                                        <SignedImage
                                            bucket="marketplace-images"
                                            path={selectedBook.images[imageIndex]}
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <BookOpen className="h-16 w-16 text-muted-foreground" />
                                        </div>
                                    )}

                                    {/* PREVIOUS */}
                                    {selectedBook.images?.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={previousImage}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow hover:bg-background"
                                            >
                                                <ChevronLeft className="h-5 w-5" />
                                            </button>

                                            {/* NEXT */}
                                            <button
                                                type="button"
                                                onClick={nextImage}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow hover:bg-background"
                                            >
                                                <ChevronRight className="h-5 w-5" />
                                            </button>

                                            {/* IMAGE COUNT */}
                                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-xs">
                                                {imageIndex + 1} /{" "}
                                                {selectedBook.images.length}
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* THUMBNAILS */}
                                {selectedBook.images?.length > 1 && (
                                    <div className="flex gap-2 overflow-x-auto">
                                        {selectedBook.images.map(
                                            (image, index) => (
                                                <button
                                                    key={`${image}-${index}`}
                                                    type="button"
                                                    onClick={() =>
                                                        setImageIndex(index)
                                                    }
                                                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 ${imageIndex === index
                                                            ? "border-primary"
                                                            : "border-transparent"
                                                        }`}
                                                >
                                                    <SignedImage
                                                        bucket="marketplace-images"
                                                        path={image}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </button>
                                            )
                                        )}
                                    </div>
                                )}

                                {/* PRICE */}
                                <div className="flex items-center justify-between border-b pb-4">
                                    <span className="text-sm text-muted-foreground">
                                        Price
                                    </span>

                                    <span className="text-2xl font-semibold text-primary">
                                        ₹
                                        {Number(
                                            selectedBook.price
                                        ).toLocaleString("en-IN")}
                                    </span>
                                </div>

                                {/* CATEGORY */}
                                {selectedBook.category && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">
                                            Category
                                        </span>

                                        <span className="text-sm font-medium">
                                            {selectedBook.category}
                                        </span>
                                    </div>
                                )}

                                {/* CONDITION */}
                                {selectedBook.condition && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">
                                            Condition
                                        </span>

                                        <span className="text-sm font-medium">
                                            {selectedBook.condition}
                                        </span>
                                    </div>
                                )}

                                {/* DESCRIPTION */}
                                {selectedBook.description && (
                                    <div>
                                        <p className="text-sm font-medium mb-1">
                                            Description
                                        </p>

                                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                            {selectedBook.description}
                                        </p>
                                    </div>
                                )}

                                {/* PICKUP ADDRESS */}
                                {selectedBook.address && (
                                    <div className="rounded-lg bg-secondary/50 p-4">
                                        <div className="flex items-center gap-2 text-sm font-medium mb-2">
                                            <MapPin className="h-4 w-4" />
                                            Pickup Address
                                        </div>

                                        <p className="text-sm text-muted-foreground">
                                            {selectedBook.address}
                                        </p>
                                    </div>
                                )}

                                {/* SELLER CONTACT */}
                                {selectedBook.contact && (
                                    <div className="rounded-lg bg-secondary/50 p-4">
                                        <div className="flex items-center gap-2 text-sm font-medium mb-2">
                                            <Phone className="h-4 w-4" />
                                            Seller Contact
                                        </div>

                                        <p className="text-sm text-muted-foreground">
                                            {selectedBook.contact}
                                        </p>
                                    </div>
                                )}

                                {/* CONTACT SELLER */}
                                {selectedBook.contact && (
                                    <Button
                                        type="button"
                                        className="w-full"
                                        onClick={contactSeller}
                                    >
                                        <MessageCircle className="h-4 w-4 mr-2" />
                                        Contact Seller on WhatsApp
                                    </Button>
                                )}

                                <Button
                                    type="button"
                                    className="w-full"
                                    variant="outline"
                                    onClick={closeBook}
                                >
                                    Close
                                </Button>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </AppShell>
    );
}