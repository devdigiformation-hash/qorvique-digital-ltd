import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_WHATSAPP_URL, COMPANY_NAME } from "@/lib/format";

export const metadata: Metadata = {
  title: "Common Questions (FAQ)",
  description: `Frequently asked questions about browsing, demonstration GBP pricing and enquiries at ${COMPANY_NAME}.`,
};

const FAQS = [
  {
    q: "Is QORVIQUE DIGITAL LTD accepting online payments yet?",
    a: `No — online checkout and payment card processing are currently offline while ${COMPANY_NAME} prepares payment gateway integration and supplier verification. Any attempt to reach Checkout presents a clear Pre-Launch Unavailable status without charging cards.`,
  },
  {
    q: "Are the GBP (£) prices and product items final production stock?",
    a: "Products marked 'Demo Preview' present representative specifications and realistic demonstration GBP guide prices until final batch stock and merchant onboarding are completed.",
  },
  {
    q: "How do the Shopping Basket and Wishlist save my items?",
    a: "Both Wishlist and Basket state are persisted in your own browser storage (localStorage) so your items, quantities and calculated GBP guide subtotal remain intact between visits and page reloads.",
  },
  {
    q: "Which regions does QORVIQUE DIGITAL LTD serve?",
    a: `Our planned primary market is the United Kingdom with pricing and measurements tailored to UK homes and British English standards.`,
  },
  {
    q: "Where are the company email, registered office and registration numbers?",
    a: "We intentionally omit unverified corporate email addresses, registered office postcodes, Companies House numbers and VAT numbers until formally verified prior to full store launch.",
  },
  {
    q: "How can I contact the team directly today?",
    a: `You can call or message ${BUSINESS_PHONE_DISPLAY} directly via WhatsApp using the floating WhatsApp button or any Contact button across the site.`,
  },
];

export default function FaqPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          FAQ
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Help &amp; Guidance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Common Questions</h1>
      </div>

      <div className="flex flex-col gap-3">
        {FAQS.map((item) => (
          <details key={item.q} className="glass-layered rounded-[14px] px-5 py-4 group" open>
            <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-base">
              <span>{item.q}</span>
              <ChevronDown
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 mb-0 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="glass-layered rounded-[16px] p-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm m-0 font-medium">Still have a question for our team?</p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={BUSINESS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="q-btn q-btn-primary text-sm"
          >
            WhatsApp Support
          </a>
          <Link href="/contact" className="q-btn q-btn-ghost text-sm">
            Contact Page
          </Link>
        </div>
      </div>
    </div>
  );
}
