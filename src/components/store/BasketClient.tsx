"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { buildWhatsAppUrl, COMPANY_NAME, formatGbp } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function BasketClient() {
  const {
    basketLines,
    basketCount,
    subtotalGbp,
    updateBasketQty,
    removeFromBasket,
    clearBasket,
  } = useStore();

  if (basketLines.length === 0) {
    return (
      <div className="glass-layered rounded-[18px] p-10 text-center flex flex-col items-center gap-3">
        <div
          className="w-14 h-14 rounded-2xl grid place-items-center"
          style={{ background: "var(--grey)", color: "var(--navy)" }}
        >
          <ShoppingBag className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-extrabold">Your basket is empty</h2>
        <p className="text-sm max-w-[40ch] m-0" style={{ color: "var(--muted)" }}>
          Explore our seven departments and add items to calculate a guide GBP (&pound;) shortlist.
        </p>
        <Link href="/shop" className="q-btn q-btn-primary mt-2 text-sm">
          Shop All Products
        </Link>
      </div>
    );
  }

  const basketSummaryText = [
    `Hello ${COMPANY_NAME}, here is my QORVIQUE basket shortlist:`,
    ...basketLines.map(
      (l) => `- ${l.product.title} (${l.product.sku}) x ${l.quantity} = ${formatGbp(l.lineTotalGbp)}`
    ),
    `Guide Subtotal: ${formatGbp(subtotalGbp)}`,
  ].join("\n");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-6 items-start">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between glass-layered rounded-[14px] px-4 py-3">
          <span className="text-sm font-bold" style={{ color: "var(--ink)" }}>
            {basketCount} {basketCount === 1 ? "item" : "items"} in basket
          </span>
          <button
            type="button"
            onClick={clearBasket}
            className="text-sm font-bold text-[#B42318] hover:underline cursor-pointer"
          >
            Empty Basket
          </button>
        </div>

        <ul className="list-none p-0 m-0 flex flex-col gap-3">
          {basketLines.map(({ product, quantity, lineTotalGbp }) => (
            <li
              key={product.id}
              className="glass-layered rounded-[16px] p-4 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
            >
              <div className="flex items-center gap-4 min-w-0">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative w-20 h-20 rounded-[12px] overflow-hidden shrink-0 border"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={`/category/${product.categorySlug}`}
                    className="text-[0.72rem] font-bold uppercase tracking-wider hover:underline"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {product.categoryName}
                  </Link>
                  <Link
                    href={`/products/${product.slug}`}
                    className="block font-extrabold text-base hover:underline truncate"
                    style={{ color: "var(--ink)" }}
                  >
                    {product.title}
                  </Link>
                  <p className="text-xs mt-0.5 mb-0" style={{ color: "var(--muted)" }}>
                    SKU: {product.sku} &bull; {formatGbp(product.priceGbp)} guide unit price
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <div
                  className="inline-flex items-center border rounded-[10px]"
                  style={{ borderColor: "var(--line)", background: "var(--card)" }}
                >
                  <button
                    type="button"
                    onClick={() => updateBasketQty(product.id, quantity - 1)}
                    aria-label={`Decrease quantity for ${product.title}`}
                    className="w-9 h-9 grid place-items-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="px-3 text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateBasketQty(product.id, quantity + 1)}
                    aria-label={`Increase quantity for ${product.title}`}
                    className="w-9 h-9 grid place-items-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <span
                  className="font-extrabold text-base min-w-[72px] text-right"
                  style={{ color: "var(--ink)" }}
                >
                  {formatGbp(lineTotalGbp)}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromBasket(product.id)}
                  aria-label={`Remove ${product.title}`}
                  className="p-2 rounded-lg text-[#B42318] hover:bg-[#B42318]/10 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Summary Box */}
      <aside className="glass-layered rounded-[18px] p-5 flex flex-col gap-4">
        <h2 className="text-xl font-extrabold">Basket Summary</h2>

        <div
          className="flex flex-col gap-2 text-sm pb-3 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex justify-between">
            <span style={{ color: "var(--muted)" }}>Items ({basketCount})</span>
            <span className="font-bold">{formatGbp(subtotalGbp)}</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: "var(--muted)" }}>UK Delivery Estimate</span>
            <span className="font-semibold">Confirmed at launch</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: "var(--muted)" }}>Online Card Processing</span>
            <span className="font-semibold text-[var(--accent-text)]">Not yet active</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between">
          <span className="font-bold text-base">Guide Total</span>
          <span className="font-extrabold text-2xl">{formatGbp(subtotalGbp)}</span>
        </div>

        <Link href="/checkout" className="q-btn q-btn-primary w-full">
          <span>Checkout Status</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>

        <a
          href={buildWhatsAppUrl(basketSummaryText)}
          target="_blank"
          rel="noopener noreferrer"
          className="q-btn q-btn-navy w-full text-sm"
        >
          <MessageCircle className="w-4 h-4 text-[#7BD8A4]" aria-hidden="true" />
          <span>Send Shortlist on WhatsApp</span>
        </a>
      </aside>
    </div>
  );
}
