"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatGbp } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function BasketDrawer() {
  const {
    isBasketOpen,
    closeBasket,
    basketLines,
    basketCount,
    subtotalGbp,
    updateBasketQty,
    removeFromBasket,
  } = useStore();

  useEffect(() => {
    if (!isBasketOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeBasket();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isBasketOpen, closeBasket]);

  if (!isBasketOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Basket"
      className="fixed inset-0 z-[100] flex justify-end"
    >
      <div
        onClick={closeBasket}
        className="fixed inset-0 bg-[#051123]/55 backdrop-blur-sm"
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[420px] max-w-[94vw] h-full glass-frosted border-l flex flex-col justify-between shadow-2xl">
        <div
          className="px-5 py-4 flex items-center justify-between border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[var(--orange)]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold">Your Basket ({basketCount})</h2>
          </div>
          <button
            type="button"
            onClick={closeBasket}
            aria-label="Close basket drawer"
            className="glass-liquid w-10 h-10 rounded-full grid place-items-center cursor-pointer"
            style={{ color: "var(--ink)" }}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-2.5 text-[0.78rem] font-medium border-b" style={{
          background: "rgba(255, 138, 0, 0.10)",
          borderColor: "var(--line)",
          color: "var(--ink)",
        }}>
          Pre-launch demonstration basket — saved locally in your browser. Online card payments are
          not yet enabled.
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {basketLines.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center gap-3">
              <div
                className="w-14 h-14 rounded-2xl grid place-items-center"
                style={{ background: "var(--grey)", color: "var(--navy)" }}
              >
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="font-bold text-base" style={{ color: "var(--ink)" }}>
                Your basket is currently empty
              </p>
              <p className="text-sm max-w-[28ch]" style={{ color: "var(--muted)" }}>
                Browse our seven departments to build a product shortlist or request availability.
              </p>
              <Link
                href="/shop"
                onClick={closeBasket}
                className="q-btn q-btn-primary mt-2 text-sm"
              >
                Explore All Products
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-3.5 m-0 p-0 list-none">
              {basketLines.map(({ product, quantity, lineTotalGbp }) => (
                <li
                  key={product.id}
                  className="glass-layered rounded-[14px] p-3 flex gap-3 items-start"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={closeBasket}
                    className="relative w-16 h-16 rounded-[10px] overflow-hidden shrink-0 border"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeBasket}
                      className="block font-bold text-[0.92rem] leading-snug hover:underline truncate"
                      style={{ color: "var(--ink)" }}
                    >
                      {product.title}
                    </Link>
                    <p className="text-[0.76rem] mt-0.5" style={{ color: "var(--muted)" }}>
                      {product.categoryName} &bull; {formatGbp(product.priceGbp)} each
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div
                        className="inline-flex items-center border rounded-[10px]"
                        style={{ borderColor: "var(--line)", background: "var(--card)" }}
                      >
                        <button
                          type="button"
                          onClick={() => updateBasketQty(product.id, quantity - 1)}
                          aria-label={`Decrease quantity for ${product.title}`}
                          className="w-8 h-8 grid place-items-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-sm font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateBasketQty(product.id, quantity + 1)}
                          aria-label={`Increase quantity for ${product.title}`}
                          className="w-8 h-8 grid place-items-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm" style={{ color: "var(--ink)" }}>
                          {formatGbp(lineTotalGbp)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromBasket(product.id)}
                          aria-label={`Remove ${product.title} from basket`}
                          className="p-1.5 rounded-lg text-[#B42318] hover:bg-[#B42318]/10 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className="p-5 border-t flex flex-col gap-3"
          style={{ borderColor: "var(--line)", background: "var(--card)" }}
        >
          <div className="flex items-center justify-between text-base">
            <span className="font-semibold" style={{ color: "var(--muted)" }}>
              Guide Subtotal (GBP)
            </span>
            <span className="font-extrabold text-xl" style={{ color: "var(--ink)" }}>
              {formatGbp(subtotalGbp)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              href="/basket"
              onClick={closeBasket}
              className="q-btn q-btn-ghost w-full text-sm"
            >
              View Basket
            </Link>
            <Link
              href="/checkout"
              onClick={closeBasket}
              className="q-btn q-btn-primary w-full text-sm"
            >
              Checkout Info
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
