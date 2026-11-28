import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { ProductGallery } from "@/components/product-gallery";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductReviews } from "@/components/product-reviews";
import { getPrintifyProduct, PrintifyApiError } from "@/lib/printify/client";
import { productBelongsToCategory } from "@/lib/catalog/categories";
import { getStorefrontCatalog } from "@/lib/catalog/storefront";
import { getPublishedReviews } from "@/lib/reviews/server";
import { plainText, safeJsonLd } from "@/lib/seo";
import { productImages, productMetadata, productStructuredData, productVariants, variantAttributes } from "@/lib/catalog/product-seo";

interface Props { params: Promise<{ productId: string }> }

const getProduct = cache(async (productId: string) => {
  try { return await getPrintifyProduct(productId); }
  catch (reason) {
    if (reason instanceof PrintifyApiError && reason.status === 404) return null;
    throw reason;
  }
});

// Product pages are rendered once and served from the page cache (ISR):
// the first request generates the page, everyone else gets the cached copy
// while it refreshes in the background every 5 minutes. Variant selection
// happens entirely on the client (see add-to-cart / product-gallery).
export const revalidate = 300;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product?.visible) return { title: "Product not found", robots: { index: false, follow: false } };
  return productMetadata(product);
}

export default async function ProductPage({ params }: Props) {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (!product || !product.visible) notFound();
  const variants = productVariants(product);
  const pickerVariants = variants.map((variant) => ({ id: variant.id, title: variant.title, price: variant.price, available: variant.is_available, attributes: variantAttributes(product, variant) }));
  const optionGroups = (product.options ?? [])
    .filter((option) => ["color", "size"].includes(option.type))
    .map((option) => ({
      type: option.type,
      label: option.type === "color" ? "Color" : option.type === "size" ? "Size" : option.name,
      values: [...new Set(pickerVariants.map((variant) => variant.attributes[option.type]).filter((value): value is string => Boolean(value)))],
    }))
    .filter((group) => group.values.length > 1);
  const initialVariant = variants.find((variant) => variant.is_available) ?? variants[0];
  const images = productImages(product, initialVariant?.id);
  const allImages = product.images.map((image) => ({ src: image.src, variant_ids: image.variant_ids, is_default: image.is_default }));
  const mainImage = images[0];
  const description = plainText(product.description);
  const [{ categories }, reviews] = await Promise.all([
    getStorefrontCatalog().catch(() => ({ products: [], categories: [] })),
    getPublishedReviews(product.id),
  ]);
  const category = categories.find((item) => productBelongsToCategory(product, item));
  const structuredData = productStructuredData(product, category, reviews);

  return (
    <main className="product-page mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm"><Link href="/" className="font-bold text-emerald-700">Home</Link><span>›</span>{category && <><Link href={`/categories/${category.slug}`} className="font-bold text-emerald-700">{category.title}</Link><span>›</span></>}<span aria-current="page" className="text-black/50">{product.title}</span></nav>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <ProductGallery key={product.id} title={product.title} images={images} productId={product.id} allImages={allImages} />
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Original design</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{product.title}</h1>
          <AddToCart key={product.id} productId={product.id} title={product.title} image={mainImage?.src ?? ""} variants={pickerVariants} optionGroups={optionGroups} initialVariantId={initialVariant?.id} allImages={allImages} />
          {/trucker/i.test(product.title)
            ? <p className="mt-4 text-sm leading-6 text-black/60">One size — adjustable snapback closure.</p>
            : /\bcap\b/i.test(product.title)
              ? <p className="mt-4 text-sm leading-6 text-black/60">Cap sizing: S/M fits head circumference 21¼–22¾ in · L/XL fits 22⅜–23⅞ in.</p>
              : null}
          <p className="mt-4 text-sm leading-6 text-black/60">Ships to Canada and the United States. Free standard shipping on merchandise subtotals of $75 CAD or more; otherwise $7.99 CAD. <Link href="/shipping" className="underline">Shipping &amp; returns</Link>.</p>
          <details className="product-description"><summary>Product details & care</summary><p>{description}</p></details>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-black/10 pt-6 text-center text-xs font-bold"><span>Original design</span><span>Secure checkout</span><span>Quality print</span></div>
        </div>
      </div>
      <ProductReviews productId={product.id} />
    </main>
  );
}
