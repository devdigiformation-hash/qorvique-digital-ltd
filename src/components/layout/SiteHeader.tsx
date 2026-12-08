"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Phone, ShoppingBag } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
} from "@/lib/format";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SearchBox } from "@/components/layout/SearchBox";
import { useStore } from "@/components/store/StoreProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { basketCount, wishlistCount, openBasket, openMobileMenu } = useStore();

  return (
    <header className="sticky top-0 z-50 glass-frosted border-b">
      {/* Top UK announcement & direct phone/WhatsApp utility bar */}
      <div className="q-strip">
        <div className="wrap py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#FF8A00]"
              aria-hidden="true"
            />
            <span>
              {COMPANY_NAME} &bull; UK Storefront Preview &bull; Prices in GBP (&pound;)
            </span>
          </div>
          <div className="flex items-center gap-4 text-[0.8rem]">
            <a
              href={BUSINESS_PHONE_TEL}
              className="inline-flex items-center gap-1.5"
              aria-label={`Call ${COMPANY_NAME} on ${BUSINESS_PHONE_DISPLAY}`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_PHONE_DISPLAY}</span>
            </a>
            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block"
            >
              WhatsApp Support
            </a>
            <Link href="/about" className="hidden md:inline-block">
              About Us
            </Link>
            <Link href="/contact" className="hidden sm:inline-block">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main header row: burger + logo + search + wishlist + basket */}
      <div className="wrap py-3 flex items-center justify-between gap-3 md:gap-5">
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="q-burger hidden items-center justify-center w-11 h-11 rounded-[12px] border cursor-pointer"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
          <BrandLogo variant="header" />
        </div>

        <SearchBox idPrefix="desktop" className="hidden md:block flex-1 max-w-[560px]" />

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="inline-flex items-center gap-2 rounded-[12px] px-3 py-2 border font-semibold text-[0.9rem] min-h-[44px] transition-colors hover:border-[var(--navy)]"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          >
            <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden lg:inline">Wishlist</span>
            <span
              className="inline-grid place-items-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[0.74rem] font-bold"
              style={{ background: "var(--orange)", color: "#0B2545" }}
            >
              {wishlistCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={openBasket}
            aria-label={`Open shopping basket (${basketCount} items)`}
            className="inline-flex items-center gap-2 rounded-[12px] px-3 py-2 border font-semibold text-[0.9rem] min-h-[44px] cursor-pointer transition-colors hover:border-[var(--navy)]"
            style={{
              background: "var(--card)",
              borderColor: "var(--line)",
              color: "var(--ink)",
            }}
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden lg:inline">Basket</span>
            <span
              className="inline-grid place-items-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[0.74rem] font-bold"
              style={{ background: "var(--orange)", color: "#0B2545" }}
            >
              {basketCount}
            </span>
          </button>
        </div>
      </div>

      {/* Full-width mobile search row */}
      <div className="wrap pb-3 md:hidden">
        <SearchBox idPrefix="mobile" />
      </div>

      {/* Seven-department horizontal desktop navigation bar */}
      <nav
        aria-label="Primary departments"
        className="q-desktop-nav border-t"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="wrap py-2 flex items-center justify-between gap-1 overflow-x-auto">
          <Link
            href="/shop"
            className={`px-2.5 py-1.5 rounded-[10px] text-[0.84rem] font-semibold whitespace-nowrap transition-colors ${
              pathname === "/shop"
                ? "bg-[var(--navy)] text-white"
                : "hover:bg-[var(--grey)] text-[var(--ink)]"
            }`}
          >
            Shop All
          </Link>

          {CATEGORIES.map((cat) => {
            const href = `/category/${cat.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`px-2.5 py-1.5 rounded-[10px] text-[0.84rem] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[var(--navy)] text-white"
                    : "hover:bg-[var(--grey)] text-[var(--ink)]"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
