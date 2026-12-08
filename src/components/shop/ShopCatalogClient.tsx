"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  filterAndSortProducts,
  PRODUCTS,
  type SortOption,
} from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";

const VALID_SORTS: SortOption[] = [
  "featured",
  "price-asc",
  "price-desc",
  "name-asc",
  "name-desc",
  "newest",
];

interface ShopCatalogClientProps {
  lockedCategorySlug?: string;
}

export function ShopCatalogClient({ lockedCategorySlug }: ShopCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCat = searchParams.get("cat") || "all";
  const urlQ = searchParams.get("q") || "";
  const urlSortRaw = searchParams.get("sort") || "featured";
  const sort: SortOption = VALID_SORTS.includes(urlSortRaw as SortOption)
    ? (urlSortRaw as SortOption)
    : "featured";

  const activeCategory = lockedCategorySlug || urlCat;

  const filtered = useMemo(
    () =>
      filterAndSortProducts({
        categorySlug: activeCategory,
        query: urlQ,
        sort,
      }),
    [activeCategory, urlQ, sort]
  );

  function updateQuery(next: { cat?: string; q?: string; sort?: SortOption }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.cat !== undefined) {
      if (!next.cat || next.cat === "all") params.delete("cat");
      else params.set("cat", next.cat);
    }
    if (next.q !== undefined) {
      if (!next.q.trim()) params.delete("q");
      else params.set("q", next.q.trim());
    }
    if (next.sort !== undefined) {
      if (next.sort === "featured") params.delete("sort");
      else params.set("sort", next.sort);
    }
    const qs = params.toString();
    const basePath = lockedCategorySlug ? `/category/${lockedCategorySlug}` : "/shop";
    router.replace(qs ? `${basePath}?${qs}` : basePath, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Controls Bar */}
      <div className="glass-layered rounded-[16px] p-4 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Quick filter input */}
          <div className="relative flex-1 min-w-[230px]">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--muted)" }}
              aria-hidden="true"
            />
            <label htmlFor="catalog-filter-input" className="sr-only">
              Filter products by keyword or SKU
            </label>
            <input
              id="catalog-filter-input"
              type="search"
              value={urlQ}
              onChange={(e) => updateQuery({ q: e.target.value })}
              placeholder="Filter current catalogue by product, category or SKU..."
              className="w-full rounded-[10px] border pl-9 pr-8 py-2 text-sm outline-none focus:border-[var(--orange)]"
              style={{
                background: "var(--card)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            />
            {urlQ && (
              <button
                type="button"
                onClick={() => updateQuery({ q: "" })}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer"
                style={{ color: "var(--muted)" }}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="w-4 h-4 shrink-0"
              style={{ color: "var(--muted)" }}
              aria-hidden="true"
            />
            <label
              htmlFor="catalog-sort"
              className="text-sm font-semibold whitespace-nowrap"
              style={{ color: "var(--muted)" }}
            >
              Sort:
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => updateQuery({ sort: e.target.value as SortOption })}
              className="rounded-[10px] border px-3 py-2 text-sm font-semibold outline-none cursor-pointer focus:border-[var(--orange)]"
              style={{
                background: "var(--card)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High (&pound;)</option>
              <option value="price-desc">Price: High to Low (&pound;)</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="newest">Newest Preview</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills (shown on /shop) */}
        {!lockedCategorySlug && (
          <div
            role="group"
            aria-label="Filter by department"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => updateQuery({ cat: "all" })}
              aria-pressed={activeCategory === "all"}
              className={`px-3.5 py-1.5 rounded-full text-[0.82rem] font-bold border cursor-pointer transition-colors ${
                activeCategory === "all"
                  ? "bg-[var(--navy)] text-white border-transparent"
                  : "glass-liquid text-[var(--ink)]"
              }`}
            >
              All ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              const selected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateQuery({ cat: cat.slug })}
                  aria-pressed={selected}
                  className={`px-3.5 py-1.5 rounded-full text-[0.82rem] font-bold border cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--navy)] text-white border-transparent"
                      : "glass-liquid text-[var(--ink)]"
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Active Result Summary */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 text-sm pt-1 border-t"
          style={{ borderColor: "var(--line)", color: "var(--muted)" }}
        >
          <span>
            Showing <strong style={{ color: "var(--ink)" }}>{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "item" : "items"}
            {urlQ ? (
              <>
                {" "}
                matching &ldquo;<strong style={{ color: "var(--ink)" }}>{urlQ}</strong>&rdquo;
              </>
            ) : null}
          </span>

          {(urlQ || (!lockedCategorySlug && activeCategory !== "all") || sort !== "featured") && (
            <button
              type="button"
              onClick={() => updateQuery({ cat: "all", q: "", sort: "featured" })}
              className="text-xs font-bold underline cursor-pointer"
              style={{ color: "var(--accent-text)" }}
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="q-p-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="glass-layered rounded-[16px] p-10 text-center flex flex-col items-center gap-3">
          <p className="font-bold text-lg m-0" style={{ color: "var(--ink)" }}>
            No matching products found
          </p>
          <p className="text-sm m-0 max-w-[40ch]" style={{ color: "var(--muted)" }}>
            Try adjusting your keyword or clearing department filters to view all 35 QORVIQUE
            preview items.
          </p>
          <button
            type="button"
            onClick={() => updateQuery({ cat: "all", q: "", sort: "featured" })}
            className="q-btn q-btn-primary mt-2 text-sm"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
