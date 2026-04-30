import { books } from "@/data/books";
import type { Book, BookCategory } from "@/lib/types";

export const bookCategories: Array<BookCategory | "All"> = [
  "All",
  "Story",
  "Tech",
  "Science",
];

export function getAllBooks(): Book[] {
  return books;
}

export function getFeaturedBooks(): Book[] {
  return books.slice(0, 4);
}

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function filterBooks({
  search = "",
  category = "All",
}: {
  search?: string;
  category?: string;
}): Book[] {
  const normalizedSearch = search.trim().toLowerCase();

  return books.filter((book) => {
    const matchesSearch = normalizedSearch
      ? book.title.toLowerCase().includes(normalizedSearch)
      : true;
    const matchesCategory =
      category === "All" ? true : book.category === category;

    return matchesSearch && matchesCategory;
  });
}

export const marqueeItems = [
  "New Arrivals: Midnight Archive",
  "Special Discount on Memberships This Week",
  "Featured Shelf: Science Books That Read Like Adventure",
  "Borrow digitally and keep your reading streak alive",
];

export const readerHighlights = [
  {
    title: "Shelf-Smart Discovery",
    description:
      "Search by title, filter by category, and jump from curiosity to checkout without friction.",
  },
  {
    title: "Private Reading Space",
    description:
      "Protected book details, personalized profile info, and session-based borrowing flows keep every account secure.",
  },
  {
    title: "Built To Feel Fast",
    description:
      "Next.js server rendering, Better Auth sessions, and MongoDB-backed actions keep the experience snappy.",
  },
];

export const memberStories = [
  {
    quote:
      "It feels like stepping into a modern reading room instead of opening a generic catalog.",
    name: "Iram",
    role: "Weekend reader",
  },
  {
    quote:
      "The category filters are quick, the interface is calm, and borrowing a title feels genuinely satisfying.",
    name: "Mahin",
    role: "Frontend student",
  },
  {
    quote:
      "I found a science pick, saved it, and updated my profile in less than two minutes. That’s rare.",
    name: "Nafis",
    role: "Curious member",
  },
];
