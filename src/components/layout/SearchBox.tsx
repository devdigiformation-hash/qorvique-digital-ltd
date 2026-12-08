"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search } from "lucide-react";
import { filterAndSortProducts } from "@/data/catalog";
import { formatGbp } from "@/lib/format";

interface SearchBoxProps {
  idPrefix: string;
  className?: string;
}

export function SearchBox({ idPrefix, className = "" }: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return filterAndSortProducts({ query: trimmed, sort: "featured" }).slice(0, 6);
  }, [query]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  }

  return (
    <div ref={wrapRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex items-center gap-1.5 rounded-[12px] p-1 pl-3 border transition-colors focus-within:border-[var(--orange)]"
        style={{
          background: "var(--card)",
          borderColor: "var(--line)",
        }}
      >
        <Search className="w-4 h-4 shrink-0" style={{ color: "var(--muted)" }} aria-hidden="true" />
        <label htmlFor={`${idPrefix}-search`} className="sr-only">
          Search QORVIQUE products
        </label>
        <input
          id={`${idPrefix}-search`}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            if (query.trim()) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder="Search storage boxes, utensils, cables, notebooks..."
          autoComplete="off"
          className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[0.94rem] py-1.5"
          style={{ color: "var(--ink)" }}
        />
        <button
          type="submit"
          className="rounded-[9px] px-3.5 py-2 text-[0.86rem] font-bold shrink-0 cursor-pointer transition-colors"
          style={{
            background: "var(--orange)",
            color: "#0B2545",
          }}
        >
          Search
        </button>
      </form>

      {open && query.trim().length > 0 && (
        <div
          role="listbox"
          aria-label="Product search suggestions"
          className="q-suggest-open glass-frosted absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-[14px] overflow-hidden shadow-xl border"
        >
          {matches.length > 0 ? (
            <div className="divide-y" style={{ borderColor: "var(--line)" }}>
              {matches.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  role="option"
                  aria-selected={false}
                  onClick={() => {
                    setOpen(false);
                    router.push(`/products/${product.slug}`);
                  }}
                  className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  <span
                    className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border"
                    style={{ borderColor: "var(--line)", background: "var(--cloud)" }}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className="block text-[0.9rem] font-semibold truncate"
                      style={{ color: "var(--ink)" }}
                    >
                      {product.title}
                    </span>
                    <span
                      className="block text-[0.75rem] truncate"
                      style={{ color: "var(--muted)" }}
                    >
                      {product.categoryName} • {product.sku}
                    </span>
                  </span>
                  <span
                    className="text-[0.84rem] font-bold shrink-0"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {formatGbp(product.priceGbp)}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full text-center py-2.5 text-[0.84rem] font-bold cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                style={{ color: "var(--navy)" }}
              >
                <span className="dark:text-[#8FB6E8]">
                  See all matching results for &ldquo;{query.trim()}&rdquo; &rarr;
                </span>
              </button>
            </div>
          ) : (
            <div className="px-4 py-4 text-sm" style={{ color: "var(--muted)" }}>
              No products matched &ldquo;{query.trim()}&rdquo;. Try searching across kitchen,
              storage, office or electronics.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
