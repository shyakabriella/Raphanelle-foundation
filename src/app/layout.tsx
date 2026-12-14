import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Raphanelle Foundation",
    template: "%s | Raphanelle Foundation",
  },
  description:
    "Advancing inclusive education and community development so every child can learn, participate and thrive with dignity.",
  applicationName: "Raphanelle Foundation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only
            focus:fixed focus:left-4 focus:top-4
            focus:z-[100] focus:rounded-lg
            focus:bg-white focus:p-4"
        >
          Skip to content
        </a>

        <Suspense fallback={<div aria-hidden="true" className="h-[92px] border-b border-slate-100 bg-white md:h-[124px]" />}>
          <Header />
        </Suspense>

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
