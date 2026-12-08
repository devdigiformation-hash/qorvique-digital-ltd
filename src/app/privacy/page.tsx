import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, COMPANY_NAME } from "@/lib/format";

export const metadata: Metadata = {
  title: "Privacy Policy (Pre-Launch)",
  description: `Privacy notice and browser storage disclosure for the ${COMPANY_NAME} preview storefront.`,
};

export default function PrivacyPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Privacy Policy
        </span>
      </nav>

      <div>
        <span className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent-text)" }}>
          Data &amp; Privacy Notice
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Privacy Policy</h1>
      </div>

      <div
        className="rounded-[14px] border p-4 flex items-start gap-3 text-sm"
        style={{ background: "rgba(255, 138, 0, 0.09)", borderColor: "var(--orange)" }}
      >
        <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
        <p className="m-0">
          <strong>Verification Pending:</strong> Data Controller registered postal address and
          dedicated privacy email are pending formal company verification and will be added prior
          to processing any customer orders or accounts.
        </p>
      </div>

      <article className="glass-layered rounded-[18px] p-6 sm:p-8 flex flex-col gap-5 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-lg font-extrabold mb-1.5">1. Preview Storefront Storage</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            This preview storefront operates without user login accounts, third-party advertising
            trackers or server-side checkout databases. Your shopping basket (
            <code>qorvique_basket_v1</code>) and wishlist (<code>qorvique_wishlist_v1</code>) are
            stored exclusively inside your own web browser&apos;s localStorage and never leave your
            device automatically.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold mb-1.5">2. Voluntary Contact Enquiries</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            If you choose to telephone {BUSINESS_PHONE_DISPLAY} or start a WhatsApp chat via
            https://wa.me/447308703571, any details you provide voluntarily will be used solely by{" "}
            {COMPANY_NAME} to respond to your product or launch enquiry.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold mb-1.5">3. Payments &amp; Financial Data</h2>
          <p className="m-0" style={{ color: "var(--muted)" }}>
            This website does not collect, process or store debit card, credit card or bank account
            information.
          </p>
        </section>
      </article>
    </div>
  );
}
