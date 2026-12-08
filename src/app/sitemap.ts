import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/wishlist",
    "/basket",
    "/checkout",
    "/faq",
    "/shipping",
    "/returns",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" || route === "/shop" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.7,
  }));

  for (const cat of CATEGORIES) {
    entries.push({
      url: `${base}/category/${cat.slug}`,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  for (const product of PRODUCTS) {
    entries.push({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
