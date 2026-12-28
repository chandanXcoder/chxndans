import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import TabBar from "@/components/TabBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import SiteOnly from "@/components/SiteOnly";
import ScrollProgress from "@/components/ScrollProgress";
import Cursor from "@/components/Cursor";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Chandan — Full-Stack Web & Mobile Developer",
    template: "%s — Chandan",
  },
  description:
    "Full-stack web and mobile app developer and freelancer. I build production-ready products with React, Next.js, Node.js and Flutter.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: "Chandan Verma",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} antialiased`}
      // Browser extensions (e.g. QuillBot) inject attributes on <html> before hydration
      suppressHydrationWarning
    >
      <body>
        <div id="top" />
        {/* usePathname can suspend on unknown dynamic routes (e.g. a 404 slug) */}
        <Suspense>
          <SmoothScroll />
          <SiteOnly>
            <ScrollProgress />
            <Cursor />
            <Navbar />
            <TabBar />
            <WhatsAppButton />
          </SiteOnly>
        </Suspense>
        <div className="grain" aria-hidden />
        <div className="shell">
          <main>{children}</main>
          <Suspense>
            <SiteOnly>
              <Footer />
            </SiteOnly>
          </Suspense>
        </div>
      </body>
    </html>
  );
}
