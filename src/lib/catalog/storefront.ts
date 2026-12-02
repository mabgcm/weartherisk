import "server-only";
import { cache } from "react";

import { categoriesForProducts, categoryForProduct } from "@/lib/catalog/categories";
import { getPrintifyBlueprint, getPrintifyProducts } from "@/lib/printify/client";

type StorefrontCatalog = Awaited<ReturnType<typeof buildStorefrontCatalog>>;

const CATALOG_TTL_MS = 30 * 60 * 1000;

// Products kept off every listing surface (homepage, shop, collections,
// categories, sitemap) that stay purchasable and findable via search only —
// e.g. Matt's personal iLPostino cap (sold at cost, self-order testing).
const SEARCH_ONLY_PRODUCT_IDS = new Set(["6b1080832f092f163c0808a7"]);

let catalogCache: { value: StorefrontCatalog; expiresAt: number } | null = null;
let catalogInFlight: Promise<StorefrontCatalog> | null = null;

async function buildStorefrontCatalog() {
  const allProducts = await getPrintifyProducts();
  const products = allProducts.filter((product) => !SEARCH_ONLY_PRODUCT_IDS.has(product.id));
  const unmatchedBlueprintIds = [...new Set(
    products.filter((product) => !categoryForProduct(product)).map((product) => product.blueprint_id),
  )];
  const blueprints = (await Promise.all(
    unmatchedBlueprintIds.map((blueprintId) => getPrintifyBlueprint(blueprintId).catch(() => null)),
  )).filter((blueprint) => blueprint !== null);

  return { products, categories: categoriesForProducts(products, blueprints) };
}

// Full visible product list for the search page only: unlike the storefront
// catalog above, this includes search-only products so they can be found and
// bought without ever appearing in a listing.
export const getSearchProducts = cache(async () => {
  const products = await getPrintifyProducts();
  return products;
});

export const getStorefrontCatalog = cache(async (): Promise<StorefrontCatalog> => {
  if (catalogCache && catalogCache.expiresAt > Date.now()) return catalogCache.value;
  if (!catalogInFlight) {
    catalogInFlight = buildStorefrontCatalog()
      .then((value) => {
        catalogCache = { value, expiresAt: Date.now() + CATALOG_TTL_MS };
        return value;
      })
      .finally(() => {
        catalogInFlight = null;
      });
  }
  return catalogInFlight;
});
