"use client";

import { useState } from "react";
import { Heart, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/catalog";
import { buildWhatsAppUrl, COMPANY_NAME, formatGbp } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function ProductDetailActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addToBasket, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);

  const lineTotal = Math.round(product.priceGbp * qty * 100) / 100;
  const whatsappEnquiryHref = buildWhatsAppUrl(
    `Hello ${COMPANY_NAME}, I would like to ask about "${product.title}" (SKU: ${product.sku}, guide price ${formatGbp(product.priceGbp)} x ${qty}).`
  );

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center gap-3">
        {/* Quantity stepper */}
        <div
          className="inline-flex items-center border rounded-[12px] min-h-[46px]"
          style={{ borderColor: "var(--line)", background: "var(--card)" }}
        >
          <button
            type="button"
            onClick={() => setQty((n) => Math.max(1, n - 1))}
            aria-label="Decrease quantity"
            className="w-11 h-11 grid place-items-center cursor-pointer"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <span
            className="px-4 font-extrabold text-base min-w-[38px] text-center"
            aria-label={`Quantity ${qty}`}
          >
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((n) => Math.min(99, n + 1))}
            aria-label="Increase quantity"
            className="w-11 h-11 grid place-items-center cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToBasket(product.id, qty, true)}
          className="q-btn q-btn-primary flex-1 min-w-[200px]"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Add to Basket &mdash; {formatGbp(lineTotal)}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          className="q-btn q-btn-ghost"
        >
          <Heart
            className="w-4 h-4"
            fill={saved ? "#B42318" : "none"}
            color={saved ? "#B42318" : "currentColor"}
            aria-hidden="true"
          />
          <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
        </button>
      </div>

      <a
        href={whatsappEnquiryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="q-btn q-btn-navy w-full"
      >
        <MessageCircle className="w-4 h-4 text-[#7BD8A4]" aria-hidden="true" />
        <span>Ask Availability via WhatsApp ({product.sku})</span>
      </a>
    </div>
  );
}
