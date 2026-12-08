"use client";

import Link from "next/link";
import { AlertCircle, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  COMPANY_NAME,
  formatGbp,
} from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function CheckoutClient() {
  const { basketLines, basketCount, subtotalGbp } = useStore();

  const whatsappText =
    basketLines.length > 0
      ? [
          `Hello ${COMPANY_NAME}, I would like launch/order availability for my basket:`,
          ...basketLines.map(
            (l) => `- ${l.product.title} (${l.product.sku}) x ${l.quantity} (${formatGbp(l.lineTotalGbp)})`
          ),
          `Guide Subtotal: ${formatGbp(subtotalGbp)}`,
        ].join("\n")
      : `Hello ${COMPANY_NAME}, when will online checkout go live?`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
      {/* Honest Checkout-Unavailable Notice */}
      <div className="glass-layered rounded-[18px] p-6 sm:p-8 flex flex-col gap-5">
        <div
          className="rounded-[14px] border p-4 flex items-start gap-3"
          style={{
            background: "rgba(255, 138, 0, 0.12)",
            borderColor: "var(--orange)",
          }}
        >
          <AlertCircle
            className="w-6 h-6 shrink-0 text-[var(--accent-text)] mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-extrabold m-0" style={{ color: "var(--ink)" }}>
              Online Payment &amp; Card Checkout Unavailable (Pre-Launch Preview)
            </h2>
            <p className="text-sm mt-1.5 mb-0 leading-relaxed" style={{ color: "var(--ink)" }}>
              {COMPANY_NAME} is currently in storefront preview mode. Payment card processing,
              automated UK courier dispatch, live warehouse stock counts and customer account
              portals are not connected yet, so no payment can be taken on this page.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-base font-extrabold">What you can do right now</h3>
          <ul className="list-disc pl-5 m-0 flex flex-col gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
            <li>
              Keep browsing or adjusting items in your persistent local basket or wishlist.
            </li>
            <li>
              Send your current shortlist directly via WhatsApp to our UK team on{" "}
              <strong style={{ color: "var(--ink)" }}>{BUSINESS_PHONE_DISPLAY}</strong>.
            </li>
            <li>
              Call directly on <strong style={{ color: "var(--ink)" }}>{BUSINESS_PHONE_DISPLAY}</strong>{" "}
              for bulk/wholesale quotes or expected UK launch dates.
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={buildWhatsAppUrl(whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="q-btn q-btn-primary"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire via WhatsApp ({BUSINESS_PHONE_DISPLAY})</span>
          </a>

          <a href={BUSINESS_PHONE_TEL} className="q-btn q-btn-navy">
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call {BUSINESS_PHONE_DISPLAY}</span>
          </a>

          <Link href="/basket" className="q-btn q-btn-ghost">
            Back to Basket
          </Link>
        </div>
      </div>

      {/* Current Basket Snapshot */}
      <aside className="glass-layered rounded-[18px] p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-[var(--orange)]" aria-hidden="true" />
          <h2 className="text-lg font-extrabold m-0">Your Shortlist ({basketCount})</h2>
        </div>

        {basketLines.length === 0 ? (
          <div className="text-sm flex flex-col gap-3" style={{ color: "var(--muted)" }}>
            <p className="m-0">No items are currently saved in your basket.</p>
            <Link href="/shop" className="q-btn q-btn-ghost text-sm w-fit">
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <>
            <ul className="list-none p-0 m-0 divide-y" style={{ borderColor: "var(--line)" }}>
              {basketLines.map(({ product, quantity, lineTotalGbp }) => (
                <li key={product.id} className="py-2.5 flex justify-between gap-3 text-sm">
                  <span className="font-medium" style={{ color: "var(--ink)" }}>
                    {product.title}{" "}
                    <span className="text-xs" style={{ color: "var(--muted)" }}>
                      &times; {quantity}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">{formatGbp(lineTotalGbp)}</span>
                </li>
              ))}
            </ul>

            <div
              className="pt-3 border-t flex items-baseline justify-between"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="text-sm font-bold" style={{ color: "var(--muted)" }}>
                Guide Subtotal (GBP)
              </span>
              <span className="text-xl font-extrabold">{formatGbp(subtotalGbp)}</span>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
