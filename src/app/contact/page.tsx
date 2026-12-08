import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info, MessageCircle, Phone } from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
} from "@/lib/format";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Reach ${COMPANY_NAME} by phone or WhatsApp on ${BUSINESS_PHONE_DISPLAY}.`,
};

export default function ContactPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Contact
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Direct UK Support
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Contact {COMPANY_NAME}</h1>
        <p className="mt-2 mb-0 text-sm sm:text-base max-w-[62ch]" style={{ color: "var(--muted)" }}>
          Get in touch directly by phone or WhatsApp for pre-launch stock enquiries, trade
          shortlists or assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 items-start">
        <div className="flex flex-col gap-4">
          <div className="glass-dark rounded-[18px] p-6 flex flex-col gap-4">
            <h2 className="text-xl font-extrabold text-white" style={{ color: "#FFFFFF" }}>
              Verified Direct Channels
            </h2>

            <div className="flex flex-col gap-3 text-sm">
              <div className="p-3.5 rounded-[12px] bg-white/10 border border-white/15">
                <span className="block text-xs uppercase tracking-wider text-[#FFA333] font-bold">
                  Phone (Click-to-Call)
                </span>
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="inline-flex items-center gap-2 text-lg font-extrabold text-white mt-1 hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#FFA333]" aria-hidden="true" />
                  <span>{BUSINESS_PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="p-3.5 rounded-[12px] bg-white/10 border border-white/15">
                <span className="block text-xs uppercase tracking-wider text-[#7BD8A4] font-bold">
                  WhatsApp Direct Messaging
                </span>
                <a
                  href={BUSINESS_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-lg font-extrabold text-white mt-1 hover:underline"
                >
                  <MessageCircle className="w-4 h-4 text-[#7BD8A4]" aria-hidden="true" />
                  <span>{BUSINESS_PHONE_DISPLAY}</span>
                </a>
                <p className="text-xs text-[#C4D4E8] mt-1 mb-0">
                  Opens https://wa.me/447308703571 directly.
                </p>
              </div>
            </div>
          </div>

          <div
            className="glass-layered rounded-[16px] p-5 flex items-start gap-3 text-sm"
          >
            <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-extrabold text-sm m-0 mb-1">Pending Corporate Information</h3>
              <p className="m-0 leading-relaxed text-xs sm:text-sm" style={{ color: "var(--muted)" }}>
                Official support email address, UK registered office address, Companies House
                registration number and VAT status will be published here once confirmed by{" "}
                {COMPANY_NAME}.
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
