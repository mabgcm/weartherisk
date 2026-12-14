/**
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
  // "Daughter of a Freakin' Awesome Dad" women's line — Placeit model mains
  // produced 2026-12-14 on Matt's order (one different woman model per
  // product, garment colour + ink scheme matched to a real colourway).
  "6b200ac945cf1bee1402d4ea": "6b200ac945cf1bee1402d4ea-main.webp",
  "6b200acb45cf1bee1402d4ee": "6b200acb45cf1bee1402d4ee-main.webp",
  "6b200acd9c31bec6f504350a": "6b200acd9c31bec6f504350a-main.webp",
  "6b200ad07a14ae396a019630": "6b200ad07a14ae396a019630-main.webp",
  "6b200ad37bb9d3cf990086a2": "6b200ad37bb9d3cf990086a2-main.webp",
  "6b200ad53a8917d34f048d44": "6b200ad53a8917d34f048d44-main.webp",
  "6b200ad7b0e5610f62092397": "6b200ad7b0e5610f62092397-main.webp",
  "6b200ad994e22dd21806196d": "6b200ad994e22dd21806196d-main.webp",
  "6b200adb7bb9d3cf990086af": "6b200adb7bb9d3cf990086af-main.webp",
  // "To My Dear Son-in-Law" LONG SLEEVE — mature bearded model front (Placeit
  // MJM template m13941, flat-fielded to pure white, fit-cropped). No second
  // front-facing template of this model exists, so no flip pair; model front
  // only. Added 2026-11-30 on Matt's screenshot fix order.
  "6b09cdaf4759a6427f0bfe03": "6b09cdaf4759a6427f0bfe03-main.webp",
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
  // "Not My Daughter" tee — black shirt, full-colour retro print, bald dad
  // model (Placeit MCP) on a pure white background (template 20782
  // transparent twin, background set to #ffffff). Design reproduced exactly
  // from Matt's photo; mockups approved by Matt 2026-11-30.
  "6b0e02695271e393210e0570": "6b0e02695271e393210e0570-main.webp",
  // "Not My Daughter" hoodie — black pullover, young model (Placeit MJK2)
  // on a pure white studio background (template m10778). Young model for
  // the hoodie was Matt's explicit choice 2026-11-30 (no dad-aged hoodie
  // model with a plain background exists on Placeit).
  "6b0e02845271e393210e059a": "6b0e02845271e393210e059a-main.webp",
  // "Not My Daughter" sweatshirt — black crewneck, young studio model
  // (Placeit MBIF) on a pure white background (template 40049). Young
  // studio models for the long sleeve + sweatshirt were Matt's explicit
  // choice 2026-11-30 (no dad-aged model has a white + scene pair for
  // these garments).
  "6b0e027b9146a521ce09de2d": "6b0e027b9146a521ce09de2d-main.webp",

  // White-colourway card fix (Matt's rule, 2026-11-29): garment-only cards
  // must not show the white colourway. These are the products' own Printify
  // mockups re-hosted in a non-white colourway (2026-11-30).
  "6acd9c482c4af83f31004c34": "6acd9c482c4af83f31004c34-main.webp",
  "6acda5f8a1d50970330cfaa8": "6acda5f8a1d50970330cfaa8-main.webp",
  "6acda5faa1d50970330cfaa9": "6acda5faa1d50970330cfaa9-main.webp",
  "6acda5fea1d50970330cfaad": "6acda5fea1d50970330cfaad-main.webp",
  "6acda6005ad52517170bcd9f": "6acda6005ad52517170bcd9f-main.webp",
  "6b04b0c93f8c94f4f8080536": "6b04b0c93f8c94f4f8080536-main.webp",
  "6b04b1b77db24665390ae517": "6b04b1b77db24665390ae517-main.webp",
  "6b04b1bb20f8128ca40b47e2": "6b04b1bb20f8128ca40b47e2-main.webp",

  // Artistic gamer apparel line (2026-12-05): 9 artistic designs x 6
  // garments, black only. Main image = male model shot (women's tee: the
  // studio front shot). Models chosen by Ariel, approved by Matt
  // 2026-12-05; final render sheet approved by Matt 2026-12-05.
  "6b138fabaaa6514818019fd7": "6b138fabaaa6514818019fd7-main.webp", // Challenger Rank Art — T-Shirt
  "6b138fc91fc560002406f78c": "6b138fc91fc560002406f78c-main.webp", // Challenger Rank Art — Long Sleeve Tee
  "6b138fcfe4aa8b799704306c": "6b138fcfe4aa8b799704306c-main.webp", // Challenger Rank Art — Sweatshirt
  "6b138fd6fd7aa25c1309c067": "6b138fd6fd7aa25c1309c067-main.webp", // Challenger Rank Art — Hoodie
  "6b138fdbfd7aa25c1309c076": "6b138fdbfd7aa25c1309c076-main.webp", // Challenger Rank Art — Zip Hoodie
  "6b138fe07d5c933dc90b718f": "6b138fe07d5c933dc90b718f-main.webp", // Challenger Rank Art — Women's T-Shirt
  "6b138fecfd7aa25c1309c093": "6b138fecfd7aa25c1309c093-main.webp", // Rank 14 Grand Marshal — T-Shirt
  "6b138ff3fb78e1adde036c81": "6b138ff3fb78e1adde036c81-main.webp", // Rank 14 Grand Marshal — Long Sleeve Tee
  "6b138ff8bd6cc083700b7a52": "6b138ff8bd6cc083700b7a52-main.webp", // Rank 14 Grand Marshal — Sweatshirt
  "6b138ffdfd363f7a470ab978": "6b138ffdfd363f7a470ab978-main.webp", // Rank 14 Grand Marshal — Hoodie
  "6b139002fd7aa25c1309c0ca": "6b139002fd7aa25c1309c0ca-main.webp", // Rank 14 Grand Marshal — Zip Hoodie
  "6b1390081fc560002406f7e9": "6b1390081fc560002406f7e9-main.webp", // Rank 14 Grand Marshal — Women's T-Shirt
  "6b139018a63dee097807b5f4": "6b139018a63dee097807b5f4-main.webp", // Keep Calm and Blame the Jungler — T-Shirt
  "6b13901fa63dee097807b600": "6b13901fa63dee097807b600-main.webp", // Keep Calm and Blame the Jungler — Long Sleeve Tee
  "6b139023ec5103746d0499e7": "6b139023ec5103746d0499e7-main.webp", // Keep Calm and Blame the Jungler — Sweatshirt
  "6b13902993b562136e061d3d": "6b13902993b562136e061d3d-main.webp", // Keep Calm and Blame the Jungler — Hoodie
  "6b13902eda0bbcae17044243": "6b13902eda0bbcae17044243-main.webp", // Keep Calm and Blame the Jungler — Zip Hoodie
  "6b139032ec5103746d0499e9": "6b139032ec5103746d0499e9-main.webp", // Keep Calm and Blame the Jungler — Women's T-Shirt
  "6b139040fd7aa25c1309c126": "6b139040fd7aa25c1309c126-main.webp", // Bronze 4 Life — T-Shirt
  "6b1390479e3745bc4f076b05": "6b1390479e3745bc4f076b05-main.webp", // Bronze 4 Life — Long Sleeve Tee
  "6b13904bfb78e1adde036cf8": "6b13904bfb78e1adde036cf8-main.webp", // Bronze 4 Life — Sweatshirt
  "6b139052a2e44d23110c6f55": "6b139052a2e44d23110c6f55-main.webp", // Bronze 4 Life — Hoodie
  "6b139057fb78e1adde036d03": "6b139057fb78e1adde036d03-main.webp", // Bronze 4 Life — Zip Hoodie
  "6b13905baaa651481801a0b5": "6b13905baaa651481801a0b5-main.webp", // Bronze 4 Life — Women's T-Shirt
  "6b139067fd7aa25c1309c154": "6b139067fd7aa25c1309c154-main.webp", // Jungle Diff — T-Shirt
  "6b13906dda0bbcae17044276": "6b13906dda0bbcae17044276-main.webp", // Jungle Diff — Long Sleeve Tee
  "6b139072fd7aa25c1309c160": "6b139072fd7aa25c1309c160-main.webp", // Jungle Diff — Sweatshirt
  "6b139078810e52639207e06e": "6b139078810e52639207e06e-main.webp", // Jungle Diff — Hoodie
  "6b13907efd7aa25c1309c16f": "6b13907efd7aa25c1309c16f-main.webp", // Jungle Diff — Zip Hoodie
  "6b13908226bb0f978602fbcf": "6b13908226bb0f978602fbcf-main.webp", // Jungle Diff — Women's T-Shirt
  "6b139099a2e44d23110c6f9f": "6b139099a2e44d23110c6f9f-main.webp", // Support Lives Matter — T-Shirt
  "6b1390a1a2e44d23110c6fa6": "6b1390a1a2e44d23110c6fa6-main.webp", // Support Lives Matter — Long Sleeve Tee
  "6b1390a5a2e44d23110c6fb2": "6b1390a5a2e44d23110c6fb2-main.webp", // Support Lives Matter — Sweatshirt
  "6b1390ac1fc560002406f886": "6b1390ac1fc560002406f886-main.webp", // Support Lives Matter — Hoodie
  "6b1390b0bd6cc083700b7b01": "6b1390b0bd6cc083700b7b01-main.webp", // Support Lives Matter — Zip Hoodie
  "6b1390b57d5c933dc90b7247": "6b1390b57d5c933dc90b7247-main.webp", // Support Lives Matter — Women's T-Shirt
  "6b1390c3da0bbcae170442fe": "6b1390c3da0bbcae170442fe-main.webp", // For The Horde — T-Shirt
  "6b1390caa2e44d23110c6ff1": "6b1390caa2e44d23110c6ff1-main.webp", // For The Horde — Long Sleeve Tee
  "6b1390cea2e44d23110c6ffa": "6b1390cea2e44d23110c6ffa-main.webp", // For The Horde — Sweatshirt
  "6b1390d4a63dee097807b6df": "6b1390d4a63dee097807b6df-main.webp", // For The Horde — Hoodie
  "6b1390d9a63dee097807b6e4": "6b1390d9a63dee097807b6e4-main.webp", // For The Horde — Zip Hoodie
  "6b1390dd7d5c933dc90b726a": "6b1390dd7d5c933dc90b726a-main.webp", // For The Horde — Women's T-Shirt
  "6b1390ebda0bbcae17044321": "6b1390ebda0bbcae17044321-main.webp", // For The Alliance — T-Shirt
  "6b1390f2810e52639207e0b8": "6b1390f2810e52639207e0b8-main.webp", // For The Alliance — Long Sleeve Tee
  "6b1390f8fd7aa25c1309c1eb": "6b1390f8fd7aa25c1309c1eb-main.webp", // For The Alliance — Sweatshirt
  "6b1390febd6cc083700b7b42": "6b1390febd6cc083700b7b42-main.webp", // For The Alliance — Hoodie
  "6b13910326bb0f978602fc29": "6b13910326bb0f978602fc29-main.webp", // For The Alliance — Zip Hoodie
  "6b139107fd7aa25c1309c201": "6b139107fd7aa25c1309c201-main.webp", // For The Alliance — Women's T-Shirt
  "6b139114bd6cc083700b7b5f": "6b139114bd6cc083700b7b5f-main.webp", // Dalaran University — T-Shirt
  "6b13911b9e3745bc4f076bb6": "6b13911b9e3745bc4f076bb6-main.webp", // Dalaran University — Long Sleeve Tee
  "6b139120bd6cc083700b7b7b": "6b139120bd6cc083700b7b7b-main.webp", // Dalaran University — Sweatshirt
  "6b139126810e52639207e0ec": "6b139126810e52639207e0ec-main.webp", // Dalaran University — Hoodie
  "6b13912bbd6cc083700b7b92": "6b13912bbd6cc083700b7b92-main.webp", // Dalaran University — Zip Hoodie
  "6b13912fa2e44d23110c7063": "6b13912fa2e44d23110c7063-main.webp", // Dalaran University — Women's T-Shirt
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

/**
 * Lifestyle gallery images (Matt, 2026-12-06): product id -> hosted file
 * name. For a product with an entry here, the lifestyle shot is appended
 * to the product-page gallery after the Printify mockups (cards keep
 * leading with the product's own front mockup). Currently the 24 custom
 * cut statues (WoW ranks 1-14 + LoL ranks): the real statue render
 * composited onto a gaming-desk scene, approved by Matt 2026-12-07.
 * Same Blob folder as the main images.
 */
