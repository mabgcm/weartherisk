import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { PrintifyProduct } from "@/lib/printify/client";
import { STUDIO_SET_VARIANTS } from "@/lib/printify/studio-sets";
import { productsForStoreCategory } from "@/lib/catalog/categories";
import { GIFT_COLLECTION_SLUGS, HOMEPAGE_COLLECTION_SLUGS, activeCollections, collectionBySlug, newArrivals, productsForCollection } from "@/lib/catalog/collections";
import { getStorefrontCatalog } from "@/lib/catalog/storefront";
import { toCardProduct } from "@/lib/catalog/card";
import { SITE_NAME, absoluteUrl, safeJsonLd } from "@/lib/seo";
import { StatementHero } from "@/components/statement-hero";
import { coloredHatImage, placeitCardFlip, placeitHeroImage } from "@/lib/printify/placeit-images";
import { CollectionRail, ProductCard } from "@/components/collection-rail";

export const revalidate = 300;
export const metadata: Metadata = {
  title: { absolute: "Wear The Risk | Say It Like You Mean It – Original Statement Gifts" },
  description: "Original statement apparel, mugs, art prints and gifts. The things you think but never say out loud. Wear The Risk.",
  alternates: { canonical: "/" },
};

function productImage(product: PrintifyProduct) {
  return product.images.find((image) => image.is_default) ?? product.images[0];
}

/** Homepage cards show hats in a coloured colourway — never the white studio
 * shot (white hats wash out against the light backdrop). Product pages keep
 * the original studio gallery; only homepage card images are swapped. */
function homepageCard(product: PrintifyProduct) {
  const card = toCardProduct(product);
  const colored = coloredHatImage(card.id);
  const withHat = colored ? { ...card, image: colored } : card;
  const flip = placeitCardFlip(card.id);
  return flip ? { ...withHat, image: flip.front, flipImage: flip.back ?? null, flipVideo: flip.backVideo ?? null } : withHat;
}

/** Products with approved flip media lead their homepage rail, so a flip
 * Matt approved is always visible on the homepage instead of falling
 * outside the rail's 16-item slice. Stable: other products keep order. */
function flipFirst(items: PrintifyProduct[]): PrintifyProduct[] {
  return [...items].sort((a, b) => Number(Boolean(placeitCardFlip(b.id))) - Number(Boolean(placeitCardFlip(a.id))));
}

const GAMER_RAIL_SLUGS = new Set(["wow", "league-of-legends"]);

function railGroup(product: PrintifyProduct): string {
  const t = product.title.toLowerCase();
  if (t.includes("fanny pack")) return "fanny-pack";
  if (t.includes("statue")) return "statue";
  if (t.includes("pendant") || t.includes("necklace")) return "pendant";
  if (t.includes("phone grip")) return "phone-grip";
  if (t.includes("phone case")) return "phone-case";
  if (t.includes("macbook case")) return "macbook-case";
  if (t.includes("luggage tag")) return "luggage-tag";
  if (t.includes("business card holder")) return "card-holder";
  if (t.includes("decal") || t.includes("sticker")) return "sticker";
  if (t.includes("magnet")) return "magnet";
  if (t.includes("mug")) return "mug";
  if (t.includes("tote")) return "bag";
  if (t.includes("poster") || t.includes("art print")) return "poster";
  if (/\b(hat|cap|trucker|flexfit|snapback)\b/.test(t)) return "hat";
  if (t.includes("hoodie")) return "hoodie";
  if (t.includes("sweatshirt") || t.includes("crewneck")) return "sweatshirt";
  if (t.includes("long sleeve")) return "long-sleeve";
  if (t.includes("t-shirt") || /\btee\b/.test(t)) return "tee";
  if (t.includes("tank")) return "tank";
  return "other";
}

const RAIL_GROUP_ORDER = ["hat", "tee", "hoodie", "sweatshirt", "long-sleeve", "tank", "statue", "sticker", "macbook-case", "phone-case", "phone-grip", "pendant", "fanny-pack", "card-holder", "luggage-tag", "poster", "magnet", "mug", "bag", "other"] as const;

