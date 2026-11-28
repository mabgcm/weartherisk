import "server-only";
import { cache } from "react";

import { categoriesForProducts, categoryForProduct } from "@/lib/catalog/categories";
import { getPrintifyBlueprint, getPrintifyProducts } from "@/lib/printify/client";

type StorefrontCatalog = Awaited<ReturnType<typeof buildStorefrontCatalog>>;

const CATALOG_TTL_MS = 30 * 60 * 1000;

let catalogCache: { value: StorefrontCatalog; expiresAt: number } | null = null;
let catalogInFlight: Promise<StorefrontCatalog> | null = null;

async function buildStorefrontCatalog() {
  const products = await getPrintifyProducts();
  const unmatchedBlueprintIds = [...new Set(
    products.filter((product) => !categoryForProduct(product)).map((product) => product.blueprint_id),
  )];
  const blueprints = (await Promise.all(
    unmatchedBlueprintIds.map((blueprintId) => getPrintifyBlueprint(blueprintId).catch(() => null)),
  )).filter((blueprint) => blueprint !== null);

  return { products, categories: categoriesForProducts(products, blueprints) };
}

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
