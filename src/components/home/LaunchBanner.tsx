import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
} from "@/lib/format";

export function LaunchBanner() {
  return (
    <section className="wrap pt-14" aria-label="Launch updates and direct WhatsApp enquiries">
      <div className="glass-dark rounded-[22px] p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 items-center">
        <div>
          <span className="inline-block text-[0.74rem] font-bold uppercase tracking-wider text-[#FFA333] mb-2">
            Pre-Launch UK Catalogue &amp; Bulk Enquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight" style={{ color: "#FFFFFF" }}>
            Interested in a product shortlist or UK trade pricing?
          </h2>
          <p className="text-[#C4D4E8] text-sm sm:text-base mt-2.5 mb-0 max-w-[56ch] leading-relaxed">
            While {COMPANY_NAME} finalises payment gateway onboarding, build your basket or
            wishlist locally and reach our team directly by phone or WhatsApp for stock timings and
            launch notifications.
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-col gap-3 lg:items-end justify-start">
          <a
            href={BUSINESS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="q-btn q-btn-primary w-full sm:w-auto lg:min-w-[230px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp {BUSINESS_PHONE_DISPLAY}</span>
          </a>

          <div className="flex flex-wrap gap-2.5 w-full sm:w-auto lg:justify-end">
            <a href={BUSINESS_PHONE_TEL} className="q-btn glass-crystal q-btn-glass-hero text-sm">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Support</span>
            </a>
            <Link href="/contact" className="q-btn glass-crystal q-btn-glass-hero text-sm">
              <span>Contact Form</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
