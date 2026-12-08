import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY_NAME } from "@/lib/format";
import { CheckoutClient } from "@/components/store/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout Availability (Pre-Launch Preview)",
  description: `Pre-launch checkout status and direct WhatsApp ordering guidance for ${COMPANY_NAME}.`,
};

export default function CheckoutPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/basket" className="hover:underline">
          Basket
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Checkout Status
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Pre-Launch Notice
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Checkout &amp; Order Availability</h1>
      </div>

      <CheckoutClient />
    </div>
  );
}
