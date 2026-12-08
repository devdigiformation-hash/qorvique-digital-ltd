import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductShelfProps {
  id: string;
  kicker: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  products: Product[];
}

export function ProductShelf({
  id,
  kicker,
  title,
  ctaLabel,
  ctaHref,
  products,
}: ProductShelfProps) {
  return (
    <section className="wrap pt-12 sm:pt-14" aria-labelledby={id}>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <span
            className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
            style={{ color: "var(--accent-text)" }}
          >
            {kicker}
          </span>
          <h2 id={id} className="text-2xl sm:text-[1.75rem] font-extrabold">
            {title}
          </h2>
        </div>

        <Link
          href={ctaHref}
          className="inline-flex items-center gap-1.5 text-[0.92rem] font-bold hover:underline"
          style={{ color: "var(--navy)" }}
        >
          <span className="dark:text-[#8FB6E8]">{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 dark:text-[#8FB6E8]" aria-hidden="true" />
        </Link>
      </div>

      <div className="q-p-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
