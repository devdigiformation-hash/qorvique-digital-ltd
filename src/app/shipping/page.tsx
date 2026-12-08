import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info, Truck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, COMPANY_NAME } from "@/lib/format";

export const metadata: Metadata = {
  title: "Delivery & Shipping Policy (Draft)",
  description: `Pre-launch UK delivery & shipping framework for ${COMPANY_NAME}.`,
};

export default function ShippingPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Delivery &amp; Shipping
        </span>
      </nav>

      <div>
        <span className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent-text)" }}>
          Pre-Launch Draft Policy
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Delivery &amp; Shipping</h1>
      </div>

      <div
        className="rounded-[14px] border p-4 flex items-start gap-3 text-sm"
        style={{ background: "rgba(255, 138, 0, 0.09)", borderColor: "var(--orange)" }}
      >
        <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
        <p className="m-0">
          <strong>Pre-Launch Notice:</strong> Carrier contracts, exact dispatch cut-offs and final
          UK postage tiers will be confirmed prior to opening live online payments.
        </p>
      </div>

      <article className="glass-layered rounded-[18px] p-6 sm:p-8 flex flex-col gap-5 text-sm sm:text-base leading-relaxed">
        <div className="flex items-center gap-2.5">
          <Truck className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
          <h2 className="text-xl font-extrabold m-0">Planned UK Mainland Service Tiers</h2>
        </div>

        <p className="m-0" style={{ color: "var(--muted)" }}>
          Upon full launch, {COMPANY_NAME} intends to dispatch across England, Wales, Scotland
          and Northern Ireland using tracked UK parcel carriers, billed transparently in GBP
          (&pound;) at checkout before you pay.
        </p>

        <ul className="list-disc pl-5 m-0 flex flex-col gap-2" style={{ color: "var(--muted)" }}>
          <li>Standard Tracked UK Delivery: targeted at 2&ndash;4 working days from dispatch.</li>
          <li>Express Tracked UK Delivery: targeted at 1&ndash;2 working days on eligible orders.</li>
          <li>Order Confirmation &amp; Tracking: provided once full order backend &amp; email notifications go live.</li>
        </ul>

        <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
          For bulk consignment questions ahead of launch, contact {BUSINESS_PHONE_DISPLAY} on
          WhatsApp or visit our{" "}
          <Link href="/contact" className="font-bold underline" style={{ color: "var(--ink)" }}>
            Contact page
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
