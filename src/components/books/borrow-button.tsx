"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

type BorrowButtonProps = {
  bookId: string;
  copiesLeft: number;
  alreadyBorrowed: boolean;
};

export function BorrowButton({
  bookId,
  copiesLeft,
  alreadyBorrowed,
}: BorrowButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleBorrow = () => {
    startTransition(async () => {
      const response = await fetch("/api/borrow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookId,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (response.status === 401) {
        toast.info("Please log in to borrow this book.");
        router.push(`/login?redirect=/books/${bookId}`);
        return;
      }

      if (!response.ok) {
        toast.error(payload.error ?? "Borrowing failed.");
        return;
      }

      toast.success(payload.message ?? "Book borrowed successfully.");
      router.refresh();
    });
  };

  const disabled = alreadyBorrowed || copiesLeft < 1 || isPending;

  return (
    <button
      type="button"
      onClick={handleBorrow}
      disabled={disabled}
      className="btn h-13 rounded-full border-none bg-library-copper px-6 text-white hover:bg-[#a4572d] disabled:bg-library-ink/25"
    >
      {alreadyBorrowed
        ? "Already Borrowed"
        : copiesLeft < 1
          ? "Currently Unavailable"
          : "Borrow This Book"}
    </button>
  );
}
