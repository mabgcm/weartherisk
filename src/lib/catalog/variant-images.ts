export interface VariantImage {
  src: string;
  variant_ids?: number[];
  is_default?: boolean;
}

// Mirrors productImages() in src/lib/catalog/product-seo.ts so the client can
// rebuild a variant's gallery without a server round-trip: the chosen
// variant's images first (its default first), then the product defaults,
// then everything else, de-duplicated by src. Index 0 is marked default.
export function orderVariantImages(images: VariantImage[], variantId?: number): VariantImage[] {
  const related = variantId === undefined ? [] : images.filter((image) => image.variant_ids?.includes(variantId));
  const ordered = [...related.filter((image) => image.is_default), ...related, ...images.filter((image) => image.is_default), ...images];
  const seen = new Set<string>();
  return ordered.filter((image) => {
    if (!image.src || seen.has(image.src)) return false;
    seen.add(image.src);
    return true;
  }).map((image, index) => ({ ...image, is_default: index === 0 }));
}
