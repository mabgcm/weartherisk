successfully downloaded text file (SHA: d26e2851d9922c81fa94fb979bb5d45e1ff90dc4)/**
 * Placeit model mockups (apparel): product id -> the hosted file name.
 * Files live on Vercel Blob under <PLACEIT_BLOB_BASE>/<file>.
 *
 * Storefront rule (Matt, 2026-11-27): main product images come from Placeit,
 * and every mockup is shown to Matt for approval before it goes live.
 * Printify does not accept external gallery images, so in client.ts the
 * Placeit shot is prepended ahead of the Printify mockups and tagged with
 * every enabled variant id — that makes it the lead image on cards and on
 * the product page no matter which variant the page opens with, while the
 * Printify mockups stay in the gallery behind it.
 *
 * Dad Stuff model pool (Matt, 2026-11-27 — rotate among these Placeit
 * templates for Dad Stuff products): a15931 "Against the Sun" (~50),
 * a16976 "Graffiti Wall" (~40-45), a16000 "Light Blue Wall" (~35-40),
 * 20782 "Brick Wall" (~45-50). Dad look only — never a grandpa/senior,
 * never a young man, never a woman.
 */
export const PLACEIT_BLOB_BASE = "https://8ldzqw5nhl4tvlis.public.blob.vercel-storage.com/placeit";

export const PLACEIT_MAIN_IMAGES: Record<string, string> = {
  // "You Can't Scare Me I Have a Crazy Daughter" tee — black shirt, white
  // print, dad model on a plain white background (Placeit template a15928;
  // the street-background a15931 version was replaced on Matt's order —
  // backgrounds must be empty/plain). Approved by Matt 2026-11-27.
  "6b098d354b818ea3e20f5f9e": "6b098d354b818ea3e20f5f9e-main3.webp",
  // "To My Dear Son-in-Law" tee — black shirt, full-color print, white-beard
  // senior model on a plain white background (Placeit template 28420, design
  // at 75%). Approved by Matt 2026-11-27.
  "6b09cda63249c47ffd02c500": "6b09cda63249c47ffd02c500-main.webp",
  // "10 Rules for Dating My Daughter" tee — black shirt, white print,
  // tattooed middle-aged dad on a plain white background (Placeit template
  // a16978, design at 90%). Approved by Matt 2026-11-27.
  "6b09d618d883035a53094844": "6b09d618d883035a53094844-main.webp",
};

/**
 * Homepage hero overrides: product id -> hosted file name. When a product
 * has a hero image here, the homepage hero uses it instead of the product's
 * own mockups. Same Blob folder as the main images.
 */
export const PLACEIT_HERO_IMAGES: Record<string, string> = {
  // "10 Rules for Dating My Daughter" tee — smiling dad (Placeit a15928,
  // transparent render) composited into a garden BBQ party scene.
  // Approved by Matt 2026-11-28.
  "6b09d618d883035a53094844": "hero-dad-stuff-bbq.webp",
};

export function placeitHeroImage(productId: string): string | undefined {
  const file = PLACEIT_HERO_IMAGES[productId];
  return file ? `${PLACEIT_BLOB_BASE}/${file}` : undefined;
}
