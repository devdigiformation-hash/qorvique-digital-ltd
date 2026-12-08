import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from "@/data/catalog";
import { COMPANY_NAME } from "@/lib/format";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} — UK Range`,
    description: `${category.description} Browse ${category.name} preview essentials in GBP (£) at ${COMPANY_NAME}.`,
    openGraph: {
      title: `${category.name} | ${COMPANY_NAME}`,
      description: category.tagline,
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const itemsCount = getProductsByCategory(category.slug).length;

  return (
    <div className="wrap pt-8 pb-6 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/shop" className="hover:underline">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold" style={{ color: "var(--ink)" }}>
          {category.name}
        </span>
      </nav>

      {/* Department Hero Banner */}
      <section className="glass-dark rounded-[20px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-stretch">
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-3">
          <span className="text-[0.74rem] font-bold uppercase tracking-wider text-[#FFA333]">
            Department &bull; {itemsCount} Preview Items
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white" style={{ color: "#FFFFFF" }}>
            {category.name}
          </h1>
          <p className="text-[#C4D4E8] text-sm sm:text-base m-0 max-w-[52ch] leading-relaxed">
            {category.description}
          </p>
        </div>
        <div className="relative min-h-[200px] sm:min-h-[240px]">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
            className="object-cover"
          />
        </div>
      </section>

      <Suspense
        fallback={
          <div className="glass-layered rounded-[16px] p-8 text-sm" style={{ color: "var(--muted)" }}>
            Loading {category.name} products&hellip;
          </div>
        }
      >
        <ShopCatalogClient lockedCategorySlug={category.slug} />
      </Suspense>
    </div>
  );
}
