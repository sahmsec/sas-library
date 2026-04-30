import { NextRequest, NextResponse } from "next/server";

import { filterBooks, getFeaturedBooks } from "@/lib/books";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") ?? "";
  const category = request.nextUrl.searchParams.get("category") ?? "All";
  const featured = request.nextUrl.searchParams.get("featured") === "true";

  const data = featured
    ? getFeaturedBooks()
    : filterBooks({
        search,
        category,
      });

  return NextResponse.json(data);
}
