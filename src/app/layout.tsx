import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { COMPANY_NAME } from "@/lib/format";
import { StoreProvider } from "@/components/store/StoreProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { BasketDrawer } from "@/components/layout/BasketDrawer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Toast } from "@/components/ui/Toast";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "500 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const envSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(envSiteUrl),
  title: {
    default: `${COMPANY_NAME} — Modern UK Homeware, Storage, Office & Electronics`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description:
    "Explore practical everyday UK essentials across Home & Kitchen, Organisation & Storage, Household, Garden & Outdoor, Office & Stationery, Electronics and Personal Carry by QORVIQUE DIGITAL LTD.",
  keywords: [
    "QORVIQUE DIGITAL LTD",
    "UK homeware",
    "storage boxes UK",
    "kitchen utensils GBP",
    "office stationery UK",
    "everyday lifestyle store UK",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: COMPANY_NAME,
    title: `${COMPANY_NAME} — Everyday UK Essentials in GBP (£)`,
    description:
      "Seven curated departments designed for modern British homes, desks and gardens.",
    images: [
      {
        url: "/images/hero/hero-og.jpg",
        width: 1200,
        height: 630,
        alt: `${COMPANY_NAME} UK Homeware Showcase`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_NAME} — UK Retail Preview`,
    description:
      "Practical homeware, storage, office & electronics curated for everyday UK living.",
    images: ["/images/hero/hero-og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    telephone: "+44 7308703571",
    areaServed: "GB",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+44 7308703571",
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: "English",
    },
  };

  return (
    <html
      lang="en-GB"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <StoreProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SiteHeader />
          <MobileDrawer />
          <BasketDrawer />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingWhatsApp />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
