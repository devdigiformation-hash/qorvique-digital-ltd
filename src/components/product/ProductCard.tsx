"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/catalog";
import { formatGbp } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToBasket, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);

  return (
    <article className="q-p-card">
      <div className="q-img-wrap relative aspect-square overflow-hidden bg-[var(--cloud)]">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.title}`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 760px) 50vw, (max-width: 1080px) 33vw, 25vw"
            priority={priority}
            className="object-cover"
          />
        </Link>

        <span
          className="glass-liquid pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[0.68rem] font-bold tracking-wide"
          style={{ color: "var(--ink)" }}
        >
          {product.badge}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={
            saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`
          }
          className="glass-liquid absolute top-2.5 right-2.5 w-9 h-9 rounded-full grid place-items-center cursor-pointer"
          style={{
            color: saved ? "#B42318" : "var(--ink)",
          }}
        >
          <Heart
            className="w-4 h-4"
            fill={saved ? "#B42318" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <Link
            href={`/category/${product.categorySlug}`}
            className="inline-block text-[0.71rem] font-bold uppercase tracking-wider hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            {product.categoryName}
          </Link>

          <h3 className="mt-1 text-[0.98rem] sm:text-[1.02rem] font-bold leading-snug">
            <Link
              href={`/products/${product.slug}`}
              className="hover:underline"
              style={{ color: "var(--ink)" }}
            >
              {product.title}
            </Link>
          </h3>

          <p
            className="mt-1.5 text-[0.83rem] leading-relaxed line-clamp-2 mb-0"
            style={{ color: "var(--muted)" }}
          >
            {product.shortDesc}
          </p>
        </div>

        <div
          className="pt-2.5 border-t flex items-center justify-between gap-2 flex-wrap"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="leading-tight">
            <span
              className="block text-[1.06rem] font-extrabold"
              style={{ color: "var(--ink)" }}
            >
              {formatGbp(product.priceGbp)}
            </span>
            <span className="block text-[0.68rem]" style={{ color: "var(--muted)" }}>
              Guide GBP
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToBasket(product.id, 1, false)}
            className="q-btn q-btn-primary !px-3.5 !py-2 !min-h-[38px] !text-[0.82rem] max-[430px]:w-full"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add to Basket</span>
          </button>
        </div>
      </div>
    </article>
  );
}
