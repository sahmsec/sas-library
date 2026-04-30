import Link from "next/link";
import { ArrowRight, BookMarked, Compass, ShieldCheck, Sparkles } from "lucide-react";

import { BookCard } from "@/components/books/book-card";
import { MemberStoriesCarousel } from "@/components/home/member-stories-carousel";
import {
  bookCategories,
  getFeaturedBooks,
  marqueeItems,
  memberStories,
  readerHighlights,
} from "@/lib/books";

export default function Home() {
  const featuredBooks = getFeaturedBooks();

  return (
    <div className="space-y-10 pb-6">
      <section className="hero-panel relative overflow-hidden rounded-[2.5rem] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="absolute -right-8 top-8 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-library-copper/25 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.34em] text-library-sand">
              Seamless, modern, secure
            </span>
            <div className="space-y-4">
              <h1 className="font-display max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
                Find Your Next Read
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
                Explore a thoughtfully curated digital library with private
                borrowing, category-led discovery, and a reading experience that
                feels warm instead of mechanical.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/books"
                className="btn h-14 rounded-full border-none bg-library-copper px-6 text-white shadow-xl shadow-library-copper/30 hover:bg-[#a4572d]"
              >
                Browse Now
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/profile"
                className="btn h-14 rounded-full border border-white/15 bg-white/10 px-6 text-white hover:bg-white/15"
              >
                Visit My Profile
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5">
              <BookMarked className="size-8 text-library-sand" />
              <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/55">
                Catalog
              </p>
              <p className="mt-2 text-3xl font-semibold">12 titles</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5">
              <ShieldCheck className="size-8 text-library-sand" />
              <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/55">
                Security
              </p>
              <p className="mt-2 text-3xl font-semibold">Better Auth</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5">
              <Compass className="size-8 text-library-sand" />
              <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/55">
                Discovery
              </p>
              <p className="mt-2 text-3xl font-semibold">3 categories</p>
            </div>
          </div>
        </div>
      </section>

      <section className="marquee-shell rounded-full border border-library-ink/10 bg-white/85 px-4 py-3 shadow-sm">
        <div className="marquee-track gap-8 text-sm font-semibold uppercase tracking-[0.28em] text-library-ink/70">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="shrink-0">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-library-copper">
              Featured Books
            </p>
            <h2 className="font-display text-4xl font-semibold text-library-ink">
              Four shelf picks readers keep returning to.
            </h2>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-library-ink"
          >
            View the full collection
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} compact />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="library-card rounded-[2.25rem] border border-white/70 p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-library-copper">
            Reading Paths
          </p>
          <h2 className="font-display mt-4 text-4xl font-semibold text-library-ink">
            Filter shelves by the mood or mindset you’re in.
          </h2>
          <div className="mt-8 grid gap-4">
            {bookCategories
              .filter((category) => category !== "All")
              .map((category) => (
                <Link
                  key={category}
                  href={`/books?category=${category}`}
                  className="group flex items-center justify-between rounded-[1.5rem] border border-library-ink/10 bg-white px-5 py-4 transition hover:border-library-copper/40 hover:shadow-lg"
                >
                  <div>
                    <p className="font-display text-2xl font-semibold text-library-ink">
                      {category}
                    </p>
                    <p className="text-sm text-library-ink/65">
                      Explore the latest {category.toLowerCase()} titles.
                    </p>
                  </div>
                  <ArrowRight className="size-5 text-library-copper transition group-hover:translate-x-1" />
                </Link>
              ))}
          </div>
        </div>

        <div className="grid gap-4">
          {readerHighlights.map((item) => (
            <article
              key={item.title}
              className="library-card rounded-[2rem] border border-white/70 p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-library-ink text-white">
                  <Sparkles className="size-5" />
                </span>
                <h3 className="font-display text-3xl font-semibold text-library-ink">
                  {item.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-library-ink/70">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.28em] text-library-copper">
            Member Notes
          </p>
          <h2 className="font-display text-4xl font-semibold text-library-ink">
            A few words from the people already using the shelves.
          </h2>
        </div>
        <MemberStoriesCarousel stories={memberStories} />
      </section>
    </div>
  );
}
