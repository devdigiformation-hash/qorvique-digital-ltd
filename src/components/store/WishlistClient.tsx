"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";
import { ProductCard } from "@/components/product/ProductCard";

export function WishlistClient() {
  const { wishlistProducts, clearWishlist } = useStore();

  if (wishlistProducts.length === 0) {
    return (
      <div className="glass-layered rounded-[18px] p-10 text-center flex flex-col items-center gap-3">
        <div
          className="w-14 h-14 rounded-2xl grid place-items-center"
          style={{ background: "var(--grey)", color: "var(--navy)" }}
        >
          <Heart className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-extrabold">Your wishlist is empty</h2>
        <p className="text-sm max-w-[38ch] m-0" style={{ color: "var(--muted)" }}>
          Tap the heart button on any QORVIQUE item to bookmark products here. Selections save
          locally in your browser.
        </p>
        <Link href="/shop" className="q-btn q-btn-primary mt-2 text-sm">
          Explore Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 glass-layered rounded-[14px] px-4 py-3">
        <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
          {wishlistProducts.length} saved {wishlistProducts.length === 1 ? "item" : "items"}
        </span>
        <button
          type="button"
          onClick={clearWishlist}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B42318] hover:underline cursor-pointer"
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
          <span>Clear Wishlist</span>
        </button>
      </div>

      <div className="q-p-grid">
        {wishlistProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
