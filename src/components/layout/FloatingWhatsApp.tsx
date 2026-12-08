"use client";

import { BUSINESS_PHONE_DISPLAY, BUSINESS_WHATSAPP_URL } from "@/lib/format";

export function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with QORVIQUE DIGITAL LTD on WhatsApp (${BUSINESS_PHONE_DISPLAY})`}
      className="fixed bottom-5 right-5 z-[40] inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none"
      style={{
        background: "linear-gradient(135deg, #169C46 0%, #0F7B35 100%)",
        boxShadow: "0 10px 26px rgba(15, 123, 53, 0.34), inset 0 1px 0 rgba(255,255,255,0.28)",
        border: "1px solid rgba(255, 255, 255, 0.25)",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.98.58 3.91 1.67 5.56L2 22l4.57-1.65a9.98 9.98 0 0 0 5.47 1.62h.01c5.53 0 10.02-4.49 10.02-10.02S17.57 2 12.04 2Zm5.82 14.23c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.21-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.61.85 2.11.93 2.26.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.48.13.66-.07.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.75-.17 1.45Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
