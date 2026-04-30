import type { Metadata } from "next";
import { Toaster } from "sonner";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "E-Library",
    template: "%s | E-Library",
  },
  description:
    "A modern digital library built with Next.js, Better Auth, Tailwind CSS, DaisyUI, and MongoDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-theme="light">
      <body className="min-h-full bg-background text-foreground">
        <div className="page-shell flex min-h-screen flex-col">
          <SiteHeader />
          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
