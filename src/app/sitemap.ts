import type { MetadataRoute } from "next";
import { getStorefrontCatalog } from "@/lib/catalog/storefront";
import { productsForStoreCategory } from "@/lib/catalog/categories";
import { activeCollections } from "@/lib/catalog/collections";
import { productImages } from "@/lib/catalog/product-seo";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, categories } = await getStorefrontCatalog();
  const populatedCategories = categories.filter((category) => productsForStoreCategory(products, category).length > 0);
  const collections = activeCollections(products);
  return [
    { url: SITE_URL, changeFrequency: "daily" as const, priority: 1 },
    { url: `${SITE_URL}/shop`, changeFrequency: "daily" as const, priority: 0.9 },
    ...collections.map(({ collection }) => ({ url: `${SITE_URL}/collections/${collection.slug}`, changeFrequency: "weekly" as const, priority: 0.85 })),
    ...populatedCategories.map((category) => ({ url: `${SITE_URL}/categories/${category.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((product) => ({ url: `${SITE_URL}/products/${product.id}`, changeFrequency: "weekly" as const, priority: 0.7, images: productImages(product).slice(0, 4).map((image) => image.src), ...(product.updated_at && !Number.isNaN(Date.parse(product.updated_at)) ? { lastModified: new Date(product.updated_at) } : {}) })),
    ...["/about", "/faq", "/shipping", "/privacy", "/terms", "/journal/how-a-small-canadian-merch-brand-gets-discovered-online"].map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
