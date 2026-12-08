import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY_NAME } from "@/lib/format";
import { BasketClient } from "@/components/store/BasketClient";

export const metadata: Metadata = {
  title: "Shopping Basket",
  description: `Review your saved basket items and guide GBP total at ${COMPANY_NAME}.`,
};

export default function BasketPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Shopping Basket
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Persistent Local Basket
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Shopping Basket</h1>
        <p className="mt-2 mb-0 text-sm sm:text-base max-w-[65ch]" style={{ color: "var(--muted)" }}>
          Review quantities and demonstration Pounds Sterling (&pound;) subtotals saved locally in
          your browser.
        </p>
      </div>

      <BasketClient />
    </div>
  );
}
