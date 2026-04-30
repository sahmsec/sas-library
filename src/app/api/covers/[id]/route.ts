import { NextResponse } from "next/server";

import { getBookById } from "@/lib/books";

const palette = {
  Story: {
    top: "#bc6b4a",
    bottom: "#f2c9a8",
    accent: "#fff5e9",
  },
  Tech: {
    top: "#17314f",
    bottom: "#9ad1c6",
    accent: "#ecfbf7",
  },
  Science: {
    top: "#0f4c5c",
    bottom: "#f4d7af",
    accent: "#fbf5e5",
  },
} as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const book = getBookById(id);

  if (!book) {
    return new NextResponse("Not found", {
      status: 404,
    });
  }

  const colors = palette[book.category as keyof typeof palette] ?? palette.Tech;
  const titleLines = book.title.match(/.{1,18}(\s|$)/g) ?? [book.title];

  const svg = `
    <svg width="600" height="900" viewBox="0 0 600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cover" x1="80" y1="60" x2="540" y2="840" gradientUnits="userSpaceOnUse">
          <stop stop-color="${colors.top}" />
          <stop offset="1" stop-color="${colors.bottom}" />
        </linearGradient>
      </defs>
      <rect width="600" height="900" rx="44" fill="url(#cover)" />
      <circle cx="480" cy="160" r="120" fill="rgba(255,255,255,0.11)" />
      <circle cx="160" cy="720" r="160" fill="rgba(255,255,255,0.08)" />
      <rect x="62" y="62" width="476" height="776" rx="30" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.24)" />
      <text x="92" y="168" fill="${colors.accent}" font-family="Georgia, serif" font-size="28" letter-spacing="8">E-LIBRARY</text>
      <text x="92" y="240" fill="#ffffff" font-family="Georgia, serif" font-size="62" font-weight="700">
        ${titleLines
          .map(
            (line, index) =>
              `<tspan x="92" dy="${index === 0 ? 0 : 72}">${line.trim()}</tspan>`,
          )
          .join("")}
      </text>
      <text x="92" y="540" fill="${colors.accent}" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="6">
        ${book.category.toUpperCase()}
      </text>
      <path d="M92 590H508" stroke="rgba(255,255,255,0.35)" stroke-width="2" />
      <text x="92" y="660" fill="#ffffff" font-family="Arial, sans-serif" font-size="30">${book.author}</text>
      <text x="92" y="760" fill="${colors.accent}" font-family="Arial, sans-serif" font-size="22" opacity="0.8">
        FIND YOUR NEXT READ
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
