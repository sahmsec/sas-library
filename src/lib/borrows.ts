import { randomUUID } from "node:crypto";

import type { AuthSession } from "@/lib/auth";
import { getBookById } from "@/lib/books";
import { getCollection } from "@/lib/mongodb";
import type { ActiveBorrow, Book } from "@/lib/types";

type BorrowDocument = ActiveBorrow;

function getBorrowCollection() {
  return getCollection<BorrowDocument>("borrows");
}

export async function countActiveBorrows(bookId: string) {
  return getBorrowCollection().countDocuments({
    bookId,
  });
}

export async function getAvailableCopies(bookId: string) {
  const book = getBookById(bookId);

  if (!book) {
    return 0;
  }

  const borrowedCount = await countActiveBorrows(bookId);
  return Math.max(0, book.available_quantity - borrowedCount);
}

export async function hasActiveBorrow(userId: string, bookId: string) {
  const record = await getBorrowCollection().findOne({
    userId,
    bookId,
  });

  return Boolean(record);
}

export async function borrowBook({
  bookId,
  user,
}: {
  bookId: string;
  user: AuthSession["user"];
}) {
  const book = getBookById(bookId);

  if (!book) {
    return {
      ok: false as const,
      status: 404,
      error: "That book could not be found.",
    };
  }

  const alreadyBorrowed = await hasActiveBorrow(user.id, bookId);

  if (alreadyBorrowed) {
    return {
      ok: false as const,
      status: 409,
      error: "You already borrowed this title.",
    };
  }

  const availableCopies = await getAvailableCopies(bookId);

  if (availableCopies < 1) {
    return {
      ok: false as const,
      status: 409,
      error: "This title is currently unavailable.",
    };
  }

  await getBorrowCollection().insertOne({
    id: randomUUID(),
    bookId,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    borrowedAt: new Date(),
  });

  return {
    ok: true as const,
    title: book.title,
    availableCopies: availableCopies - 1,
  };
}

export async function getBorrowedBooksForUser(userId: string) {
  const records = await getBorrowCollection()
    .find({
      userId,
    })
    .sort({
      borrowedAt: -1,
    })
    .toArray();

  return records
    .map((record) => {
      const book = getBookById(record.bookId);

      if (!book) {
        return null;
      }

      return {
        ...record,
        book,
      };
    })
    .filter(Boolean) as Array<BorrowDocument & { book: Book }>;
}
