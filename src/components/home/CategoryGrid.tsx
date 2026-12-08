import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

export function CategoryGrid() {
  return (
    <section className="wrap pt-12 sm:pt-14" aria-labelledby="cat-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <span
            className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
            style={{ color: "var(--accent-text)" }}
          >
            Seven Curated Departments
          </span>
          <h2 id="cat-heading" className="text-2xl sm:text-[1.75rem] font-extrabold">
            Shop by Category
          </h2>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-[0.92rem] font-bold hover:underline"
          style={{ color: "var(--navy)" }}
        >
          <span className="dark:text-[#8FB6E8]">Browse all 35 products</span>
          <ArrowRight className="w-4 h-4 dark:text-[#8FB6E8]" aria-hidden="true" />
        </Link>
      </div>

      <div className="q-cat-grid">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/category/${cat.slug}`}
            className={`glass-layered q-cat-card group ${cat.featuredWide ? "wide" : ""}`}
          >
            <div
              className={`relative w-full overflow-hidden bg-[var(--grey)] ${
                cat.featuredWide ? "aspect-[16/9] sm:aspect-[2/1]" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={cat.image}
                alt={cat.imageAlt}
                fill
                sizes={
                  cat.featuredWide
                    ? "(max-width: 760px) 100vw, 50vw"
                    : "(max-width: 760px) 50vw, 25vw"
                }
                className="object-cover"
              />
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <h3 className="text-[1.04rem] font-extrabold" style={{ color: "var(--ink)" }}>
                  {cat.name}
                </h3>
                <p
                  className="text-[0.83rem] mt-1 mb-0 leading-snug"
                  style={{ color: "var(--muted)" }}
                >
                  {cat.tagline}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1 text-[0.84rem] font-bold mt-1"
                style={{ color: "var(--accent-text)" }}
              >
                Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