/** Emblem-only small items (owner rule, 2026-12-03): products that are
 * visually just the emblem itself — custom-cut statues, kiss-cut stickers
 * and decals, custom-shape magnets, custom-cut pendants. On the homepage
 * these show ONE representative per emblem series (below) instead of every
 * rank/class/crest variant; the full series stays in the store and on the
 * collection pages. Hats, laptop/phone cases and every other product type
 * are NOT in this set and keep their normal rail behaviour. */
const EMBLEM_TRINKET_GROUPS = new Set(["statue", "sticker", "magnet", "pendant"]);

/** Emblem series of a gamer product, from its title — mirrors the series
 * grouping used on the collection pages. */
function emblemSeries(product: PrintifyProduct): string {
  const title = product.title;
  if (/rank/i.test(title)) return "ranks";
  if (/class/i.test(title)) return "classes";
  if (/race crest/i.test(title)) return "race-crests";
  if (/role/i.test(title)) return "roles";
  if (/legendary/i.test(title)) return "legendary";
  return "icons-crests";
}

/** Gamer rails (owner rule, 2026-11-30): the rail showcases the category's
 * variety — hats lead, then one product from every product group in turn,
 * cycling until the rail fills, so visitors see every kind of product
 * instead of a run of a single type. Flip products keep their lead inside
 * their own group. */
function gamerRailOrder(items: PrintifyProduct[]): PrintifyProduct[] {
  const buckets = new Map<string, PrintifyProduct[]>();
  const seenTrinketSeries = new Set<string>();
  for (const item of flipFirst(items)) {
    const key = railGroup(item);
    // Emblem trinkets: keep only the first item of each emblem series in
    // this group (stable — the flagship rank/class leads its series), so
    // the rail shows one statue, one decal etc. per series, not all of them.
    if (EMBLEM_TRINKET_GROUPS.has(key)) {
      const seriesKey = `${key}:${emblemSeries(item)}`;
      if (seenTrinketSeries.has(seriesKey)) continue;
      seenTrinketSeries.add(seriesKey);
    }
    const bucket = buckets.get(key);
    if (bucket) bucket.push(item);
    else buckets.set(key, [item]);
  }
  const order: PrintifyProduct[] = [];
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const key of RAIL_GROUP_ORDER) {
      const next = buckets.get(key)?.shift();
      if (next) {
        order.push(next);
        progressed = true;
      }
    }
  }
  return order;
}

function railOrder(slug: string, items: PrintifyProduct[]): PrintifyProduct[] {
  return GAMER_RAIL_SLUGS.has(slug) ? gamerRailOrder(items) : flipFirst(items);
}

/** Deterministic weekly pick so the "phrase of the week" rotates every Monday. */
function phraseOfTheWeek(products: PrintifyProduct[]): PrintifyProduct | undefined {
  if (!products.length) return undefined;
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
  const week = Math.floor((now.getTime() - start.getTime()) / (7 * 24 * 3600 * 1000));
  return products[week % products.length];
}


/** Camera labels for the modelled product shots, best first (bright studio model photos, the category's hero style). */
const HERO_LABEL_PRIORITY = ["person-1", "person-front", "duo-2", "person-2", "person-3", "lifestyle", "lifestyle-2"];

/** Best modelled shot for a product, or undefined when it only has flat product photos. */
function heroImageFor(product: PrintifyProduct) {
  let best: PrintifyProduct["images"][number] | undefined;
  let bestScore = Infinity;
  for (const image of product.images) {
    const label = /camera_label=([\w-]+)/.exec(image.src)?.[1] ?? "";
    const score = HERO_LABEL_PRIORITY.indexOf(label);
    if (score >= 0 && score < bestScore) { best = image; bestScore = score; }
  }
  return best;
}

