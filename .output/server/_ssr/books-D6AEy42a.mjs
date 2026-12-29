import { n as __toESM } from "../_runtime.mjs";
import { L as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as supabase } from "./client-DqONn0G3.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-PwNqyxv_.mjs";
import { t as Input } from "./input-uzm9g8Y7.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { B as MapPin, E as Search, It as ChevronRight, Lt as ChevronLeft, R as MessageCircle, ht as Eye, j as Phone, qt as BookOpen, t as X, x as ShoppingBag } from "../_libs/lucide-react.mjs";
import { c as Dialog, f as DialogHeader, l as DialogContent, p as DialogTitle } from "./command-aCykkyjh.mjs";
import { t as AppShell } from "./app-shell-v2DOl0NC.mjs";
import { n as CardContent, t as Card } from "./card-C5Nmk_bj.mjs";
import { t as SignedImage } from "./signed-image-C7rpKRh5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/books-D6AEy42a.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BooksPage() {
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("All");
	const [selectedBook, setSelectedBook] = (0, import_react.useState)(null);
	const [imageIndex, setImageIndex] = (0, import_react.useState)(0);
	const booksQuery = useQuery({
		queryKey: ["books-marketplace"],
		queryFn: async () => {
			const { data, error } = await supabase.from("marketplace_items").select(`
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
        `).eq("status", "available").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const books = booksQuery.data ?? [];
	const categories = (0, import_react.useMemo)(() => {
		const values = books.map((book) => book.category?.trim()).filter((value) => Boolean(value));
		return ["All", ...Array.from(new Set(values))];
	}, [books]);
	const filteredBooks = (0, import_react.useMemo)(() => {
		const term = search.trim().toLowerCase();
		return books.filter((book) => {
			if (!(selectedCategory === "All" || book.category?.toLowerCase() === selectedCategory.toLowerCase())) return false;
			if (!term) return true;
			return book.title?.toLowerCase().includes(term) || book.description?.toLowerCase().includes(term) || book.category?.toLowerCase().includes(term) || book.condition?.toLowerCase().includes(term) || book.address?.toLowerCase().includes(term);
		});
	}, [
		books,
		search,
		selectedCategory
	]);
	function openBook(book) {
		setSelectedBook(book);
		setImageIndex(0);
	}
	function closeBook() {
		setSelectedBook(null);
		setImageIndex(0);
	}
	function previousImage() {
		if (!selectedBook?.images?.length) return;
		setImageIndex((current) => current === 0 ? selectedBook.images.length - 1 : current - 1);
	}
	function nextImage() {
		if (!selectedBook?.images?.length) return;
		setImageIndex((current) => current === selectedBook.images.length - 1 ? 0 : current + 1);
	}
	function contactSeller() {
		if (!selectedBook?.contact) {
			alert("The seller has not provided a WhatsApp number.");
			return;
		}
		let phone = selectedBook.contact.trim().replace(/\D/g, "");
		if (phone.length === 10) phone = `91${phone}`;
		else if (phone.length === 11 && phone.startsWith("0")) phone = `91${phone.substring(1)}`;
		else if (phone.length === 12 && phone.startsWith("91")) {} else {
			alert("Invalid WhatsApp number. Please enter a valid 10-digit Indian WhatsApp number.");
			return;
		}
		const message = encodeURIComponent(`Hi, I'm interested in your book "${selectedBook.title}" listed on CampOne. Is it still available?`);
		const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
		window.open(whatsappUrl, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Books",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto p-6 md:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-semibold",
							children: "Books"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: "Buy and discover books listed by students across CampOne."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" }),
							filteredBooks.length,
							" ",
							filteredBooks.length === 1 ? "book" : "books",
							" available"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search books, subjects, categories...",
							className: "pl-9 pr-9"
						}),
						search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSearch(""),
							className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})
					]
				}),
				categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto pb-1",
					children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						variant: selectedCategory === category ? "default" : "outline",
						onClick: () => setSelectedCategory(category),
						className: "whitespace-nowrap",
						children: category
					}, category))
				}),
				booksQuery.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-10 text-center text-muted-foreground",
					children: "Loading books..."
				}) }),
				booksQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-10 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-destructive",
						children: "Unable to load books."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground mt-2",
						children: booksQuery.error instanceof Error ? booksQuery.error.message : "Something went wrong."
					})]
				}) }),
				!booksQuery.isLoading && !booksQuery.isError && filteredBooks.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-10 w-10 mx-auto text-muted-foreground mb-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: "No books found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: "Try a different search or category."
						})
					]
				}) }),
				!booksQuery.isLoading && !booksQuery.isError && filteredBooks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
					children: filteredBooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "overflow-hidden group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full h-52 bg-secondary overflow-hidden",
							children: book.images?.length > 0 && book.images[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
								bucket: "marketplace-images",
								path: book.images[0],
								className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-12 w-12 text-muted-foreground" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display font-semibold line-clamp-2",
										children: book.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display font-semibold text-primary whitespace-nowrap",
										children: ["₹", Number(book.price).toLocaleString("en-IN")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 mt-3",
									children: [book.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-1 rounded-full bg-secondary text-xs",
										children: book.category
									}), book.condition && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-1 rounded-full bg-secondary text-xs",
										children: book.condition
									})]
								}),
								book.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2 mt-3 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-2",
										children: book.address
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									className: "w-full mt-4",
									variant: "outline",
									onClick: () => openBook(book),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4 mr-2" }), "View Book"]
								})
							]
						})]
					}, book.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!selectedBook,
			onOpenChange: (open) => {
				if (!open) closeBook();
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				className: "max-w-3xl max-h-[90vh] overflow-y-auto",
				children: selectedBook && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-xl",
					children: selectedBook.title
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-72 md:h-96 rounded-lg overflow-hidden bg-secondary",
							children: [selectedBook.images?.length > 0 && selectedBook.images[imageIndex] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
								bucket: "marketplace-images",
								path: selectedBook.images[imageIndex],
								className: "w-full h-full object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-16 w-16 text-muted-foreground" })
							}), selectedBook.images?.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: previousImage,
									className: "absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow hover:bg-background",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: nextImage,
									className: "absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow hover:bg-background",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-xs",
									children: [
										imageIndex + 1,
										" /",
										" ",
										selectedBook.images.length
									]
								})
							] })]
						}),
						selectedBook.images?.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 overflow-x-auto",
							children: selectedBook.images.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setImageIndex(index),
								className: `h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 ${imageIndex === index ? "border-primary" : "border-transparent"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedImage, {
									bucket: "marketplace-images",
									path: image,
									className: "h-full w-full object-cover"
								})
							}, `${image}-${index}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b pb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Price"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-2xl font-semibold text-primary",
								children: ["₹", Number(selectedBook.price).toLocaleString("en-IN")]
							})]
						}),
						selectedBook.category && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: selectedBook.category
							})]
						}),
						selectedBook.condition && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Condition"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: selectedBook.condition
							})]
						}),
						selectedBook.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium mb-1",
							children: "Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground whitespace-pre-wrap",
							children: selectedBook.description
						})] }),
						selectedBook.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-secondary/50 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-sm font-medium mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), "Pickup Address"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: selectedBook.address
							})]
						}),
						selectedBook.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-secondary/50 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-sm font-medium mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), "Seller Contact"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: selectedBook.contact
							})]
						}),
						selectedBook.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							className: "w-full",
							onClick: contactSeller,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), "Contact Seller on WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "w-full",
							variant: "outline",
							onClick: closeBook,
							children: "Close"
						})
					]
				})] })
			})
		})]
	});
}
//#endregion
export { BooksPage as component };
