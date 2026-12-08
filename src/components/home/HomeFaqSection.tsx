import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, COMPANY_NAME } from "@/lib/format";

const HOME_FAQS = [
  {
    q: "Can I complete a payment or place an automated online order right now?",
    a: `Not yet — the ${COMPANY_NAME} storefront is currently live as a pre-launch UK preview catalogue. You can browse all 35 sample items, inspect guide GBP (£) prices, save favourites to your Wishlist and organise a persistent Basket before messaging us directly on WhatsApp (${BUSINESS_PHONE_DISPLAY}).`,
  },
  {
    q: "Are the GBP prices and products shown final production stock?",
    a: "Items currently marked 'Demo Preview' show representative product specifications and guide Pounds Sterling (£) pricing while final UK supplier batches and merchant accounts are verified.",
  },
  {
    q: "How do I ask about delivery options, returns or launching an order enquiry?",
    a: `Use any WhatsApp button, call us on ${BUSINESS_PHONE_DISPLAY}, or visit our Contact page to send your basket shortlist directly through WhatsApp.`,
  },
];

export function HomeFaqSection() {
  return (
    <section className="wrap pt-14" aria-labelledby="faq-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <span
            className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
            style={{ color: "var(--accent-text)" }}
          >
            Quick Answers
          </span>
          <h2 id="faq-heading" className="text-2xl sm:text-[1.75rem] font-extrabold">
            Common Questions
          </h2>
        </div>

        <Link
          href="/faq"
          className="inline-flex items-center gap-1.5 text-[0.92rem] font-bold hover:underline"
          style={{ color: "var(--navy)" }}
        >
          <span className="dark:text-[#8FB6E8]">Full FAQ</span>
          <ArrowRight className="w-4 h-4 dark:text-[#8FB6E8]" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {HOME_FAQS.map((item) => (
          <details
            key={item.q}
            className="glass-layered rounded-[14px] px-5 py-4 group"
          >
            <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-[1rem]" style={{ color: "var(--ink)" }}>
              <span>{item.q}</span>
              <ChevronDown
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 mb-0 text-[0.92rem] leading-relaxed" style={{ color: "var(--muted)" }}>
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