export const LIFESTYLE_IMAGES: Record<string, string> = {
  // WoW rank statues (blueprint 2760)
  "6b0755ea31aa8d3ed10b4e84": "6b0755ea31aa8d3ed10b4e84-lifestyle.webp", // Rank 1
  "6b0755f1d138ceaec8028428": "6b0755f1d138ceaec8028428-lifestyle.webp", // Rank 2
  "6b0755f8ee8120dbb70bd5cd": "6b0755f8ee8120dbb70bd5cd-lifestyle.webp", // Rank 3
  "6b0755ff7cf00fd59d01df64": "6b0755ff7cf00fd59d01df64-lifestyle.webp", // Rank 4
  "6b075606d138ceaec802843f": "6b075606d138ceaec802843f-lifestyle.webp", // Rank 5
  "6b07560da9e4052d73012e3e": "6b07560da9e4052d73012e3e-lifestyle.webp", // Rank 6
  "6b075614078b6146180c37aa": "6b075614078b6146180c37aa-lifestyle.webp", // Rank 7
  "6b07561b31aa8d3ed10b4ecb": "6b07561b31aa8d3ed10b4ecb-lifestyle.webp", // Rank 8
  "6b07562231aa8d3ed10b4ed2": "6b07562231aa8d3ed10b4ed2-lifestyle.webp", // Rank 9
  "6b07562ad5ac98055600749d": "6b07562ad5ac98055600749d-lifestyle.webp", // Rank 10
  "6b075632fde4b92e8a04b1e5": "6b075632fde4b92e8a04b1e5-lifestyle.webp", // Rank 11
  "6b07563ad138ceaec80284a1": "6b07563ad138ceaec80284a1-lifestyle.webp", // Rank 12
  "6b075641fde4b92e8a04b1ff": "6b075641fde4b92e8a04b1ff-lifestyle.webp", // Rank 13
  "6b075649078b6146180c37f8": "6b075649078b6146180c37f8-lifestyle.webp", // Rank 14
  // LoL rank statues (blueprint 2760)
  "6b071c859a522fe031021b23": "6b071c859a522fe031021b23-lifestyle.webp", // Iron
  "6b071c8ec6bc73e2d8059306": "6b071c8ec6bc73e2d8059306-lifestyle.webp", // Bronze
  "6b071c96fde4b92e8a046ac0": "6b071c96fde4b92e8a046ac0-lifestyle.webp", // Silver
  "6b071c9e32b4d5c00b0cd553": "6b071c9e32b4d5c00b0cd553-lifestyle.webp", // Gold
  "6b071ca6fde4b92e8a046aed": "6b071ca6fde4b92e8a046aed-lifestyle.webp", // Platinum
  "6b071caed138ceaec8023ab4": "6b071caed138ceaec8023ab4-lifestyle.webp", // Emerald
  "6b071cb688dd636bed077958": "6b071cb688dd636bed077958-lifestyle.webp", // Diamond
  "6b071cbf78a426fd180c3f72": "6b071cbf78a426fd180c3f72-lifestyle.webp", // Master
  "6b071cc77cf00fd59d019839": "6b071cc77cf00fd59d019839-lifestyle.webp", // Grandmaster
  "6b071ccf7cf00fd59d019848": "6b071ccf7cf00fd59d019848-lifestyle.webp", // Challenger
};

/**
 * Homepage card flip media (Matt, 2026-11-28): a card leads with a Placeit
 * model shot on a plain white background; on hover (desktop) or first tap
 * (mobile) the card flips horizontally to the same product in a real-life
 * scene — a still, or a video when one was produced. Files live on Vercel
 * Blob under <PLACEIT_BLOB_BASE>/ as <pid>-card-front.webp /
 * <pid>-card-back.webp / <pid>-card-back.mp4. Homepage only; product pages
 * keep the PLACEIT_MAIN_IMAGES behaviour. Every entry is shown to Matt and
 * approved before it goes live.
 */
export interface PlaceitCardFlip {
  front: string;
  back?: string;
  backVideo?: string;
}

