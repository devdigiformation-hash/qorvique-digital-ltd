import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Info } from "lucide-react";
import {
  getProductBySlug,
  getRelatedProducts,
  PRODUCTS,
} from "@/data/catalog";
import { COMPANY_NAME, formatGbp } from "@/lib/format";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.title} (${formatGbp(product.priceGbp)})`,
    description: `${product.shortDesc} Pre-launch demonstration item from ${COMPANY_NAME}.`,
    openGraph: {
      title: `${product.title} | ${COMPANY_NAME}`,
      description: product.shortDesc,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 3);

  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/shop" className="hover:underline">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href={`/category/${product.categorySlug}`} className="hover:underline">
          {product.categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold truncate max-w-[30ch]" style={{ color: "var(--ink)" }}>
          {product.title}
        </span>
      </nav>

      {/* Main 2-column Product Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <div className="glass-layered rounded-[20px] p-3 sm:p-4">
          <div className="relative aspect-square w-full rounded-[14px] overflow-hidden bg-[var(--cloud)]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span
              className="glass-liquid absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
              style={{ color: "var(--ink)" }}
            >
              {product.badge}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-wider">
              <Link
                href={`/category/${product.categorySlug}`}
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                {product.categoryName}
              </Link>
              <span style={{ color: "var(--muted)" }}>&bull;</span>
              <span style={{ color: "var(--muted)" }}>SKU: {product.sku}</span>
            </div>

            <h1 className="text-3xl sm:text-[2.15rem] font-extrabold mt-2">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold" style={{ color: "var(--ink)" }}>
                {formatGbp(product.priceGbp)}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                style={{ background: "rgba(255, 138, 0, 0.14)", color: "var(--accent-text)" }}
              >
                Demonstration Guide Price (GBP)
              </span>
            </div>
          </div>

          <p className="text-base leading-relaxed m-0" style={{ color: "var(--muted)" }}>
            {product.description}
          </p>

          <ProductDetailActions product={product} />

          {/* Pre-Launch Honest Notice */}
          <div
            className="rounded-[14px] border p-4 flex items-start gap-3 text-sm"
            style={{
              background: "rgba(255, 138, 0, 0.08)",
              borderColor: "var(--line)",
            }}
          >
            <Info className="w-5 h-5 shrink-0 text-[var(--accent-text)] mt-0.5" aria-hidden="true" />
            <p className="m-0 leading-relaxed" style={{ color: "var(--ink)" }}>
              <strong>Demonstration Item:</strong> Stock counts and card payments are currently
              offline during pre-launch preparation. Adding items saves them to your persistent local
              basket for quick enquiries.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="glass-layered rounded-[16px] p-5">
            <h2 className="text-base font-extrabold mb-3">Key Highlights</h2>
            <ul className="list-none p-0 m-0 flex flex-col gap-2">
              {product.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: "var(--ok)" }}
                    aria-hidden="true"
                  />
                  <span style={{ color: "var(--ink)" }}>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div className="glass-layered rounded-[16px] p-5">
            <h2 className="text-base font-extrabold mb-3">Specifications &amp; Preview Notes</h2>
            <dl className="m-0 divide-y" style={{ borderColor: "var(--line)" }}>
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 text-sm"
                >
                  <dt className="font-bold" style={{ color: "var(--muted)" }}>
                    {spec.label}
                  </dt>
                  <dd className="m-0 font-medium" style={{ color: "var(--ink)" }}>
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Related items */}
      {related.length > 0 && (
        <section className="pt-4 border-t" style={{ borderColor: "var(--line)" }}>
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="text-2xl font-extrabold">More in {product.categoryName}</h2>
            <Link
              href={`/category/${product.categorySlug}`}
              className="text-sm font-bold hover:underline"
              style={{ color: "var(--accent-text)" }}
            >
              View department &rarr;
            </Link>
          </div>
          <div className="q-p-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
