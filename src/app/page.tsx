import {
  getFeaturedProducts,
  getProductsByCategory,
  PRODUCTS,
} from "@/data/catalog";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductShelf } from "@/components/home/ProductShelf";
import { WhyShopSection } from "@/components/home/WhyShopSection";
import { LaunchBanner } from "@/components/home/LaunchBanner";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 8);
  const kitchenEssentials = getProductsByCategory("home-kitchen").slice(0, 4);
  const storageOrganisers = getProductsByCategory("organisation-storage").slice(0, 4);
  const gardenLiving = getProductsByCategory("garden-outdoor").slice(0, 4);

  return (
    <>
      <HeroSection />

      <CategoryGrid />

      <ProductShelf
        id="featured-heading"
        kicker="Popular Across Departments"
        title="Featured Products"
        ctaLabel={`View all ${PRODUCTS.length}`}
        ctaHref="/shop"
        products={featured}
      />

      <ProductShelf
        id="kitchen-heading"
        kicker="Home & Kitchen"
        title="Kitchen & Everyday Essentials"
        ctaLabel="Shop Home & Kitchen"
        ctaHref="/category/home-kitchen"
        products={kitchenEssentials}
      />

      <ProductShelf
        id="storage-heading"
        kicker="Organisation & Storage"
        title="Organise Your Space"
        ctaLabel="Shop Organisation & Storage"
        ctaHref="/category/organisation-storage"
        products={storageOrganisers}
      />

      <ProductShelf
        id="garden-heading"
        kicker="Garden & Outdoor"
        title="Outdoor Living"
        ctaLabel="Shop Garden & Outdoor"
        ctaHref="/category/garden-outdoor"
        products={gardenLiving}
      />

      <WhyShopSection />

      <LaunchBanner />

      <HomeFaqSection />
    </>
  );
}