export const PLACEIT_CARD_FLIPS: Record<string, PlaceitCardFlip> = {
  // Batch 1 — approved by Matt 2026-11-29. Christmas trio re-rendered in
  // BLACK garments (v2 files) and approved 2026-11-29: no white garments
  // in card media, and front/back are the SAME model (Placeit WPPC).
  // "Santa Knows You've Been a Bitch" women's tee — front m54181 (plain
  // grey wall), back m54212 (night street), black tee.
  "6b04c88be6806f6d580eb64d": {
    front: "6b04c88be6806f6d580eb64d-card-front-v3.webp",
    back: "6b04c88be6806f6d580eb64d-card-back-v4.webp",
  },
  // "Vintage Sanita" women's tee — front m54180 (window), back m54212
  // (night street), black tee. (The a12858 video's model has no plain
  // still on Placeit, so the video was dropped for the same-model rule.)
  "6b04c66adda1530587047287": {
    front: "6b04c66adda1530587047287-card-front-v3.webp",
    back: "6b04c66adda1530587047287-card-back-v4.webp",
  },
  // "Santa Knows" women's sweatshirt — front m54177 (window), back
  // m54204 (night street), black sweatshirt.
  "6b04c88ed13463e4e0048aec": {
    front: "6b04c88ed13463e4e0048aec-card-front-v4.webp",
    back: "6b04c88ed13463e4e0048aec-card-back-v4.webp",
  },
  // Dad trio re-paired to SAME-MODEL couples (v2) and approved by Matt
  // 2026-11-29 — front is the model on a plain background, back is the
  // same model in a real-life scene; tall text designs at ~68% scale.
  // "10 Rules for Dating My Daughter" tee — Model MJG (bearded tattooed
  // dad): front 32831 (at home, plain wall), back 32841 (rusty wall).
  "6b09d618d883035a53094844": {
    front: "6b09d618d883035a53094844-card-front-v3.webp",
    back: "6b09d618d883035a53094844-card-back-v4.webp",
  },
  // "Crazy Daughter" tee — Model MCH (~50): front 28432 (plain grey),
  // back a15931 (sunlit street).
  "6b098d354b818ea3e20f5f9e": {
    front: "6b098d354b818ea3e20f5f9e-card-front-fit.webp",
    back: "6b098d354b818ea3e20f5f9e-card-back-v2.webp",
  },
  // Dad Stuff long-sleeve + sweatshirt flips (2026-11-30): one unique
  // dad-aged model per product; Placeit has almost no 40-55 long-sleeve /
  // sweatshirt models with scene backs, so some backs are different-pose
  // studio shots on non-white backgrounds (noted to Matt).
  "6b098678256ae01d6d0db8a1": {
    front: "6b098678256ae01d6d0db8a1-card-front.webp",
    back: "6b098678256ae01d6d0db8a1-card-back.webp",
  },
  "6b09d622813e0507e507f4ab": {
    front: "6b09d622813e0507e507f4ab-card-front.webp",
    back: "6b09d622813e0507e507f4ab-card-back.webp",
  },
  "6b09d62ad883035a53094864": {
    front: "6b09d62ad883035a53094864-card-front.webp",
    back: "6b09d62ad883035a53094864-card-back.webp",
  },
  "6b098d53c24c4bf1c40a4667": {
    front: "6b098d53c24c4bf1c40a4667-card-front.webp",
    back: "6b098d53c24c4bf1c40a4667-card-back.webp",
  },
  "6b09cdb74759a6427f0bfe0c": {
    front: "6b09cdb74759a6427f0bfe0c-card-front.webp",
    back: "6b09cdb74759a6427f0bfe0c-card-back.webp",
  },
  "6b098d5bf65d1cbe8804929a": {
    front: "6b098d5bf65d1cbe8804929a-card-front.webp",
    back: "6b098d5bf65d1cbe8804929a-card-back.webp",
  },
  // "Not My Daughter" flips (2026-11-30): front = same model on pure
  // white, frame-fitted; back = the same model in the scene shot. Tee:
  // bald dad MCP, front 20782 (white), back 20774 (white brick wall).
  // Hoodie: young model MJK2 (Matt's choice), front m10778 (white
  // studio), back 30322 (plain white wall).
  "6b0e02695271e393210e0570": {
    front: "6b0e02695271e393210e0570-card-front.webp",
    back: "6b0e02695271e393210e0570-card-back.webp",
  },
  "6b0e02845271e393210e059a": {
    front: "6b0e02845271e393210e059a-card-front.webp",
    back: "6b0e02845271e393210e059a-card-back.webp",
  },
  // "Not My Daughter" sweatshirt flip: MBIF front 40049 (white studio),
  // back 45917 (light-green studio close-up).
  "6b0e027b9146a521ce09de2d": {
    front: "6b0e027b9146a521ce09de2d-card-front.webp",
    back: "6b0e027b9146a521ce09de2d-card-back.webp",
  },
  // Women's tee-expansion flips (2026-11-30): unique model per product.
  "6b0bab2e03aa4f85b6070447": {
    front: "6b0bab2e03aa4f85b6070447-card-front.webp",
    back: "6b0bab2e03aa4f85b6070447-card-back.webp",
  },
  "6b0bab382656757ac509b922": {
    front: "6b0bab382656757ac509b922-card-front.webp",
    back: "6b0bab382656757ac509b922-card-back.webp",
  },
  "6b0bab5a2808f4b79f09afb9": {
    front: "6b0bab5a2808f4b79f09afb9-card-front.webp",
    back: "6b0bab5a2808f4b79f09afb9-card-back.webp",
  },
  "6b0bac0356b51a35830864bb": {
    front: "6b0bac0356b51a35830864bb-card-front.webp",
    back: "6b0bac0356b51a35830864bb-card-back.webp",
  },
  "6b0bac832808f4b79f09b1f4": {
    front: "6b0bac832808f4b79f09b1f4-card-front.webp",
    back: "6b0bac832808f4b79f09b1f4-card-back.webp",
  },
  "6b0bac6a68c0159c040abd40": {
    front: "6b0bac6a68c0159c040abd40-card-front.webp",
    back: "6b0bac6a68c0159c040abd40-card-back.webp",
  },
  "6b0bab2ce8363f9cf5030ba5": {
    front: "6b0bab2ce8363f9cf5030ba5-card-front.webp",
    back: "6b0bab2ce8363f9cf5030ba5-card-back.webp",
  },
  "6b0bac0503aa4f85b607063e": {
    front: "6b0bac0503aa4f85b607063e-card-front.webp",
    back: "6b0bac0503aa4f85b607063e-card-back.webp",
  },
  // Christmas long sleeves (created 2026-11-30) — unique models.
  "6b0d2207f6552889e0092492": {
    front: "6b0d2207f6552889e0092492-card-front.webp",
    back: "6b0d2207f6552889e0092492-card-back.webp",
  },
  "6b0d22197175b418ec06e5d7": {
    front: "6b0d22197175b418ec06e5d7-card-front.webp",
    back: "6b0d22197175b418ec06e5d7-card-back.webp",
  },
  "6b0d221a7175b418ec06e5d9": {
    front: "6b0d221a7175b418ec06e5d9-card-front-v2.webp",
    back: "6b0d221a7175b418ec06e5d9-card-back.webp",
  },
  // Batch 7 — gamer/entrepreneur (2026-11-30), unique models.
  "6acd9ca04713d89397013c9c": {
    front: "6acd9ca04713d89397013c9c-card-front.webp",
    back: "6acd9ca04713d89397013c9c-card-back.webp",
  },
  "6acd9ca14713d89397013c9d": {
    front: "6acd9ca14713d89397013c9d-card-front.webp",
    back: "6acd9ca14713d89397013c9d-card-back.webp",
  },
  "6ad4e7ef1d50fd443b02d131": {
    front: "6ad4e7ef1d50fd443b02d131-card-front.webp",
    back: "6ad4e7ef1d50fd443b02d131-card-back.webp",
  },
  "6ad62f6780ad32070308d274": {
    front: "6ad62f6780ad32070308d274-card-front.webp",
    back: "6ad62f6780ad32070308d274-card-back.webp",
  },
  "6ad633773c2fe90c6102b7e4": {
    front: "6ad633773c2fe90c6102b7e4-card-front.webp",
    back: "6ad633773c2fe90c6102b7e4-card-back.webp",
  },
  "6acda590a5512e09e90a4039": {
    front: "6acda590a5512e09e90a4039-card-front.webp",
    back: "6acda590a5512e09e90a4039-card-back.webp",
  },
  "6acda58ea5512e09e90a4038": {
    front: "6acda58ea5512e09e90a4038-card-front.webp",
    back: "6acda58ea5512e09e90a4038-card-back.webp",
  },
  "6acda594a5512e09e90a403b": {
    front: "6acda594a5512e09e90a403b-card-front.webp",
    back: "6acda594a5512e09e90a403b-card-back.webp",
  },
  // "To My Dear Son-in-Law" tee — Model MCP (bald dad): front 20789
  // (plain white), back 20776 (striped wall).
  "6b09cda63249c47ffd02c500": {
    front: "6b09cda63249c47ffd02c500-card-front-v3.webp",
    back: "6b09cda63249c47ffd02c500-card-back-v3.webp",
  },
  // Mombie demo group (approved by Matt 2026-11-29 as the template for
  // the storewide garment rollout) — same-model pairs, black garments,
  // front on white/plain, back in a real-life scene.
  // "Mombie T-Shirt for Women – Cute" — Model WSN: front 20742 (white
  // studio), back 28046 (park with her dog).
  "6acd9c80ad07c85ce6083528": {
    front: "6acd9c80ad07c85ce6083528-card-front-v3.webp",
    back: "6acd9c80ad07c85ce6083528-card-back.webp",
  },
  // "Mombie Crewneck Sweatshirt – Cute" — Model WSN: front 20876
  // (white), back 18054 (home scene; WSN's only scene type is holiday).
  "6acd9c843fd1ff046504828f": {
    front: "6acd9c843fd1ff046504828f-card-front-v3.webp",
    back: "6acd9c843fd1ff046504828f-card-back.webp",
  },
  // "Mombie T-Shirt for Women – Gothic" — Model WBX: front a19912
  // (true white), back 20082 (field).
  "6acd9c992c4af83f31004c35": {
    front: "6acd9c992c4af83f31004c35-card-front-fit.webp",
    back: "6acd9c992c4af83f31004c35-card-back.webp",
  },
  // "Mombie Crewneck Sweatshirt – Gothic" — Model WKA: front 18141
  // (white siding wall), back 18138 (textured wall).
  "6acd9c9d4713d89397013c99": {
    front: "6acd9c9d4713d89397013c99-card-front-v2.webp",
    back: "6acd9c9d4713d89397013c99-card-back-v2.webp",
  },
  // Batch 3 — Christmas garments (same-model pairs, black garments).
  // "Vintage Santa Christmas Sweatshirt" — Model MER: front a17731
  // (white wall), back 18053 (festive fireplace scene).
  "6b04c4c6dd767dcca50b0b46": {
    front: "6b04c4c6dd767dcca50b0b46-card-front-v3.webp",
    back: "6b04c4c6dd767dcca50b0b46-card-back-v3.webp",
  },
  // "Vintage Santa Christmas Hoodie" — Model MER: front 28747
  // (studio, background whitened), back a17733 (street).
  "6b04c4c814611034b30e0df9": {
    front: "6b04c4c814611034b30e0df9-card-front-fit.webp",
    back: "6b04c4c814611034b30e0df9-card-back.webp",
  },
  // "Vintage Sanita Christmas Sweatshirt" — Model WLE: front 21908
  // (studio, background whitened), back 28643 (urban fence scene).
  "6b04c66de6806f6d580eb460": {
    front: "6b04c66de6806f6d580eb460-card-front-v3.webp",
    back: "6b04c66de6806f6d580eb460-card-back.webp",
  },
  // "Vintage Santa Christmas T-Shirt" — Model MCH: front 28432
  // (studio, background whitened), back a15931 (sunlit street).
  "6b04c4c3dda1530587047094": {
    front: "6b04c4c3dda1530587047094-card-front-v3.webp",
    back: "6b04c4c3dda1530587047094-card-back.webp",
  },
  // "Vintage Sanita Christmas Hoodie" — Model WLS: front 24294
  // (studio), back 24311 (fire-station parking lot).
  "6b04c66f0a62aa83c9101231": {
    front: "6b04c66f0a62aa83c9101231-card-front-v2.webp",
    back: "6b04c66f0a62aa83c9101231-card-back-v2.webp",
  },
  // "Santa Knows You've Been A Bitch Hoodie" — Model WLS: front 24294
  // (studio), back 24311 (fire-station parking lot).
  "6b04c89032ab283d4e0316e3": {
    front: "6b04c89032ab283d4e0316e3-card-front-v3.webp",
    back: "6b04c89032ab283d4e0316e3-card-back-v3.webp",
  },
  // Batch 4 — Santa Knows women's tee versions (same-model pairs, black).
  // Women's Softstyle Tee — Model WBX: front a19912 transparent (true
  // white), back a20508 (office with laptop).
  "6b0baacb2656757ac509b84b": {
    front: "6b0baacb2656757ac509b84b-card-front-fit.webp",
    back: "6b0baacb2656757ac509b84b-card-back.webp",
  },
  // Women's Midweight Cotton Tee — Model WBW: front a21408 (concrete
  // wall), back 21412 (restaurant patio).
  "6b0bab2068c0159c040abad5": {
    front: "6b0bab2068c0159c040abad5-card-front-v3.webp",
    back: "6b0bab2068c0159c040abad5-card-back-v3.webp",
  },
  // Women's Cropped Tee (Lane Seven) — Model WMA1: front 32777 (true
  // white), back 32776 (café). Same pose, only the background differs.
  "6b0bab2a03aa4f85b607043c": {
    front: "6b0bab2a03aa4f85b607043c-card-front-fit.webp",
    back: "6b0bab2a03aa4f85b607043c-card-back.webp",
  },
  // Women's Favorite Tee — Model WETE: front 44312-r-el2 transparent
  // (true white, tee under an open cardigan), back 44312-r-el2 (park).
  "6b0bab5803aa4f85b60704ad": {
    front: "6b0bab5803aa4f85b60704ad-card-front-fit.webp",
    back: "6b0bab5803aa4f85b60704ad-card-back.webp",
  },
  // Women's Micro Rib Baby Tee — Model WSR: front 24657 transparent
  // (flattened to white; no true baby-tee template exists on Placeit,
  // closest is this regular women's tee), back 24656 (underpass).
  "6b0bab2403aa4f85b6070430": {
    front: "6b0bab2403aa4f85b6070430-card-front-fit.webp",
    back: "6b0bab2403aa4f85b6070430-card-back.webp",
  },
  // Women's Garment-Dyed Muscle Tee — Model WLR: front a10120
  // transparent tank (flattened to white), back 9044f (street). Both
  // sides sleeveless racerback — closest cut to a muscle tee.
  "6b0bab2803aa4f85b6070438": {
    front: "6b0bab2803aa4f85b6070438-card-front-fit.webp",
    back: "6b0bab2803aa4f85b6070438-card-back.webp",
  },
  // Women's Crop Tee (AS Colour) — Model WMA1: front 32777 transparent
  // (true white), back 32777 scene version (standing café terrace).
  // The front template is the same one the Lane Seven crop uses —
  // WMA1 has only one white crop front; the pair combination differs.
  "6b0bac0717a1077c7c028417": {
    front: "6b0bac0717a1077c7c028417-card-front-v3.webp",
    back: "6b0bac0717a1077c7c028417-card-back-v3.webp",
  },
  // Batch 6 — entrepreneur/general, produced 2026-11-29 under the strict
  // pure-white front rule (transparent templates; studio shading flattened
  // locally so the front background is fully white). Same model per pair.
  // "Ghosted by Investors" hoodie — Model MLQ: front 30542 studio,
  // back 42545 city outline scene, black hoodie.
  "6acd9ca34713d89397013c9e": {
    front: "6acd9ca34713d89397013c9e-card-front-fit.webp",
    back: "6acd9ca34713d89397013c9e-card-back.webp",
  },
  // "Ghosted by Investors" sweatshirt — Model MEBH: front 40565-r-el2
  // studio, back 39839-r-el2 restaurant scene, black sweatshirt.
  "6acd9ca84713d89397013ca0": {
    front: "6acd9ca84713d89397013ca0-card-front-fit.webp",
    back: "6acd9ca84713d89397013ca0-card-back.webp",
  },
  // "Startup Vocabulary Chart" sweatshirt — Model MEBH: front
  // 40565-r-el2, back 39839-r-el2, LIGHT sport-grey sweatshirt (the chart
  // art is dark; black would hide it). Design at 85% front / 70% back so
  // all five bars stay inside the chest.
  "6acd9ca54713d89397013c9f": {
    front: "6acd9ca54713d89397013c9f-card-front-v5.webp",
    back: "6acd9ca54713d89397013c9f-card-back-v3.webp",
  },
  // "The Walking Debt" hoodie — Model MLQ: front 30542 studio,
  // back 42545 city outline scene, black hoodie.
  "6acda58ca5512e09e90a4036": {
    front: "6acda58ca5512e09e90a4036-card-front-v3.webp",
    back: "6acda58ca5512e09e90a4036-card-back-v3.webp",
  },
  // Pre Seed LS — model MWE pair (front 4789-el1 whitened+fit; back 4742-el1
  // pink studio, different pose; no scene template exists for this model).
  "6acda58a4713d89397013cc1": {
    front: "6acda58a4713d89397013cc1-card-front.webp",
    back: "6acda58a4713d89397013cc1-card-back.webp",
  },
  // "The Walking Debt" sweatshirt — Model MEBH: front 40565-r-el2
  // studio, back 39839-r-el2 restaurant scene, black sweatshirt.
  "6acda58ca5512e09e90a4037": {
    front: "6acda58ca5512e09e90a4037-card-front-v4.webp",
    back: "6acda58ca5512e09e90a4037-card-back-v3.webp",
  },
  // "Good Coffee Zero Self Control" women's sweatshirt — Model WRADG:
  // front m39573 studio, back m39627 old-building scene, black sweatshirt.
  "6acda592a5512e09e90a403a": {
    front: "6acda592a5512e09e90a403a-card-front-fit.webp",
    back: "6acda592a5512e09e90a403a-card-back.webp",
  },

  // Artistic gamer apparel line (2026-12-05): card front = male model,
  // flip = female model — Matt's explicit exception to the same-model
  // flip rule for this line (women's tee: studio shot -> close-up shot).
  "6b138fabaaa6514818019fd7": {
    front: "6b138fabaaa6514818019fd7-card-front.webp",
    back: "6b138fabaaa6514818019fd7-card-back.webp",
  }, // Challenger Rank Art — T-Shirt
  "6b138fc91fc560002406f78c": {
    front: "6b138fc91fc560002406f78c-card-front.webp",
    back: "6b138fc91fc560002406f78c-card-back.webp",
  }, // Challenger Rank Art — Long Sleeve Tee
  "6b138fcfe4aa8b799704306c": {
    front: "6b138fcfe4aa8b799704306c-card-front.webp",
    back: "6b138fcfe4aa8b799704306c-card-back.webp",
  }, // Challenger Rank Art — Sweatshirt
  "6b138fd6fd7aa25c1309c067": {
    front: "6b138fd6fd7aa25c1309c067-card-front.webp",
    back: "6b138fd6fd7aa25c1309c067-card-back.webp",
  }, // Challenger Rank Art — Hoodie
  "6b138fdbfd7aa25c1309c076": {
    front: "6b138fdbfd7aa25c1309c076-card-front.webp",
    back: "6b138fdbfd7aa25c1309c076-card-back.webp",
  }, // Challenger Rank Art — Zip Hoodie
  "6b138fe07d5c933dc90b718f": {
    front: "6b138fe07d5c933dc90b718f-card-front.webp",
    back: "6b138fe07d5c933dc90b718f-card-back.webp",
  }, // Challenger Rank Art — Women's T-Shirt
  "6b138fecfd7aa25c1309c093": {
    front: "6b138fecfd7aa25c1309c093-card-front.webp",
    back: "6b138fecfd7aa25c1309c093-card-back.webp",
  }, // Rank 14 Grand Marshal — T-Shirt
  "6b138ff3fb78e1adde036c81": {
    front: "6b138ff3fb78e1adde036c81-card-front.webp",
    back: "6b138ff3fb78e1adde036c81-card-back.webp",
  }, // Rank 14 Grand Marshal — Long Sleeve Tee
  "6b138ff8bd6cc083700b7a52": {
    front: "6b138ff8bd6cc083700b7a52-card-front.webp",
    back: "6b138ff8bd6cc083700b7a52-card-back.webp",
  }, // Rank 14 Grand Marshal — Sweatshirt
  "6b138ffdfd363f7a470ab978": {
    front: "6b138ffdfd363f7a470ab978-card-front.webp",
    back: "6b138ffdfd363f7a470ab978-card-back.webp",
  }, // Rank 14 Grand Marshal — Hoodie
  "6b139002fd7aa25c1309c0ca": {
    front: "6b139002fd7aa25c1309c0ca-card-front.webp",
    back: "6b139002fd7aa25c1309c0ca-card-back.webp",
  }, // Rank 14 Grand Marshal — Zip Hoodie
  "6b1390081fc560002406f7e9": {
    front: "6b1390081fc560002406f7e9-card-front.webp",
    back: "6b1390081fc560002406f7e9-card-back.webp",
  }, // Rank 14 Grand Marshal — Women's T-Shirt
  "6b139018a63dee097807b5f4": {
    front: "6b139018a63dee097807b5f4-card-front.webp",
    back: "6b139018a63dee097807b5f4-card-back.webp",
  }, // Keep Calm and Blame the Jungler — T-Shirt
  "6b13901fa63dee097807b600": {
    front: "6b13901fa63dee097807b600-card-front.webp",
    back: "6b13901fa63dee097807b600-card-back.webp",
  }, // Keep Calm and Blame the Jungler — Long Sleeve Tee
  "6b139023ec5103746d0499e7": {
    front: "6b139023ec5103746d0499e7-card-front.webp",
    back: "6b139023ec5103746d0499e7-card-back.webp",
  }, // Keep Calm and Blame the Jungler — Sweatshirt
  "6b13902993b562136e061d3d": {
    front: "6b13902993b562136e061d3d-card-front.webp",
    back: "6b13902993b562136e061d3d-card-back.webp",
  }, // Keep Calm and Blame the Jungler — Hoodie
  "6b13902eda0bbcae17044243": {
    front: "6b13902eda0bbcae17044243-card-front.webp",
    back: "6b13902eda0bbcae17044243-card-back.webp",
  }, // Keep Calm and Blame the Jungler — Zip Hoodie
  "6b139032ec5103746d0499e9": {
    front: "6b139032ec5103746d0499e9-card-front.webp",
    back: "6b139032ec5103746d0499e9-card-back.webp",
  }, // Keep Calm and Blame the Jungler — Women's T-Shirt
  "6b139040fd7aa25c1309c126": {
    front: "6b139040fd7aa25c1309c126-card-front.webp",
    back: "6b139040fd7aa25c1309c126-card-back.webp",
  }, // Bronze 4 Life — T-Shirt
  "6b1390479e3745bc4f076b05": {
    front: "6b1390479e3745bc4f076b05-card-front.webp",
    back: "6b1390479e3745bc4f076b05-card-back.webp",
  }, // Bronze 4 Life — Long Sleeve Tee
  "6b13904bfb78e1adde036cf8": {
    front: "6b13904bfb78e1adde036cf8-card-front.webp",
    back: "6b13904bfb78e1adde036cf8-card-back.webp",
  }, // Bronze 4 Life — Sweatshirt
  "6b139052a2e44d23110c6f55": {
    front: "6b139052a2e44d23110c6f55-card-front.webp",
    back: "6b139052a2e44d23110c6f55-card-back.webp",
  }, // Bronze 4 Life — Hoodie
  "6b139057fb78e1adde036d03": {
    front: "6b139057fb78e1adde036d03-card-front.webp",
    back: "6b139057fb78e1adde036d03-card-back.webp",
  }, // Bronze 4 Life — Zip Hoodie
  "6b13905baaa651481801a0b5": {
    front: "6b13905baaa651481801a0b5-card-front.webp",
    back: "6b13905baaa651481801a0b5-card-back.webp",
  }, // Bronze 4 Life — Women's T-Shirt
  "6b139067fd7aa25c1309c154": {
    front: "6b139067fd7aa25c1309c154-card-front.webp",
    back: "6b139067fd7aa25c1309c154-card-back.webp",
  }, // Jungle Diff — T-Shirt
  "6b13906dda0bbcae17044276": {
    front: "6b13906dda0bbcae17044276-card-front.webp",
    back: "6b13906dda0bbcae17044276-card-back.webp",
  }, // Jungle Diff — Long Sleeve Tee
  "6b139072fd7aa25c1309c160": {
    front: "6b139072fd7aa25c1309c160-card-front.webp",
    back: "6b139072fd7aa25c1309c160-card-back.webp",
  }, // Jungle Diff — Sweatshirt
  "6b139078810e52639207e06e": {
    front: "6b139078810e52639207e06e-card-front.webp",
    back: "6b139078810e52639207e06e-card-back.webp",
  }, // Jungle Diff — Hoodie
  "6b13907efd7aa25c1309c16f": {
    front: "6b13907efd7aa25c1309c16f-card-front.webp",
    back: "6b13907efd7aa25c1309c16f-card-back.webp",
  }, // Jungle Diff — Zip Hoodie
  "6b13908226bb0f978602fbcf": {
    front: "6b13908226bb0f978602fbcf-card-front.webp",
    back: "6b13908226bb0f978602fbcf-card-back.webp",
  }, // Jungle Diff — Women's T-Shirt
  "6b139099a2e44d23110c6f9f": {
    front: "6b139099a2e44d23110c6f9f-card-front.webp",
    back: "6b139099a2e44d23110c6f9f-card-back.webp",
  }, // Support Lives Matter — T-Shirt
  "6b1390a1a2e44d23110c6fa6": {
    front: "6b1390a1a2e44d23110c6fa6-card-front.webp",
    back: "6b1390a1a2e44d23110c6fa6-card-back.webp",
  }, // Support Lives Matter — Long Sleeve Tee
  "6b1390a5a2e44d23110c6fb2": {
    front: "6b1390a5a2e44d23110c6fb2-card-front.webp",
    back: "6b1390a5a2e44d23110c6fb2-card-back.webp",
  }, // Support Lives Matter — Sweatshirt
  "6b1390ac1fc560002406f886": {
    front: "6b1390ac1fc560002406f886-card-front.webp",
    back: "6b1390ac1fc560002406f886-card-back.webp",
  }, // Support Lives Matter — Hoodie
  "6b1390b0bd6cc083700b7b01": {
    front: "6b1390b0bd6cc083700b7b01-card-front.webp",
    back: "6b1390b0bd6cc083700b7b01-card-back.webp",
  }, // Support Lives Matter — Zip Hoodie
  "6b1390b57d5c933dc90b7247": {
    front: "6b1390b57d5c933dc90b7247-card-front.webp",
    back: "6b1390b57d5c933dc90b7247-card-back.webp",
  }, // Support Lives Matter — Women's T-Shirt
  "6b1390c3da0bbcae170442fe": {
    front: "6b1390c3da0bbcae170442fe-card-front.webp",
    back: "6b1390c3da0bbcae170442fe-card-back.webp",
  }, // For The Horde — T-Shirt
  "6b1390caa2e44d23110c6ff1": {
    front: "6b1390caa2e44d23110c6ff1-card-front.webp",
    back: "6b1390caa2e44d23110c6ff1-card-back.webp",
  }, // For The Horde — Long Sleeve Tee
  "6b1390cea2e44d23110c6ffa": {
    front: "6b1390cea2e44d23110c6ffa-card-front.webp",
    back: "6b1390cea2e44d23110c6ffa-card-back.webp",
  }, // For The Horde — Sweatshirt
  "6b1390d4a63dee097807b6df": {
    front: "6b1390d4a63dee097807b6df-card-front.webp",
    back: "6b1390d4a63dee097807b6df-card-back.webp",
  }, // For The Horde — Hoodie
  "6b1390d9a63dee097807b6e4": {
    front: "6b1390d9a63dee097807b6e4-card-front.webp",
    back: "6b1390d9a63dee097807b6e4-card-back.webp",
  }, // For The Horde — Zip Hoodie
  "6b1390dd7d5c933dc90b726a": {
    front: "6b1390dd7d5c933dc90b726a-card-front.webp",
    back: "6b1390dd7d5c933dc90b726a-card-back.webp",
  }, // For The Horde — Women's T-Shirt
  "6b1390ebda0bbcae17044321": {
    front: "6b1390ebda0bbcae17044321-card-front.webp",
    back: "6b1390ebda0bbcae17044321-card-back.webp",
  }, // For The Alliance — T-Shirt
  "6b1390f2810e52639207e0b8": {
    front: "6b1390f2810e52639207e0b8-card-front.webp",
    back: "6b1390f2810e52639207e0b8-card-back.webp",
  }, // For The Alliance — Long Sleeve Tee
  "6b1390f8fd7aa25c1309c1eb": {
    front: "6b1390f8fd7aa25c1309c1eb-card-front.webp",
    back: "6b1390f8fd7aa25c1309c1eb-card-back.webp",
  }, // For The Alliance — Sweatshirt
  "6b1390febd6cc083700b7b42": {
    front: "6b1390febd6cc083700b7b42-card-front.webp",
    back: "6b1390febd6cc083700b7b42-card-back.webp",
  }, // For The Alliance — Hoodie
  "6b13910326bb0f978602fc29": {
    front: "6b13910326bb0f978602fc29-card-front.webp",
    back: "6b13910326bb0f978602fc29-card-back.webp",
  }, // For The Alliance — Zip Hoodie
  "6b139107fd7aa25c1309c201": {
    front: "6b139107fd7aa25c1309c201-card-front.webp",
    back: "6b139107fd7aa25c1309c201-card-back.webp",
  }, // For The Alliance — Women's T-Shirt
  "6b139114bd6cc083700b7b5f": {
    front: "6b139114bd6cc083700b7b5f-card-front.webp",
    back: "6b139114bd6cc083700b7b5f-card-back.webp",
  }, // Dalaran University — T-Shirt
  "6b13911b9e3745bc4f076bb6": {
    front: "6b13911b9e3745bc4f076bb6-card-front.webp",
    back: "6b13911b9e3745bc4f076bb6-card-back.webp",
  }, // Dalaran University — Long Sleeve Tee
  "6b139120bd6cc083700b7b7b": {
    front: "6b139120bd6cc083700b7b7b-card-front.webp",
    back: "6b139120bd6cc083700b7b7b-card-back.webp",
  }, // Dalaran University — Sweatshirt
  "6b139126810e52639207e0ec": {
    front: "6b139126810e52639207e0ec-card-front.webp",
    back: "6b139126810e52639207e0ec-card-back.webp",
  }, // Dalaran University — Hoodie
  "6b13912bbd6cc083700b7b92": {
    front: "6b13912bbd6cc083700b7b92-card-front.webp",
    back: "6b13912bbd6cc083700b7b92-card-back.webp",
  }, // Dalaran University — Zip Hoodie
  "6b13912fa2e44d23110c7063": {
    front: "6b13912fa2e44d23110c7063-card-front.webp",
    back: "6b13912fa2e44d23110c7063-card-back.webp",
  }, // Dalaran University — Women's T-Shirt
};

