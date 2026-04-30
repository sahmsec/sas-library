# E-Library

A seamless and modern digital library experience built with Next.js, Better Auth, Tailwind CSS, DaisyUI, and MongoDB. Readers can browse a curated catalog, filter by category, view protected book details, borrow titles digitally, and manage their profile from a secure interface.

## Live URL

Deployment is prepared for Vercel, but a public production URL is still pending because Google OAuth credentials have not been added in this environment yet.

## Purpose

This project digitizes the traditional library experience without losing the warmth of discovery. It focuses on clean browsing, secure authentication, and a responsive UI that works well on mobile, tablet, and desktop.

## Key Features

- Responsive custom layout with a branded navbar, conditional auth actions, and a contact-focused footer
- Home page with a hero banner, animated marquee, featured books, reading-path highlights, and a Swiper-powered member stories section
- Searchable All Books page with a functional category sidebar for `Story`, `Tech`, and `Science`
- Private book details page with live availability, borrow protection, and session-aware borrow actions
- Better Auth setup with email/password login, Google social login wiring, protected profile routes, and profile update support
- MongoDB-backed borrow tracking for user shelves and available copy counts
- Local API routes for auth, books, borrow actions, and generated SVG book covers
- Environment-variable driven configuration through `.env.example`

## npm Packages Used

- `next`
- `react`
- `react-dom`
- `tailwindcss`
- `daisyui`
- `better-auth`
- `@better-auth/mongo-adapter`
- `mongodb`
- `swiper`
- `sonner`
- `lucide-react`
- `@fontsource/manrope`
- `@fontsource/playfair-display`

## Environment Variables

Create a `.env.local` file using the values from `.env.example`.

```env
MONGODB_URI=
AUTH_DB_URI=
MONGODB_DB_NAME=
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=false
```

## Local Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Verification

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Deployment Note

The codebase is ready for Vercel deployment and route reloads work natively because this is a Next.js App Router application. To publish it fully, add the MongoDB, Better Auth, and Google OAuth environment variables in Vercel first, then deploy. The app accepts either `MONGODB_URI` or `AUTH_DB_URI` for the Mongo connection string.
