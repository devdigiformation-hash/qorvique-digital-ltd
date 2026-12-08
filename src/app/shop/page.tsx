import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY_NAME } from "@/lib/format";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All Products (GBP)",
  description: `Browse all 35 demonstration products across seven UK departments from ${COMPANY_NAME}.`,
};

export default function ShopPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Shop All Products
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Complete UK Catalogue Preview
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Shop All Departments</h1>
        <p className="mt-2 mb-0 text-sm sm:text-base max-w-[65ch]" style={{ color: "var(--muted)" }}>
          Explore all seven departments from {COMPANY_NAME}. All GBP (&pound;) pricing shown on
          this preview represents demonstration guide values prior to full payment onboarding.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="glass-layered rounded-[16px] p-8 text-sm" style={{ color: "var(--muted)" }}>
            Loading UK catalogue filters&hellip;
          </div>
        }
      >
        <ShopCatalogClient />
      </Suspense>
    </div>
  );
}