export function placeitCardFlip(productId: string): { front: string; back?: string; backVideo?: string } | undefined {
  const entry = PLACEIT_CARD_FLIPS[productId];
  if (!entry) return undefined;
  return {
    front: `${PLACEIT_BLOB_BASE}/${entry.front}`,
    back: entry.back ? `${PLACEIT_BLOB_BASE}/${entry.back}` : undefined,
    backVideo: entry.backVideo ? `${PLACEIT_BLOB_BASE}/${entry.backVideo}` : undefined,
  };
}

/**
 * Homepage-only coloured hat images (Matt, 2026-11-28): on the homepage,
 * hat cards must never show the white colourway. Each entry is the hat's
 * studio shot programmatically recoloured to one of the product's own
 * dark colourways (background, shadow and emblem untouched). Product
 * pages are NOT affected — they keep the original studio images.
 * Files live on Vercel Blob under <HAT_BLOB_BASE>/<pid>-hero-color.webp.
 */
export const HAT_BLOB_BASE = "https://8ldzqw5nhl4tvlis.public.blob.vercel-storage.com/hats";

export const COLORED_HAT_IMAGES: Record<string, string> = {
  "6b052d983deddaecb50df69e": "6b052d983deddaecb50df69e-hero-color.webp", // Dark Navy — Rank 14 Embroidered Gamer Cap - Gold Helmet Ranked P
  "6b052db4f9ea2359130acfe6": "6b052db4f9ea2359130acfe6-hero-color.webp", // Black — Grand Marshal Rank 14 Embroidered Gamer Cap - Allian
  "6b052db50491c8b4e3098ebd": "6b052db50491c8b4e3098ebd-hero-color.webp", // Dark Grey — High Warlord Rank 14 Embroidered Gamer Cap - Horde R
  "6b059303255f2587670dfe82": "6b059303255f2587670dfe82-hero-color.webp", // Navy — Jingle My Balls Trucker Hat - Funny Christmas Embroi
  "6b0594202e2a32758a07fa48": "6b0594202e2a32758a07fa48-hero-color.webp", // Black — Santa I Can Explain Trucker Hat - Funny Christmas Em
  "6b05942471915c76bb01be48": "6b05942471915c76bb01be48-hero-color.webp", // Red — Santa Comes More Than Once Trucker Hat - Funny Chris
  "6b05942579eea2dd26067952": "6b05942579eea2dd26067952-hero-color.webp", // Black — Santa's Favorite Ho Ho Ho Trucker Hat - Funny Christ
  "6b059429c326f489060ea628": "6b059429c326f489060ea628-hero-color.webp", // Evergreen — I Like My Candy Canes Extra Thick Trucker Hat - Funn
  "6b05942c0c2e2f57c80540ec": "6b05942c0c2e2f57c80540ec-hero-color.webp", // Black — Santa Fill My Holes Trucker Hat - Funny Christmas Em
  "6b059f90c7365a73120b92ed": "6b059f90c7365a73120b92ed-hero-color.webp", // Dark Navy — Rank 13 Embroidered Gamer Cap - Gold Helmet Ranked P
  "6b059f91c7365a73120b92f1": "6b059f91c7365a73120b92f1-hero-color.webp", // Black — Field Marshal Rank 13 Embroidered Gamer Cap - Allian
  "6b059f9279eea2dd260686e9": "6b059f9279eea2dd260686e9-hero-color.webp", // Dark Grey — Warlord Rank 13 Embroidered Gamer Cap - Horde Ranked
  "6b059f941a2e320a920c93c3": "6b059f941a2e320a920c93c3-hero-color.webp", // Dark Navy — Rank 12 Embroidered Gamer Cap - Gold Helmet Ranked P
  "6b059f951a2e320a920c93c7": "6b059f951a2e320a920c93c7-hero-color.webp", // Black — Marshal Rank 12 Embroidered Gamer Cap - Alliance Ran
  "6b059f9729eb11b76c027147": "6b059f9729eb11b76c027147-hero-color.webp", // Dark Grey — General Rank 12 Embroidered Gamer Cap - Horde Ranked
  "6b05a45d29eb11b76c02769a": "6b05a45d29eb11b76c02769a-hero-color.webp", // Dark Navy — Rank 11 Embroidered Gamer Cap - Gold Fist Ranked PvP
  "6b05a45e5712d1b06103bd13": "6b05a45e5712d1b06103bd13-hero-color.webp", // Black — Commander Rank 11 Embroidered Gamer Cap - Alliance R
  "6b05a4605d6fc846fa091c2f": "6b05a4605d6fc846fa091c2f-hero-color.webp", // Dark Grey — Lieutenant General Rank 11 Embroidered Gamer Cap - H
  "6b05a4615712d1b06103bd17": "6b05a4615712d1b06103bd17-hero-color.webp", // Dark Navy — Rank 10 Embroidered Gamer Cap - Gold Fist Ranked PvP
  "6b05a463c326f489060eb851": "6b05a463c326f489060eb851-hero-color.webp", // Black — Lieutenant Commander Rank 10 Embroidered Gamer Cap -
  "6b05a46479eea2dd26068c32": "6b05a46479eea2dd26068c32-hero-color.webp", // Dark Grey — Champion Rank 10 Embroidered Gamer Cap - Horde Ranke
  "6b05a4661a2e320a920c98bc": "6b05a4661a2e320a920c98bc-hero-color.webp", // Dark Navy — Rank 9 Embroidered Gamer Cap - Shield and Sword Rank
  "6b05a4675712d1b06103bd23": "6b05a4675712d1b06103bd23-hero-color.webp", // Black — Knight-Champion Rank 9 Embroidered Gamer Cap - Allia
  "6b05a4691a2e320a920c98c1": "6b05a4691a2e320a920c98c1-hero-color.webp", // Dark Grey — Centurion Rank 9 Embroidered Gamer Cap - Horde Ranke
  "6b05a46ac326f489060eb858": "6b05a46ac326f489060eb858-hero-color.webp", // Dark Navy — Rank 8 Embroidered Gamer Cap - Sword and Bars Ranked
  "6b05a46c79eea2dd26068c3b": "6b05a46c79eea2dd26068c3b-hero-color.webp", // Black — Knight-Captain Rank 8 Embroidered Gamer Cap - Allian
  "6b05a46dc326f489060eb85e": "6b05a46dc326f489060eb85e-hero-color.webp", // Dark Grey — Legionnaire Rank 8 Embroidered Gamer Cap - Horde Ran
  "6b05a46f5712d1b06103bd33": "6b05a46f5712d1b06103bd33-hero-color.webp", // Dark Navy — Rank 7 Embroidered Gamer Cap - Sword and Bar Ranked 
  "6b05a470c326f489060eb86b": "6b05a470c326f489060eb86b-hero-color.webp", // Black — Knight-Lieutenant Rank 7 Embroidered Gamer Cap - All
  "6b05a4715d6fc846fa091c50": "6b05a4715d6fc846fa091c50-hero-color.webp", // Dark Grey — Blood Guard Rank 7 Embroidered Gamer Cap - Horde Ran
  "6b05a473c7365a73120b986c": "6b05a473c7365a73120b986c-hero-color.webp", // Dark Navy — Rank 6 Embroidered Gamer Cap - Sword Ranked PvP Hat
  "6b05a4745d6fc846fa091c56": "6b05a4745d6fc846fa091c56-hero-color.webp", // Black — Knight Rank 6 Embroidered Gamer Cap - Alliance Ranke
  "6b05a476889aabe3d803a110": "6b05a476889aabe3d803a110-hero-color.webp", // Dark Grey — Stone Guard Rank 6 Embroidered Gamer Cap - Horde Ran
  "6b05a4783a5ece913d030ba3": "6b05a4783a5ece913d030ba3-hero-color.webp", // Dark Navy — Rank 5 Embroidered Gamer Cap - Three Chevron Ranked 
  "6b05a479255f2587670e1175": "6b05a479255f2587670e1175-hero-color.webp", // Black — Sergeant Major Rank 5 Embroidered Gamer Cap - Allian
  "6b05a47b1a2e320a920c98e0": "6b05a47b1a2e320a920c98e0-hero-color.webp", // Dark Grey — First Sergeant Rank 5 Embroidered Gamer Cap - Horde 
  "6b05a47c5d6fc846fa091c70": "6b05a47c5d6fc846fa091c70-hero-color.webp", // Dark Navy — Rank 4 Embroidered Gamer Cap - Two Chevron Ranked Pv
  "6b05a47eddedb0d8590c4929": "6b05a47eddedb0d8590c4929-hero-color.webp", // Black — Master Sergeant Rank 4 Embroidered Gamer Cap - Allia
  "6b05a47f5d6fc846fa091c77": "6b05a47f5d6fc846fa091c77-hero-color.webp", // Dark Grey — Senior Sergeant Rank 4 Embroidered Gamer Cap - Horde
  "6b05a4811a2e320a920c98e9": "6b05a4811a2e320a920c98e9-hero-color.webp", // Dark Navy — Rank 3 Embroidered Gamer Cap - Three Chevron Ranked 
  "6b05a4831a2e320a920c98eb": "6b05a4831a2e320a920c98eb-hero-color.webp", // Black — Sergeant Rank 3 Embroidered Gamer Cap - Alliance Ran
  "6b05a484ddedb0d8590c492e": "6b05a484ddedb0d8590c492e-hero-color.webp", // Dark Grey — Sergeant Rank 3 Embroidered Gamer Cap - Horde Ranked
  "6b05a486c326f489060eb88f": "6b05a486c326f489060eb88f-hero-color.webp", // Dark Navy — Rank 2 Embroidered Gamer Cap - Two Chevron Ranked Pv
  "6b05a4873deddaecb50e83b6": "6b05a4873deddaecb50e83b6-hero-color.webp", // Black — Corporal Rank 2 Embroidered Gamer Cap - Alliance Ran
  "6b05a489ddedb0d8590c4939": "6b05a489ddedb0d8590c4939-hero-color.webp", // Dark Grey — Grunt Rank 2 Embroidered Gamer Cap - Horde Ranked Ha
  "6b05a48a5d6fc846fa091c93": "6b05a48a5d6fc846fa091c93-hero-color.webp", // Dark Navy — Rank 1 Embroidered Gamer Cap - Chevron Ranked PvP Ha
  "6b05a48cfb3b556d1c044522": "6b05a48cfb3b556d1c044522-hero-color.webp", // Black — Private Rank 1 Embroidered Gamer Cap - Alliance Rank
  "6b05a48d5d6fc846fa091c98": "6b05a48d5d6fc846fa091c98-hero-color.webp", // Dark Grey — Scout Rank 1 Embroidered Gamer Cap - Horde Ranked Ha
  "6b05ade5704aab0a6e013dd9": "6b05ade5704aab0a6e013dd9-hero-color.webp", // Dark Navy — Warrior Class Embroidered Gamer Cap - WoW Class Icon
  "6b05ade71a2e320a920ca2c3": "6b05ade71a2e320a920ca2c3-hero-color.webp", // Black — Paladin Class Embroidered Gamer Cap - WoW Class Icon
  "6b05ade8fb3b556d1c044dd0": "6b05ade8fb3b556d1c044dd0-hero-color.webp", // Dark Grey — Hunter Class Embroidered Gamer Cap - WoW Class Icon 
  "6b05adee90b1001612030abd": "6b05adee90b1001612030abd-hero-color.webp", // Dark Navy — Death Knight Class Embroidered Gamer Cap - WoW Class
  "6b05adefe50eaed630032f10": "6b05adefe50eaed630032f10-hero-color.webp", // Black — Shaman Class Embroidered Gamer Cap - WoW Class Icon 
  "6b05adf1704aab0a6e013dfc": "6b05adf1704aab0a6e013dfc-hero-color.webp", // Dark Grey — Mage Class Embroidered Gamer Cap - WoW Class Icon Ha
  "6b05adf41a2e320a920ca2df": "6b05adf41a2e320a920ca2df-hero-color.webp", // Dark Navy — Warlock Class Embroidered Gamer Cap - WoW Class Icon
  "6b05adf63deddaecb50e8d10": "6b05adf63deddaecb50e8d10-hero-color.webp", // Black — Monk Class Embroidered Gamer Cap - WoW Class Icon Ha
  "6b05adf731943397db0ecc45": "6b05adf731943397db0ecc45-hero-color.webp", // Dark Grey — Druid Class Embroidered Gamer Cap - WoW Class Icon H
  "6b05adf91a2e320a920ca2e1": "6b05adf91a2e320a920ca2e1-hero-color.webp", // Dark Navy — Demon Hunter Class Embroidered Gamer Cap - WoW Class
  "6b05adfac326f489060ec196": "6b05adfac326f489060ec196-hero-color.webp", // Black — Evoker Class Embroidered Gamer Cap - WoW Class Icon 
  "6b05af2831943397db0ecda7": "6b05af2831943397db0ecda7-hero-color.webp", // Charcoal — For the Horde Trucker Hat - WoW Embroidered Gamer Sn
  "6b05af2a79eea2dd260696e6": "6b05af2a79eea2dd260696e6-hero-color.webp", // Navy — For the Alliance Trucker Hat - WoW Embroidered Gamer
  "6b05af2c79eea2dd260696e7": "6b05af2c79eea2dd260696e7-hero-color.webp", // Black — Lok'tar Ogar Trucker Hat - WoW Embroidered Gamer Sna
  "6b05af2e71915c76bb01dba4": "6b05af2e71915c76bb01dba4-hero-color.webp", // Charcoal — Zug Zug Trucker Hat - WoW Embroidered Gamer Snapback
  "6b05af3079eea2dd260696ec": "6b05af3079eea2dd260696ec-hero-color.webp", // Navy — You Are Not Prepared Trucker Hat - WoW Embroidered G
  "6b05af323deddaecb50e8e75": "6b05af323deddaecb50e8e75-hero-color.webp", // Black — Leeroy Jenkins Trucker Hat - WoW Embroidered Gamer S
  "6b05af3490b1001612030c53": "6b05af3490b1001612030c53-hero-color.webp", // Charcoal — Raid Dad Trucker Hat - WoW Embroidered Gamer Snapbac
  "6b05af35255f2587670e1c1a": "6b05af35255f2587670e1c1a-hero-color.webp", // Navy — Corpse Run Trucker Hat - WoW Embroidered Gamer Snapb
  "6b05b36579eea2dd26069c43": "6b05b36579eea2dd26069c43-hero-color.webp", // Black — Alliance Lion Crest Embroidered Gamer Cap - WoW Fact
  "6b05b36779eea2dd26069c48": "6b05b36779eea2dd26069c48-hero-color.webp", // Dark Grey — Alliance Lion Crest Badge Embroidered Gamer Cap - Wo
  "6b05b3693581405ccc0bfc37": "6b05b3693581405ccc0bfc37-hero-color.webp", // Dark Navy — Helm of Domination Embroidered Gamer Cap - WoW Lich 
  "6b05b36ae50eaed63003351a": "6b05b36ae50eaed63003351a-hero-color.webp", // Black — Frostmourne Embroidered Gamer Cap - WoW Legendary Sw
  "6b05b36c3581405ccc0bfc38": "6b05b36c3581405ccc0bfc38-hero-color.webp", // Dark Grey — Ashbringer Embroidered Gamer Cap - WoW Legendary Swo
  "6b05b36dc326f489060ec750": "6b05b36dc326f489060ec750-hero-color.webp", // Dark Navy — Doomhammer Embroidered Gamer Cap - WoW Legendary Ham
  "6b05b36e31943397db0ed1f0": "6b05b36e31943397db0ed1f0-hero-color.webp", // Black — Thunderfury Embroidered Gamer Cap - WoW Legendary Sw
  "6b05b3703deddaecb50e9338": "6b05b3703deddaecb50e9338-hero-color.webp", // Dark Grey — Murloc Embroidered Gamer Cap - WoW Murloc Hat
  "6b05b3713deddaecb50e933b": "6b05b3713deddaecb50e933b-hero-color.webp", // Dark Navy — Hearthstone Embroidered Gamer Cap - WoW Hearthstone 
  "6b05b3733deddaecb50e933e": "6b05b3733deddaecb50e933e-hero-color.webp", // Black — Tank Role Embroidered Gamer Cap - WoW Raid Role Hat
  "6b05b374fb3b556d1c04543d": "6b05b374fb3b556d1c04543d-hero-color.webp", // Dark Grey — Healer Role Embroidered Gamer Cap - WoW Raid Role Ha
  "6b05b376704aab0a6e0144dd": "6b05b376704aab0a6e0144dd-hero-color.webp", // Dark Navy — DPS Role Embroidered Gamer Cap - WoW Raid Role Hat
  "6b05b3770e49f511120925f9": "6b05b3770e49f511120925f9-hero-color.webp", // Black — Dwarf Race Crest Embroidered Gamer Cap - WoW Race Ha
  "6b05b379c326f489060ec759": "6b05b379c326f489060ec759-hero-color.webp", // Dark Grey — Night Elf Race Crest Embroidered Gamer Cap - WoW Rac
  "6b05b37ac326f489060ec75b": "6b05b37ac326f489060ec75b-hero-color.webp", // Dark Navy — Gnome Race Crest Embroidered Gamer Cap - WoW Race Ha
  "6b05b37b3deddaecb50e934a": "6b05b37b3deddaecb50e934a-hero-color.webp", // Black — Orc Race Crest Embroidered Gamer Cap - WoW Race Hat
  "6b05b37d3a5ece913d031af0": "6b05b37d3a5ece913d031af0-hero-color.webp", // Dark Grey — Forsaken Race Crest Embroidered Gamer Cap - WoW Race
  "6b05b37f31943397db0ed201": "6b05b37f31943397db0ed201-hero-color.webp", // Dark Navy — Tauren Race Crest Embroidered Gamer Cap - WoW Race H
  "6b05b3800e49f51112092605": "6b05b3800e49f51112092605-hero-color.webp", // Black — Troll Race Crest Embroidered Gamer Cap - WoW Race Ha
  "6b05b3823a5ece913d031af4": "6b05b3823a5ece913d031af4-hero-color.webp", // Dark Grey — Blood Elf Race Crest Embroidered Gamer Cap - WoW Rac
  "6b05b3833deddaecb50e9354": "6b05b3833deddaecb50e9354-hero-color.webp", // Dark Navy — Draenei Race Crest Embroidered Gamer Cap - WoW Race 
  "6b05b38579eea2dd26069c74": "6b05b38579eea2dd26069c74-hero-color.webp", // Black — Pandaren Race Crest Embroidered Gamer Cap - WoW Race
  "6b07140517eaf170f100e235": "6b07140517eaf170f100e235-hero-color.webp", // Charcoal — Iron Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07140d17eaf170f100e249": "6b07140d17eaf170f100e249-hero-color.webp", // Black — Bronze Rank Printed Trucker Hat - LoL Gamer Cap
  "6b0714170a19c3bd3009cc29": "6b0714170a19c3bd3009cc29-hero-color.webp", // Charcoal — Silver Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07142272b7651d8a0d0250": "6b07142272b7651d8a0d0250-hero-color.webp", // Black — Gold Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07142a2bf7b856ae0a0f6f": "6b07142a2bf7b856ae0a0f6f-hero-color.webp", // Charcoal — Platinum Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07143366474dee8f056c57": "6b07143366474dee8f056c57-hero-color.webp", // Black — Emerald Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07143c72b7651d8a0d027f": "6b07143c72b7651d8a0d027f-hero-color.webp", // Charcoal — Diamond Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07144617eaf170f100e298": "6b07144617eaf170f100e298-hero-color.webp", // Black — Master Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07144f94da02a36208af1c": "6b07144f94da02a36208af1c-hero-color.webp", // Charcoal — Grandmaster Rank Printed Trucker Hat - LoL Gamer Cap
  "6b07145894da02a36208af2a": "6b07145894da02a36208af2a-hero-color.webp", // Black — Challenger Rank Printed Trucker Hat - LoL Gamer Cap
  "6b072abd7cf00fd59d01a9b4": "6b072abd7cf00fd59d01a9b4-hero-color.webp", // Charcoal — Rank 1 Printed Trucker Hat - WoW Gamer Cap
  "6b072ac43654ea26a402108a": "6b072ac43654ea26a402108a-hero-color.webp", // Black — Rank 2 Printed Trucker Hat - WoW Gamer Cap
  "6b072aca078b6146180c036b": "6b072aca078b6146180c036b-hero-color.webp", // Charcoal — Rank 3 Printed Trucker Hat - WoW Gamer Cap
  "6b072ad1fde4b92e8a047d2c": "6b072ad1fde4b92e8a047d2c-hero-color.webp", // Black — Rank 4 Printed Trucker Hat - WoW Gamer Cap
  "6b072ad7fbd2e149af00e096": "6b072ad7fbd2e149af00e096-hero-color.webp", // Charcoal — Rank 5 Printed Trucker Hat - WoW Gamer Cap
  "6b072adea9e4052d7300f8c9": "6b072adea9e4052d7300f8c9-hero-color.webp", // Black — Rank 6 Printed Trucker Hat - WoW Gamer Cap
  "6b072ae488dd636bed078c95": "6b072ae488dd636bed078c95-hero-color.webp", // Charcoal — Rank 7 Printed Trucker Hat - WoW Gamer Cap
  "6b072aeb31aa8d3ed10b1883": "6b072aeb31aa8d3ed10b1883-hero-color.webp", // Black — Rank 8 Printed Trucker Hat - WoW Gamer Cap
  "6b072af1c6bc73e2d805a622": "6b072af1c6bc73e2d805a622-hero-color.webp", // Charcoal — Rank 9 Printed Trucker Hat - WoW Gamer Cap
  "6b072af7ee8120dbb70b9f8b": "6b072af7ee8120dbb70b9f8b-hero-color.webp", // Black — Rank 10 Printed Trucker Hat - WoW Gamer Cap
  "6b072afea9e4052d7300f8e1": "6b072afea9e4052d7300f8e1-hero-color.webp", // Charcoal — Rank 11 Printed Trucker Hat - WoW Gamer Cap
  "6b072b033654ea26a40210da": "6b072b033654ea26a40210da-hero-color.webp", // Black — Rank 12 Printed Trucker Hat - WoW Gamer Cap
  "6b072b0ac6bc73e2d805a636": "6b072b0ac6bc73e2d805a636-hero-color.webp", // Charcoal — Rank 13 Printed Trucker Hat - WoW Gamer Cap
  "6b072b11fbd2e149af00e0c1": "6b072b11fbd2e149af00e0c1-hero-color.webp", // Black — Rank 14 Printed Trucker Hat - WoW Gamer Cap
};

export function coloredHatImage(productId: string): string | undefined {
  const file = COLORED_HAT_IMAGES[productId];
  return file ? `${HAT_BLOB_BASE}/${file}` : undefined;
}
