"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
} from "@/lib/format";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useStore } from "@/components/store/StoreProvider";

export function MobileDrawer() {
  const pathname = usePathname();
  const { isMobileMenuOpen, closeMobileMenu, openBasket, basketCount, wishlistCount } = useStore();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeMobileMenu();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-[100] flex"
    >
      <div
        onClick={closeMobileMenu}
        className="fixed inset-0 bg-[#051123]/55 backdrop-blur-sm"
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[320px] max-w-[86vw] h-full glass-frosted border-r flex flex-col justify-between overflow-y-auto shadow-2xl">
        <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: "var(--line)" }}>
          <BrandLogo variant="header" compact />
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
            className="glass-liquid w-10 h-10 rounded-full grid place-items-center cursor-pointer"
            style={{ color: "var(--ink)" }}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="p-4 flex flex-col gap-1 flex-1" aria-label="Mobile departments">
          <span
            className="px-2 pb-1 text-[0.72rem] font-bold uppercase tracking-wider"
            style={{ color: "var(--muted)" }}
          >
            Departments
          </span>

          <Link
            href="/shop"
            onClick={closeMobileMenu}
            className={`px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem] ${
              pathname === "/shop" ? "bg-[var(--navy)] text-white" : ""
            }`}
          >
            Shop All Products (35)
          </Link>

          {CATEGORIES.map((cat) => {
            const href = `/category/${cat.slug}`;
            return (
              <Link
                key={cat.id}
                href={href}
                onClick={closeMobileMenu}
                className={`px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem] ${
                  pathname === href ? "bg-[var(--navy)] text-white" : ""
                }`}
              >
                {cat.name}
              </Link>
            );
          })}

          <div className="my-2 border-t" style={{ borderColor: "var(--line)" }} />

          <span
            className="px-2 pb-1 text-[0.72rem] font-bold uppercase tracking-wider"
            style={{ color: "var(--muted)" }}
          >
            Storefront &amp; Info
          </span>

          <Link href="/wishlist" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            Wishlist ({wishlistCount})
          </Link>

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              openBasket();
            }}
            className="text-left px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem] cursor-pointer"
          >
            Shopping Basket ({basketCount})
          </button>

          <Link href="/about" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            About Us
          </Link>
          <Link href="/contact" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            Contact
          </Link>
          <Link href="/shipping" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            Shipping &amp; Delivery
          </Link>
          <Link href="/returns" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            Returns Policy
          </Link>
          <Link href="/faq" onClick={closeMobileMenu} className="px-3 py-2.5 rounded-[10px] font-semibold text-[0.94rem]">
            Common Questions (FAQ)
          </Link>
        </nav>

        <div className="p-4 border-t flex flex-col gap-2" style={{ borderColor: "var(--line)", background: "var(--cloud)" }}>
          <a
            href={BUSINESS_PHONE_TEL}
            className="q-btn q-btn-navy w-full text-sm"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call {BUSINESS_PHONE_DISPLAY}</span>
          </a>
          <a
            href={BUSINESS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="q-btn q-btn-primary w-full text-sm"
          >
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