/** Christmas apparel with a modelled shot, tees first, for the hero rotation. */
function christmasHeroSlides(products: PrintifyProduct[]) {
  const christmas = collectionBySlug("christmas");
  if (!christmas) return [];
  const rank = (title: string) => (title.includes("T-Shirt") ? 0 : title.includes("Hoodie") ? 1 : 2);
  return productsForCollection(products, christmas)
    .filter((product) => !/mug|tumbler|tote|bag|magnet/i.test(product.title))
    .flatMap((product) => {
      const image = heroImageFor(product);
      return image ? [{ id: product.id, title: product.title, image: image.src }] : [];
    })
    .sort((a, b) => rank(a.title) - rank(b.title))
    .slice(0, 3);
}

/**
 * The product's own Printify mockup — background intact, front shot first.
 * Hero slides always use these original mockups, never the AI studio shots or
 * background-cut model composites (owner rule, 2026-11-28).
 */
function mockupImageFor(product: PrintifyProduct, variantIds?: ReadonlySet<number>) {
  const mockups = product.images.filter((image) => image.src.includes("images-api.printify.com") && (!variantIds || image.variant_ids.some((id) => variantIds.has(id))));
  return mockups.find((image) => /camera_label=front$/.test(image.src)) ?? mockups[0];
}

/**
 * Gaming hero picks: the flagship rank truckers (WoW Rank 14, LoL Challenger),
 * shown in the black colourway — hero hats are never the white colourway
 * (owner rule, 2026-11-28), so check a pick's colourway before adding it.
 */
const HERO_HAT_PICKS = ["Rank 14 Embroidered Trucker Hat", "Challenger Rank Embroidered Trucker Hat"];

function hatHeroSlides(products: PrintifyProduct[]) {
  const slides: { id: string; title: string; image: string }[] = [];
  for (const pick of HERO_HAT_PICKS) {
    const product = products.find((item) => item.title.includes(pick));
    if (!product) continue;
    const depicted = STUDIO_SET_VARIANTS[product.id];
    const image = mockupImageFor(product, depicted ? new Set([depicted]) : undefined) ?? productImage(product);
    if (image) slides.push({ id: product.id, title: product.title, image: image.src });
  }
  return slides;
}

/** Dad Stuff hero pick: the "10 Rules" tee — its approved hero image when one
 * is set (Placeit dad in a garden BBQ scene), else its own front mockup. */
function dadStuffHeroSlides(products: PrintifyProduct[]) {
  const dadStuff = collectionBySlug("dad-stuff");
  if (!dadStuff) return [];
  const items = productsForCollection(products, dadStuff);
  const tee = items.find((item) => item.title.includes("10 Rules") && !/long sleeve|sweatshirt/i.test(item.title)) ?? items[0];
  if (!tee) return [];
  const heroImage = placeitHeroImage(tee.id);
  if (heroImage) return [{ id: tee.id, title: tee.title, image: heroImage }];
  const blackIds = new Set(tee.variants.filter((variant) => /^black\b/i.test(variant.title)).map((variant) => variant.id));
  const image = mockupImageFor(tee, blackIds.size ? blackIds : undefined) ?? productImage(tee);
  return image ? [{ id: tee.id, title: tee.title, image: image.src }] : [];
}

