import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY_NAME } from "@/lib/format";
import { WishlistClient } from "@/components/store/WishlistClient";

export const metadata: Metadata = {
  title: "Saved Wishlist",
  description: `View and manage your saved wishlist items from ${COMPANY_NAME}.`,
};

export default function WishlistPage() {
  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          Wishlist
        </span>
      </nav>

      <div>
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Personal Shortlist
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Your Saved Wishlist</h1>
        <p className="mt-2 mb-0 text-sm sm:text-base max-w-[60ch]" style={{ color: "var(--muted)" }}>
          Items saved locally in your browser so you can compare GBP guide prices and move
          favourites straight to your basket.
        </p>
      </div>

      <WishlistClient />
    </div>
  );
}
