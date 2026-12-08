import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
} from "@/lib/format";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${COMPANY_NAME}, our seven curated UK retail departments and pre-launch roadmap.`,
};

export default function AboutPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          About Us
        </span>
      </nav>

      <section className="glass-dark rounded-[22px] p-6 sm:p-10 flex flex-col gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#FFA333]">
          British Everyday Living
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ color: "#FFFFFF" }}>
          About {COMPANY_NAME}
        </h1>
        <p className="text-[#DCE7F5] text-base max-w-[65ch] m-0 leading-relaxed">
          {COMPANY_NAME} is building a dependable UK online retail destination focused on clean,
          functional homeware, space-saving storage, office stationery, outdoor accessories and
          practical tech essentials — priced transparently in Pounds Sterling (&pound;).
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="glass-layered rounded-[18px] p-6 flex flex-col gap-4">
          <h2 className="text-xl font-extrabold">Our Seven Core Departments</h2>
          <p className="text-sm m-0 leading-relaxed" style={{ color: "var(--muted)" }}>
            Rather than overwhelming shoppers with cluttered catalogues, our UK range is organised
            around seven everyday pillars:
          </p>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {CATEGORIES.map((cat) => (
              <li
                key={cat.id}
                className="flex items-center justify-between gap-3 py-2 border-b text-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="font-bold hover:underline"
                    style={{ color: "var(--ink)" }}
                  >
                    {cat.name}
                  </Link>
                  <p className="text-xs m-0" style={{ color: "var(--muted)" }}>
                    {cat.tagline}
                  </p>
                </div>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-xs font-bold shrink-0"
                  style={{ color: "var(--accent-text)" }}
                >
                  Browse &rarr;
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-layered rounded-[18px] p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--ok)]" aria-hidden="true" />
            <h2 className="text-xl font-extrabold m-0">Verified Business Disclosure</h2>
          </div>
          <p className="text-sm m-0 leading-relaxed" style={{ color: "var(--muted)" }}>
            To remain fully transparent during our pre-launch preview, we publish only verified
            corporate details. Unverified statutory details are withheld until official
            confirmation prior to live payment processing:
          </p>

          <dl className="m-0 divide-y text-sm" style={{ borderColor: "var(--line)" }}>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Trading Name</dt>
              <dd className="m-0 font-bold" style={{ color: "var(--ink)" }}>{COMPANY_NAME}</dd>
            </div>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Primary Market</dt>
              <dd className="m-0">United Kingdom (GBP &pound;)</dd>
            </div>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Phone / WhatsApp</dt>
              <dd className="m-0">
                <a href={BUSINESS_PHONE_TEL} className="font-bold underline">
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Official Email</dt>
              <dd className="m-0 italic" style={{ color: "var(--muted)" }}>
                Pending verification prior to full launch
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Registered Office</dt>
              <dd className="m-0 italic" style={{ color: "var(--muted)" }}>
                Pending verification prior to full launch
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-[160px_1fr] gap-2">
              <dt className="font-bold" style={{ color: "var(--muted)" }}>Companies House / VAT</dt>
              <dd className="m-0 italic" style={{ color: "var(--muted)" }}>
                Pending verification prior to full launch
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="q-btn q-btn-primary text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Team</span>
            </a>
            <a href={BUSINESS_PHONE_TEL} className="q-btn q-btn-navy text-sm">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