export default async function Home() {
  const { products, categories } = await getStorefrontCatalog().catch(() => ({ products: [], categories: [] }));
  const active = activeCollections(products);
  const bySlug = new Map(active.map((entry) => [entry.collection.slug, entry]));
  const inOrder = (slugs: readonly string[]) => slugs.flatMap((slug) => {
    const entry = bySlug.get(slug);
    return entry ? [entry] : [];
  });
  const collections = inOrder(HOMEPAGE_COLLECTION_SLUGS);
  const giftCollections = inOrder(GIFT_COLLECTION_SLUGS);
  const heroSlides = [...christmasHeroSlides(products).slice(0, 1), ...hatHeroSlides(products), ...dadStuffHeroSlides(products)];
  const fresh = newArrivals(products, 8);
  const phrase = phraseOfTheWeek(products);
  const phraseImage = phrase && productImage(phrase);
  const populatedCategories = categories.filter((category) => productsForStoreCategory(products, category).length);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `New arrivals at ${SITE_NAME}`,
    itemListElement: fresh.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/products/${product.id}`),
      name: product.title,
    })),
  };

  return (
    <main className="store-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <StatementHero slides={heroSlides} />

      <div className="store-benefits" aria-label="Shopping information">
        <span>Original designs</span><span>Canada & United States</span><span>Free shipping $70+ CAD</span>
      </div>

      {collections.length > 0 && (
        <div id="collections">
          {collections.map(({ collection, products: items }) => (
            <CollectionRail key={collection.slug} collection={collection} products={railOrder(collection.slug, items).slice(0, 16).map(homepageCard)} />
          ))}
        </div>
      )}

      {giftCollections.length > 0 && (
        <div id="gifts">
          {giftCollections.map(({ collection, products: items }) => (
            <CollectionRail key={collection.slug} collection={collection} products={railOrder(collection.slug, items).slice(0, 16).map(homepageCard)} />
          ))}
        </div>
      )}

      {fresh.length > 0 && (
        <section id="new" className="fresh-section" aria-labelledby="fresh-title">
          <div className="shop-section-heading">
            <div>
              <p className="eyebrow">Fresh off the press</p>
              <h2 id="fresh-title">New arrivals</h2>
            </div>
            <Link href="/search?sort=new" className="text-link">View all <span aria-hidden="true">→</span></Link>
          </div>
          <div className="fresh-rail">
            {fresh.map((product) => <ProductCard key={product.id} product={homepageCard(product)} />)}
          </div>
        </section>
      )}

      {phrase && (
        <section className="phrase-week" aria-labelledby="phrase-title">
          <div className="phrase-copy">
            <p className="eyebrow">Phrase of the week</p>
            <h2 id="phrase-title">&ldquo;{phrase.title}&rdquo;</h2>
            <p>One design, one sentence, zero apologies. A new loud thought every Monday.</p>
            <Link href={`/products/${phrase.id}`} className="button button-light">Get this one </Link>
          </div>
          {phraseImage && (
            <Link href={`/products/${phrase.id}`} className="phrase-art" aria-label={`Shop ${phrase.title}`}>
              <Image src={phraseImage.src} alt={phrase.title} fill sizes="(min-width: 900px) 40vw, 100vw" className="object-contain" />
            </Link>
          )}
        </section>
      )}

      <section id="shop" className="shop-section" aria-labelledby="shop-title">
        <div className="shop-section-heading">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 id="shop-title">Shop by product</h2>
          </div>
          <span className="shop-currency">Prices in CAD</span>
        </div>
        {populatedCategories.length > 0 && (
          <nav className="category-tabs" aria-label="Browse collections">
            {populatedCategories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`}>{category.title}</Link>
            ))}
          </nav>
        )}
        {products.length ? (
          <div id="product-grid" className="risk-product-grid">
            {products.slice(0, 8).map((product) => <ProductCard key={product.id} product={homepageCard(product)} />)}
          </div>
        ) : (
          <div className="risk-empty">
            <span className="eyebrow">Coming next</span>
            <h3>A new collection is in the making.</h3>
            <p>Original designs take a little time. Come back soon to find your next piece.</p>
            <Link href="/about" className="text-link">Get to know Wear The Risk </Link>
          </div>
        )}
        {populatedCategories.length > 0 && (
          <div className="collection-directory">
            <p>Keep exploring</p>
            {populatedCategories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`}>All {category.title.toLowerCase()} <span aria-hidden="true">→</span></Link>
            ))}
          </div>
        )}
      </section>

      <section className="risk-story" aria-labelledby="story-title">
        <p className="eyebrow">Less noise. More you.</p>
        <h2 id="story-title">Made for you.<br /><span>Only when you choose it.</span></h2>
        <div>
          <p>Every piece starts as an original Wear The Risk design — the sentence you think but never say, given the typography it deserves.</p>
          <Link href="/about" className="button button-light">How we make it </Link>
        </div>
      </section>

      <section className="risk-notes" aria-labelledby="notes-title">
        <div>
          <p className="eyebrow">Stay in the loop</p>
          <h2 id="notes-title">New drops, first.</h2>
          <p>Fresh phrases land every season. Choose collection news and new-drop alerts in your account.</p>
        </div>
        <Link href="/account" className="button button-outline">Email preferences <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
