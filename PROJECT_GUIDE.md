# Printstore project guide

Wear The Risk is a print-on-demand storefront for original apparel, mugs, art prints, accessories, and home décor. Shoppers browse Printify products, sign in through Firebase, pay through Stripe-hosted Checkout, and follow production and shipments in their account. Operators browse Printify blueprints here; artwork/product publishing and most operational administration happen outside this application.

Verified: **2026-10-12** (America/Toronto). Inspected commit: **`193e1b2a66dcc82357eeb9b90f69e3900f9a7b7c`**. The working tree was clean before the original documentation change. Scoped follow-up verification on 2026-10-12 at `2655d90e8d250a4518f04a78f1c0b5f319833aae` covered Firebase client configuration and the home email-preferences section; existing user changes to `package.json` were preserved.

Evidence labels: **Code-verified** means supported by inspected source/configuration, not a successful live integration test. **Historically reported** means a Git commit description, with implementation differences checked where specified. **Unverified** means no local evidence establishes the claim. Unless otherwise labeled, descriptions below are code-verified. No environment values, customer records, credentials, or personal data were inspected for this guide.

## Read first

1. `AGENTS.md`: mandatory version-specific Next.js guidance. Read the relevant installed documentation in `node_modules/next/dist/docs/` before writing code; retain its generated instruction block. `CLAUDE.md` references `AGENTS.md`.
2. This guide's **Critical flows**, **Access rules**, and **Limitations** before touching orders, reviews, or authentication.
3. `package.json`, `.env.local.example`, `src/app/layout.tsx`, and `src/components/providers.tsx` for runtime, configuration, shared shell, and client state.
4. `src/lib/printify/client.ts`, `src/app/api/checkout/route.ts`, and `src/lib/orders/fulfillment.ts` for catalog, payment, and production boundaries.
5. Use **Task-to-files and verification** to read only the files relevant to the task. `README.md` is a brief Turkish starter description; its Firestore product model is not the current storefront catalog source.

## Stack and infrastructure

Single Next.js App Router application, TypeScript, React, Tailwind CSS, Firebase Auth/Firestore, Firebase Admin, Stripe SDK, and server-side Printify REST API (`/v1`). No separate backend service, queue worker, SQL database, or custom deployment pipeline is tracked.

| Package | Declared in `package.json` | Resolved in `package-lock.json` |
| --- | --- | --- |
| Next.js / eslint-config-next | `16.3.0` | `16.3.0` |
| React / React DOM | `19.2.8` | `19.2.8` |
| @next/third-parties | `^16.3.1` | `16.3.1` |
| Firebase / Firebase Admin | `^12.17.1` / `^13.6.0` | `12.17.1` / `13.6.0` |
| Stripe | `^22.5.0` | `22.5.0` |
| Tailwind CSS | `^4.1.14` | `4.3.3` |
| TypeScript / ESLint | `^5.9.2` / `^9.36.0` | `5.9.3` / `9.39.5` |

Node engine is `>=20.19.0`; `.nvmrc` selects Node 22. npm scripts invoke the executable in `$NODE`, which must be set. `tsconfig.json` enables strict checking, bundler resolution, and `@/*` → `src/*`. `postcss.config.mjs` uses `@tailwindcss/postcss`; `eslint.config.mjs` uses Next core-web-vitals and TypeScript rules.

Firebase browser setup exposes Auth, Firestore, Storage, and an optional analytics helper; no current upload flow uses Storage, and `firebaseAnalytics()` is not called by application code. Server libraries use `server-only`. Admin SDK uses explicit service-account credentials and bypasses Firestore client rules, so API handlers must enforce access themselves.

Vercel is named in policy copy, `/api/region` reads its geo header, and `.vercel` is ignored. **Unverified:** actual hosting account, deployment target, regions, Firebase project/database location, production credentials, tax registrations, webhook subscriptions, analytics delivery, and provider dashboard settings. No tracked `vercel.json`, `.firebaserc`, CI workflow, Dockerfile, hosting configuration, or emulator configuration establishes these.

## Repository map and routes

| Path | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Global metadata/JSON-LD, Google fonts, catalog-derived navigation, providers, header/footer, GA4 |
| `src/app/globals.css` | Theme variables, storefront styling, responsive rules, menu/account/tracking layouts |
| `src/components/providers.tsx` | `Providers`, `useAuth`, `useCart`; Firebase auth subscription and browser cart |
| `src/lib/catalog/{categories,storefront,product-seo}.ts` | Canonical category mapping, request-memoized `getStorefrontCatalog()`, product metadata and structured-data builders |
| `src/lib/catalog/collections.ts` | Theme ("shop by mood") collections: keyword matchers over title + Printify tags, `activeCollections()`, `newArrivals()`, seasonal flag |
| `src/lib/printify/client.ts` | Typed product/blueprint/provider/order models and API methods |
| `src/lib/firebase/{client,admin,customer,action-settings,models}.ts` | Browser/server SDKs, token verification, profile persistence, email action links, starter models |
| `src/lib/stripe/server.ts` | Lazy singleton `stripe()` |
| `src/lib/orders/fulfillment.ts` | `fulfillPaidCheckout()` and Printify production submission |
| `src/lib/reviews/server.ts`, `src/lib/seo.ts` | Published reviews for structured data; URLs, plain text, descriptions, safe JSON-LD |
| `public/images/{logo,logo2,logo3,fav}.png`, `public/favicon.ico`, `public/og-printstore.png` | Branding and social image assets; OG image uses Wear The Risk branding |
| `firestore.rules`, `firestore.indexes.json`, `firebase.json` | Client access policy and Firestore deployment configuration; no composite indexes declared |
| `scripts/configure-printify-webhooks.mjs` | Refreshes four remote Printify order webhook subscriptions |

Page files follow `src/app/<route>/page.tsx`:

| URL | Behavior / collaborating files |
| --- | --- |
| `/` | Dynamic statement-first home: rotating announcement ticker, `StatementHero` with rotating brand lines and rotating Christmas model photography (see the 2026-11-24 follow-up), one horizontal product rail per active collection (4 visible, arrow buttons to scroll), new-arrivals rail, weekly phrase spotlight, product-type grid, story, newsletter |
| `/shop` | All-products listing: every product in the store, product-type filter chips, sort + 12-per-page pagination, CollectionPage/ItemList JSON-LD |
| `/collections/[slug]` | Theme collection page (`productsForCollection`); 12 per page; same sort/page controls and `collection-page` styling as categories; 404 for unknown/empty collections; CollectionPage + breadcrumb JSON-LD |
| `/search` | Server product search over title + tags (`q` param, all terms must match); `sort=new` shows latest 24; noindex, follow |
| `/categories/[slug]` | `CategoryPage`; category products, eight per page; `sort=price-low`, `price-high`, `name`, default upstream order; `page` query |
| `/products/[productId]` | `ProductPage`, `generateMetadata`; published product, all-image gallery (main image + horizontally scrollable thumbnail strip, selected thumbnail auto-scrolls into view), available variants, `AddToCart`, `ProductReviews`. Variant picker (2026-10-16): color swatches + size buttons built from Printify option dimensions via exported `variantAttributes()`; switching color keeps size when available else first available size; unavailable combos render disabled; single-dimension or single-variant products fall back to the previous dropdown/hidden selector. |
| `/cart` | Browser cart, quantity selector 1–10, removal and subtotal |
| `/checkout` | Client auth/cart gates and POST to checkout API; address/phone collected at Stripe |
| `/checkout/success` | Server checks `session_id`, confirms payment, attempts fulfillment; `ClearPaidCart` runs only for confirmed paid sessions |
| `/login`, `/register`, `/forgot-password` | `AuthForm`; Firebase email/password and reset emails; login/register honor `next` query |
| `/auth/action` | Suspense-wrapped `FirebaseActionHandler`; reset/verification codes and continuation |
| `/account` | `AccountDashboard`; profile, consent, order history, security emails, sign out, mail-based privacy request |
| `/track-order` | `OrderTracker`; signed-in user's orders, local ID search, expandable details, 60-second refresh and manual refresh |
| `/admin/catalog` | Read-only blueprint browser; `q` searches title/brand/model, 24 per page |
| `/admin/catalog/[blueprintId]` | Blueprint detail, `provider` selection, colors/sizes/decoration; no product creation action |
| `/about`, `/faq`, `/shipping`, `/privacy`, `/terms` | Static brand/help/policy copy; FAQ accordion and FAQPage JSON-LD |

API implementations are `src/app/api/<URL suffix>/route.ts`:

| Method / URL | Access and effect |
| --- | --- |
| `POST /api/checkout` | Firebase bearer token with UID/email; validates cart, creates Stripe session, stores pending order, returns hosted URL |
| `POST /api/stripe/webhook` | Raw-body Stripe signature; records payment/refund events, triggers paid fulfillment, deduplicates by event ID |
| `POST /api/printify/webhook` | Raw-body HMAC `x-pfy-signature`, optional shop-ID mismatch check; retrieves live order and updates matching stored orders |
| `GET /api/orders` | Firebase UID ownership query, up to 100; may reconcile payment/submit production, fetches live Printify data; private/no-store |
| `GET /api/orders/[orderId]` | UID ownership; 404 for missing/other owner's order, 409 until Printify ID exists; live detail, private/no-store |
| `GET /api/products/[productId]/reviews` | Public published reviews, up to 100, count/average |
| `POST /api/products/[productId]/reviews` | Firebase UID/email and purchase eligibility; one immediately published review per user/product |
| `GET /api/region` | Public; returns `x-vercel-ip-country` or null; private/no-store |

Additional endpoints: `src/app/sitemap.ts` → `/sitemap.xml` (includes active theme collections), `src/app/robots.ts` → `/robots.txt`, `src/app/llms.txt/route.ts` → `/llms.txt` (lists theme collections; brand name corrected to Wear The Risk).

## Design system

`src/app/globals.css` defines the mobile-first Wear The Risk theme, restyled 2026-11-23 after the Adanola design system: Carbon Ink `#000000`, Paper White `#ffffff`, Warm Fog `#f0efe7` surfaces, Soft Mist `#e5e7eb` hairlines, secondary text `#333333`, and no accent colour (the former red `#d91521` is retired; `--coral` now aliases black). Cards and images are square, buttons and inputs use a 4px radius, surfaces are flat with no shadows, and the header centres the wordmark between left navigation and right utilities. `layout.tsx` loads only Inter with `display: swap` (Favorit substitute; body tracking 0.025em). Legacy serif variables alias the sans font; legacy emerald Tailwind theme colors map to the monochrome brand colors. Semantic error/success feedback remains distinct.

Home (`src/app/page.tsx`) uses a concise statement hero whose visual panel rotates Christmas product model photography, category navigation, eight featured product cards, a production explanation, and email-preferences link. Pastel category circles, decorative stamps/orbits, and repeated editorial sections are removed. Cards show uncropped product images and three-line titles; prices remain CAD. Product detail uses one main image plus a row of thumbnails; clicking the main image opens a fullscreen viewer (black backdrop, image fills the screen, ‹ › / arrow-key navigation, Esc or backdrop click closes); variant selection and purchase controls precede the collapsible product details/care section. Category pages expose the actual sort control and pagination; the previous nonfunctional subcategory/style filter surfaces are removed.

Mobile defaults: stacked hero, two-column products, horizontally scrollable category links, 44–48px primary touch controls, 16px form inputs, full-height menu, and a two-column footer link grid. `min-width:650px` adds three-column products and horizontal action groups; 900px adds desktop navigation and split hero; 1100px uses four product columns. Account/checkout/tracking keep their functional layouts with neutral styling, readable mobile controls, and tighter corner radii. Footer preserves small `logo2` and large `logo3` (460px max). Browser widths 320/390px were checked for page overflow; menu supports focus containment, Escape, focus return, and scroll restoration. A skip link targets root `#main-content`; visible focus outlines and reduced-motion rules are shared.

UI follow-up verified 2026-10-12: live catalog home/category, product detail, cart and sign-in layouts checked through local Chrome; lint, TypeScript and Webpack production-build checks passed (`node node_modules/next/dist/bin/next build --webpack`). The final default Turbopack rebuild hit an environment port-binding restriction (`Operation not permitted`), including with escalation; no bundler setting was changed. Webpack needed network access for the existing Google Font and passed with that access. Authenticated account/payment/fulfillment behavior was not exercised for a visual redesign. Product sourcing, cart operations, API authentication, price validation and production rules are preserved.

Logo follow-up (2026-10-12, inspected baseline `17062f9099c0380abe628edf9301c1d49300c266`): user-supplied Wear The Risk `logo.png` (1536×1024, transparent) is statically imported by header/menu and Firebase action pages; `logo2.png` (1254×1254, opaque white background) is statically imported for the small upper footer logo. The large lower `.footer-wordmark` uses user-supplied `logo3.png`, with width capped at 460px and constrained to the available footer width (updated 2026-10-12). Original supplied images are preserved. Intrinsic dimensions and content-hashed static imports replace the previous fixed 800×150 assumptions; responsive CSS sizes the stacked marks without stretching. Footer no longer uses duplicate filtered/clip-path image layers. Favicon uses an imagegen-derived black/red WR monogram on a light square background, exported to `public/images/fav.png` (512×512) and `public/favicon.ico` (16/32/48), with metadata URLs versioned `v=3`. Header/footer/action-logo accessible names use Wear The Risk; some policy/support copy still uses the former store name; global SEO identity was subsequently updated to Wear The Risk. Focused ESLint and diff whitespace checks passed; header, footer, and menu logos were visually checked in local Chrome. No production deployment was performed.

OG follow-up (2026-10-12): `public/og-printstore.png` was replaced with an imagegen-created Wear The Risk social banner (1200×630): black/red logo on warm white, dark apparel detail, and “Original designs. Made to order.” Root Open Graph/Twitter image URLs now use `?v=2`, and image alt text reflects the new branding. Export dimensions and visual content were checked; focused metadata lint passed. This image is a brand illustration, not evidence of a currently purchasable SKU.

Product SEO follow-up (2026-10-12): user confirmed **weartherisk.com** as the canonical domain. `src/lib/seo.ts`, `.env.local.example`, local public origin, root branding and webhook-script fallback now use it. Configure the same public origin in deployment; domain/DNS reachability and Google indexing remain unverified. `product-seo.ts` provides product-specific absolute titles, decoded/word-truncated descriptions, default-first images, canonical/OG/Twitter tags, real SKU/prices/stock, and breadcrumbs. Products with recognized option dimensions use `ProductGroup`/`hasVariant`; others use `Product`. Shipping/return nodes are shared by ID to keep large variant schemas compact; rates reflect one-item CAD shipping (free at $75, otherwise $7.99), CA/US destinations and the published 2–5 handling / 5–10 transit-day estimates. Multi-item checkout totals determine actual free shipping. No GTINs, reviews, ratings, expiry dates, materials or availability are invented. Gallery and purchase state follow variant URLs; out-of-stock options cannot be purchased. Metadata/page product lookup is React-memoized, and markup is server-rendered.

Read-only catalog audit found **57 published products, 2,137 enabled valid-price variants, 50 ProductGroups and 7 Products**, with no missing source titles/descriptions/images or duplicate generated titles/descriptions. Build exposed 6.8 MB catalog responses exceeding Next.js's 2 MB cache limit; product pagination was reduced to ten and the largest audited response is ~1.56 MB. `npm run check:seo` runs regression checks; `npm run audit:seo` reads every Printify product using local configuration and writes `/tmp/weartherisk-product-seo-audit.json` without credentials/customer data. `node scripts/check-product-pages.mjs <local-origin>` checks rendered titles, canonicals, H1, social image, variant offers, resolved policy references and sitemap membership against that audit. After deployment, use Google's Rich Results Test and Search Console URL Inspection; these have not been run against the new live domain. No production deploy or Printify product mutation is part of this change. Rendered production HTML passed for all 57 products with zero issues and complete sitemap membership. Four representative variant deep links across Product/ProductGroup pages preselected the matching option and price while retaining the parent canonical. Lint, TypeScript, regression checks and the final Webpack production build passed; the temporary test server was stopped.

Statement-homepage follow-up (2026-10-15, inspected baseline `5f7d2982d820d293fc73c6c6325193589ab28a99`): brand sells statements, not product types, so the home page was rebuilt statement-first. New: rotating announcement ticker (replaces static bar), `StatementHero` client component (rotating brand lines + 3 featured products, dots, pause on hover), shop-by-mood theme collection cards, seasonal spotlight section (renders only when a seasonal collection has products), horizontal new-arrivals rail (8 latest by `updated_at`), weekly "phrase of the week" spotlight (deterministic ISO-week rotation), and product-type grid retained below. Header gains a desktop search field, a "Shop by mood" desktop nav link, a drawer search form, and a mood link in the mobile menu. New routes `/collections/[slug]` and `/search` (server-side title+tag search, noindex). `src/lib/catalog/collections.ts` defines 8 theme collections (6 everyday + 2 seasonal) with keyword matchers over title + Printify tags; groups form automatically as products are added/tagged — tagging guide documented in the file header. Empty placeholder subcategories removed from `categories.ts` (they were unrendered dead data). Sitemap and `/llms.txt` include active collections. ESLint clean; `tsc --noEmit` error set identical to baseline (pre-existing missing generated Next types only); `next build` compiles but prerendering `/sitemap.xml` requires live Printify credentials (environmental, unchanged from baseline). Collection matching unit-checked with mock products. No production deployment performed.

Copy-positioning follow-up (2026-10-15, same baseline): per owner direction, customer-facing "made to order" / "print on demand" / "mass-produced" framing was removed from all storefront surfaces (home, hero, ticker, collections, categories, product page, FAQ, policies, metadata, SEO descriptions, footer). Positioning is now "the studio designs finished statement pieces; customers choose, not customize." Operational fulfillment through Printify is unchanged — only the customer-facing story changed. Review eligibility bug fixed in the same pass: purchase check now accepts `paid`, `in_fulfillment` and `fulfillment_failed` (previously only `paid`, which locked real buyers out of reviewing seconds after payment).

Image-delivery follow-up (2026-11-23): newly added products' photos stopped rendering on the storefront while older products looked fine. Audit of all 54 catalog products (1,525 image URLs) showed every source image healthy on Printify's CDN; the failure was Vercel's image optimizer returning `402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED` for any not-yet-cached transformation (quota exhausted) — cached images kept serving, new ones broke. Fix: `images.unoptimized: true` in `next.config.ts`; Next Image now serves Printify CDN URLs directly (mockups are ~85KB, so the performance cost is small). If the Vercel plan/quota situation changes, removing that flag restores optimized delivery.

## Catalog and business rules

- `THEME_COLLECTIONS` (in `src/lib/catalog/collections.ts`) is the merchandising layer: each collection matches keywords against product title + Printify tags with word boundaries (case-insensitive), so "pet" does not match "competitive" and "ghost" does not match "ghosted". A collection can also set `excludeKeywords` to keep products out (used by Halloween to exclude pumpkin/mummy/ghost faces and bags/mugs, which have their own collections). Only non-empty collections render anywhere (home rails, sitemap, llms.txt); `activeCollections()` preserves the defined order. On the homepage every active collection renders as a horizontal product rail (`CollectionRail` client component: 4 products visible on desktop, ‹ › buttons + swipe to scroll, "View all" links to `/collections/[slug]`). To add a product to a collection, tag it in Printify with one of the collection's keywords — no code change needed. New keywords/collections are added by editing the table once. Seasonal cross-exclusions (2026-11-26): the Halloween family (halloween, pumpkin-face, ghost, mummy-face) excludes christmas/xmas/santa so e.g. a Candy Canes Christmas hat stays out of Halloween, Christmas excludes halloween/pumpkin/mummy, and Ghost also excludes investor/investors/startup/entrepreneur so the "Ghosted by Investors" startup hoodies stay in Entrepreneur only; `themeSlugForProduct()` likewise checks entrepreneur before halloween. The homepage hero shows Christmas apparel model slides picked from the catalog (see the 2026-11-24 follow-up).
- Hat studio image override (2026-11-26): Printify does not accept external gallery images, so AI studio sets for 141 hats are hosted on Vercel Blob (store `weartherisk-blob`, base URL in `STUDIO_BLOB_BASE`) as `<productId>-<angle>.webp` (angles: hero, front, side, back, detail; web-sized, max 1200px). `STUDIO_SET_VARIANTS` in `src/lib/printify/studio-sets.ts` maps product id → the variant the set depicts. `normalizeHatImages()` in `src/lib/printify/client.ts` prepends the five studio shots (hero marked default) ahead of the Printify mockups, so cards and the product gallery lead with the studio set; other variants keep their Printify images first. To extend: upload the five files to the Blob store under `hats/` and add one entry in `studio-sets.ts`.
- `getPrintifyProducts()` fetches every shop product page (10/page, remaining pages in parallel) and returns only `visible` products. Enabled, valid-price variants determine displayed options; unavailable options are labeled out of stock and cannot be purchased. Available variants determine the starting price when any are available. Product missing/hidden becomes 404; transient Printify failures remain server errors rather than misleading 404/noindex responses; home/layout catalog errors fall back to empty data.
- `STORE_CATEGORIES` is the canonical blueprint mapping: `t-shirts` displays **Apparel**, plus `mugs`, `art-prints`, `accessories`, `home-living`. Blueprint ID or title/tag regex can match; matching categories can overlap. Unmatched blueprints receive generated categories using blueprint title, first tag, or ID and collision-aware slugs. Layout navigation hides empty categories when products exist.
- Prices are interpreted as integer CAD minor units; display divides by 100. Regional footer labels do not change storefront prices. Stripe Adaptive Pricing is requested for supported local checkout currencies.
- Server checkout accepts 1–20 cart entries, integer quantity 1–10, product string ID and numeric integer variant ID. Repeated additions can exceed the client selector's limit; server rejects invalid quantities. Product/variant visibility and price are revalidated from the Printify helper, never trusted from browser totals.
- Standard shipping: CAD 799 minor units below merchandise subtotal 7500, otherwise free. Stripe calculates exclusive taxes. Delivery estimate at Checkout is 5–10 business days; shipping copy separately describes 2–5 production days. Delivery countries are CA/US.
- Policy copy states made-to-order change-of-mind returns are generally unavailable, damage/defect claims within 30 days, and cancellation after production is not guaranteed. These are published policies, not automated claim/cancellation enforcement or verified service guarantees. Facilities vary by product/partner; footer's Canada wording is not proof all production occurs in Canada.
- No local artwork editor, personalization flow, publishing action, refund/cancel dashboard, moderation UI, or mailing-list service is implemented. Address model/helpers/styles remain, but current account UI has only profile/orders/security and Checkout sends only cart items.

## Data models and access rules

Firestore is document-based. Current writers in route handlers are authoritative; `src/lib/firebase/models.ts` contains starter contracts (`Product`, `ProductVariant`, `Provider`, `Order`, `UserProfile`, `collections`) that differ from live data. In particular its currencies TRY/USD/EUR omit CAD, its variants use string IDs, and its order status union omits checkout/fulfillment states. Do not use these types as a migration/schema specification.

| Collection / key | Important current fields and relationships |
| --- | --- |
| `users/{Firebase UID}` | `displayName`, `phone`, `email`, `marketingConsent`, `addresses`, `updatedAt`; owner profile saved with merge. Rules additionally permit `photoURL`, `privacyRequest`, `createdAt`; no role field permitted on client writes. Profile creation need not set `createdAt`. Address helpers cap at ten; fields include ID/label, recipient, phone, street/city/region/postalCode, CA/US country, `isDefault`. |
| `orders/{Stripe Checkout session ID}` | `userId` → Auth UID; `email`, `status`, `currency`, `subtotal`, `shippingTotal`, `total`, `items[]`, `stripeCheckoutSessionId`, creation/update timestamps. Items: `productId` → Printify product, numeric `variantId`, quantity/title/variantTitle/`unitAmount`/image. Initial amounts are CAD pre-tax estimates. |
| Order payment additions | `paymentStatus`, `stripePaymentIntentId`, `stripeCustomerId`, `customerDetails`, `stripeShippingDetails`, `amountSubtotal`, `amountTotal`, `totalDetails`, `paidAt`; Stripe settled currency/totals take precedence in order API responses. |
| Order fulfillment additions | `printifyOrderId`, `printifyStatus`, `printifyCreatedAt`, `printifySentToProductionAt`, `printifyFulfilledAt`, `printifyShipments`, `fulfillmentUpdatedAt`, `fulfillmentCompletedAt`, `fulfillmentLeaseUntil`, `fulfillmentAttempts`, `fulfillmentLastError`, test-mode `fulfillmentSkippedReason`. Shipments include carrier/number/URL/delivery date. |
| `productReviews/{productId}_{UID}` | Product/user relationship; rating 1–5, title (3–100), body (10–2000), authorName, verifiedPurchase, status `published`, timestamps. Text trimmed/whitespace-normalized; update preserves creation timestamp. Public responses expose author name and a review ID containing UID. Bulk imports use IDs `{productId}_import_{row}` via `scripts/import-reviews.mjs` (see “Review imports” below). |
| `stripeWebhookEvents/{event ID}` | Event type and processed timestamp; marker written after successful processing |
| `printifyWebhookEvents/{event ID}` | Type, Printify order ID, received timestamp; marker after successful processing |

Starter catalog collections `products`, `productVariants`, `providers` exist in types/rules/README, but current storefront reads Printify instead. Starter product relationships are providerId/variantIds and variant.productId/providerVariantId; provider types include Printful/manual without corresponding active integrations.

`firestore.rules` client permissions:

- Products/variants: public read, no write. Providers: no read/write.
- Users: owner-only read/create/update; allowed-key list and address count ≤10, delete denied. No comprehensive field-type/address validation.
- Orders: signed-in user can create a document with their own `userId`, read their own documents, never update/delete. **Important:** create does not restrict other fields; a client could forge order status/items. Server review eligibility trusts these records; see limitations.
- Reviews: no direct client access; public reads/authenticated writes occur through Admin-backed APIs. Webhook event collections and other unmatched paths have no client grant.
- No implemented admin role authorization. Blueprint pages under `/admin` are accessible without an auth check; robots exclusions are not access control.

## Critical flows

**Authentication:** `Providers` listens to `onAuthStateChanged(firebaseAuth())`; `AuthForm` uses Firebase email/password register/login/reset. Registration UI requires six characters; custom reset handler requires eight characters with a letter and number. Account security sends verification/reset emails; verified email is not required to checkout. Server requests use `Authorization: Bearer <Firebase ID token>`; `verifyFirebaseToken()` returns null for missing/invalid/expired tokens; configuration and upstream verification failures throw server errors rather than masquerading as signed-out users. Admin/web project IDs must match, and an empty Admin project ID falls back to the web project ID. No server session cookie or route middleware/proxy is implemented. Order access is UID-based despite tracker copy referring to email matching.

**Cart:** `printstore-cart-v2` in localStorage stores `CartItem[]` with product/variant identity, display data, integer price and quantity. `Providers` removes legacy `printstore-cart` on initialization. Cart persists across sign-in/out and is not scoped to UID. `AddToCart` merges matching product/variant and Buy now navigates to Checkout.

**Payment:** `/checkout` refreshes its ID token with `getIdToken(true)`, posts only product/variant/quantity with a fresh UUID idempotency header, then redirects to Stripe. API verifies catalog, computes base shipping, requests automatic tax and adaptive pricing, collects shipping address/phone, creates recovery-enabled session, links UID through metadata/client reference, and stores pending order under session ID. Header keys must match 16–200 alphanumeric/underscore/hyphen characters; otherwise fallback hash includes UID/cart and minute bucket. Success/cancel origins come from request URL, not `SITE_URL`.

**Payment confirmation:** Stripe webhook verifies signature on raw body. Handles completed/async succeeded, async failed, expired, and `charge.refunded`; refunds update status but do not cancel Printify production. Paid events retrieve current session, store payment facts, then call `fulfillPaidCheckout`. `/checkout/success?session_id=...` independently retrieves Stripe session and calls fulfillment when paid; it has no UID ownership check, returns generic confirmation, and clears cart only after payment confirmation. Account `/api/orders` also reconciles eligible pending/processing/paid/failed orders lacking a Printify ID. Thus GET order reads can produce external side effects.

**Fulfillment:** `fulfillPaidCheckout()` retrieves Stripe payment state first. Unpaid returns without production; `livemode=false` writes `test_payment_paid`, records skip reason, and creates no Printify order. Live mode requires stored order, acquires transaction lease (two minutes), increments attempts, then retrieves existing Printify ID or scans up to 100 order pages by external ID (Stripe session ID) before creating. Recipient/address/email/phone come from confirmed Stripe data. Creates standard-shipping order with shipping notifications enabled, snapshots ID, submits production unless already sending/in production/partially fulfilled/fulfilled, refreshes state, and clears lease. Failure writes `fulfillment_failed` and bounded error string and rethrows. This is duplicate mitigation, not a verified exactly-once guarantee.

**Notifications/tracking:** Firebase sends account emails. Printify order creation requests shipping notification; actual partner delivery is unverified. No application SMTP/transactional-email integration exists. Printify webhook authenticates `sha256=` HMAC using constant-time comparison and updates snapshots. Order list/detail fetch live Printify orders with no-store; list falls back to checkout-shaped data if live lookup fails. `OrderTracker` polls every 60 seconds and shows retailer amounts instead of Printify production costs; non-CAD fulfilled unit prices are omitted to avoid displaying CAD item prices as converted prices.

## Environment variables

Use `.env.local.example` as a names-only setup template; never commit `.env.local` or server secrets. `NEXT_PUBLIC_` settings are browser-visible. The template includes `NEXT_PUBLIC_SITE_URL=https://weartherisk.com`.

| Names | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web app/API identification and Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase project/app identification |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Web SDK storage/messaging configuration; both required by current initialization |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | Optional Firebase analytics configuration, distinct from hardcoded GA4 component |
| `FIREBASE_PROJECT_ID` | Admin project; falls back to public project ID |
| `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Server service-account credentials; escaped newlines normalized by `adminApp()` |
| `PRINTIFY_API_TOKEN`, `PRINTIFY_SHOP_ID` | Server API authorization and target shop; required even for catalog helper configuration |
| `PRINTIFY_WEBHOOK_SECRET` | Shared HMAC secret for webhook handler and registration script |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Server Stripe client and webhook signature verification |
| `NEXT_PUBLIC_SITE_URL` | Canonical/structured-data/sitemap/robots origin and Printify webhook registration origin; defaults to the user-confirmed `https://weartherisk.com` in `src/lib/seo.ts` |
| `NODE` | Shell executable path used by every npm script; set with `export NODE="$(command -v node)"` |

## SEO, analytics, performance, caching

`layout.tsx` defines title template, en-CA metadata, OG/Twitter cards, favicon and OnlineStore/WebSite JSON-LD. Home emits ItemList; categories emit CollectionPage/ItemList/breadcrumbs; products emit Product/offers/breadcrumbs and actual published review aggregate when available; FAQ emits FAQPage. `safeJsonLd()` escapes `<`; descriptions strip HTML and truncate to 160 characters. Product URLs use Printify IDs, not starter slugs. Variant `?variant=<id>` URLs preselect stock, price, images and cart option; all variants canonicalize to the parent product.

`sitemap.ts` includes all published products/populated categories and five informational pages with 300-second revalidation. It uses source update dates when valid and fails on a catalog outage instead of returning an incomplete successful sitemap. `robots.ts` excludes admin/API/account/cart/checkout/auth URLs and provides named crawler rules. Account/tracking/auth/cart/checkout set noindex metadata; admin pages have no explicit noindex metadata (robots disallow alone does not guarantee removal from search). `/llms.txt` lists live categories/products with public CDN cache headers (`s-maxage=300`, stale-while-revalidate 3600).

GA4 is mounted globally through `GoogleAnalytics` in `layout.tsx` with a hardcoded measurement ID; no custom ecommerce events, consent gate/banner, or environment switch is implemented. Privacy copy describes analytics. Firebase analytics helper is separate and unused.

Printify helpers request 300-second product revalidation and 3600-second blueprint/provider/variant revalidation; order reads/writes use no-store. Home and API handlers explicitly use `force-dynamic`. Effective product-cache reuse also depends on route/framework behavior; Checkout calls the same product helper rather than explicitly fetching uncached prices. There is no webhook-driven catalog invalidation. Firestore review reads are not explicitly cached. `next.config.ts` permits remote images only from two Printify image hosts; Next Image handles responsive sizes/priority assets. Fonts use Next font loading. Root layout fetches catalog for navigation on every render path; large catalog/order queries and repeated polling can increase external calls.

## Local setup, commands, deployment

Typical setup (instructions only; not executed for this documentation):

```sh
nvm use
export NODE="$(command -v node)"
npm ci
cp .env.local.example .env.local
npm run dev
```

Fill environment settings privately. Firebase Console must have matching Web App, email/password Auth, Firestore database, authorized development/production domains, and email templates/action handler configuration compatible with `/auth/action`; remote configuration is unverified. Configure server service account, Printify shop/token, and Stripe test-mode credentials for development. Next defaults to local port 3000 unless overridden.

| Command | Effect / requirements |
| --- | --- |
| `npm run dev` | Next development server |
| `npm run build` | Production build; Next font download and catalog rendering may need network/configuration |
| `npm run start` | Serve existing production build |
| `npm run lint` | ESLint whole repository |
| `"$NODE" node_modules/typescript/bin/tsc --noEmit` | Optional type check; generated Next route types must exist from dev/build/typegen |
| `firebase deploy --only firestore --project <project-id>` | Deploy rules/indexes using separately installed/authenticated Firebase CLI; README also lists command without project flag |
| `node scripts/import-reviews.mjs <file.csv> [--dry-run]` | Bulk-import product reviews into `productReviews`. Needs Firebase Admin env (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) from env or `.env.local`. Doc IDs `{productId}_import_{row}` make re-runs idempotent; blank rows skipped. Always `--dry-run` first. Only genuine reviews. |
| `npm run setup:printify-webhooks` | Loads `.env.local`, deletes matching topic/URL subscriptions and recreates them remotely; operational mutation, not a read-only check |

Printify script registers `order:updated`, `order:sent-to-production`, `order:shipment:created`, `order:shipment:delivered` at site origin + `/api/printify/webhook`. Stripe subscription must cover handler events above at `/api/stripe/webhook`; no registration script is tracked. Configure deployment environment before build/runtime, publicly reachable webhook URLs, and consistent Firebase project credentials. No application deployment command is defined beyond build/start; production hosting setup must be confirmed before deployment. No automated test suite or `test` script is tracked.

## Previous changes and troubleshooting

The original guide had no prior incident conversation available. A later user report included a deployed Firebase configuration error and a mixed-content warning; see the scoped troubleshooting note below. Commit subjects report fixes, but do not establish observed production symptoms or root causes. The following implementation changes were verified from diffs; causes remain **unverified** unless reproduced.

| Historical evidence | Verified implementation / current behavior | If the issue recurs |
| --- | --- | --- |
| `91b6146`, historically reported “stripe json error fix” | Checkout changed direct JSON parsing to text-first parsing with empty/non-JSON handling; guards remain | Check HTTP status/content type and `[checkout]` / `[api/checkout]` logs; establish server failure before assuming a JSON bug |
| `6782f21`, historically reported “stripe fix” | Admin initialization replaced project-only setup with explicit `cert()` credentials and missing-settings checks | Verify server credential names, matching project, private-key newline format; initialization errors previously appeared as unauthorized; current checkout returns 503 / CHECKOUT_NOT_CONFIGURED for configuration failures |
| `a32476d`, historically reported “sign in problem” | Header distinguished signed-out login/register links and signed-in Account; this was a navigation change, not proof Auth itself failed | Check Firebase Auth state and header loading separately; current header/drawer show Login, registration is linked on login page |
| `193e1b2`, historically reported “stripe and order details fix” | Removed local shipping-address payload in favor of Stripe collection; added adaptive pricing, currency-aware order display and timed refresh | Verify confirmed Stripe collected shipping/address/phone and stored currency/totals; do not restore the older form unintentionally |

Scoped follow-up (2026-10-12): the user reported that `https://weartherisk.vercel.app/` throws missing Firebase settings for all six required browser fields. Local required variables were checked for nonempty presence without outputting values. `src/lib/firebase/client.ts` uses static `NEXT_PUBLIC_FIREBASE_*` references, which Next.js embeds during build; `.env.local` is Git-ignored and does not configure a Git-based Vercel build. **Unverified:** remote project settings and why the deployed build lacked those values. Set the seven public Firebase variables in the matching Vercel environment, rebuild/redeploy, then check Firebase authorized domains for the deployment hostname. The client error now explains both local and build-environment configuration. The reported mixed-content endpoint matched the home form action; that form was replaced with an internal account-preferences link. Live resolution requires deployment and was not verified. Extension-like content/injected script warnings are separate; their source should be checked in browser DevTools or an extensions-disabled session.

Checkout authentication follow-up (2026-10-12): user reported `POST /api/checkout` returning 401 while signed in. **Verified local cause:** `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` were empty; old `verifyFirebaseToken()` caught the Admin initialization failure and returned null, producing “Sign in is required.” Admin setup now throws `FirebaseAdminConfigurationError` for missing/invalid credentials and mismatched server/web project IDs; Checkout maps it to 503 with `CHECKOUT_NOT_CONFIGURED`. Missing/invalid/expired token still returns 401, while upstream verification failures remain server failures. Checkout forces a fresh client ID token before submitting. Order detail now catches server verification/setup failures inside its JSON error boundary. Focused mocked checks cover missing bearer, missing credentials, project mismatch, empty-ID fallback, valid/invalid/expired token and upstream failures; lint and TypeScript passed. **Local setup follow-up:** the user supplied a service-account file, and its three required fields were imported into ignored `.env.local` without exposing values. Project matching, private-key parsing and local Firebase Admin initialization passed. Restart development after this change; deployed environments still need their own server settings. Real authenticated Checkout remains unverified; no Stripe session or production order was created during diagnosis.

Stripe Tax test-mode failure (reported and diagnosed 2026-10-12): the production checkout log supplied by the user showed `StripeInvalidRequestError` because Stripe's test-mode head office address was missing or invalid. The application requests `automatic_tax: { enabled: true }` in `src/app/api/checkout/route.ts`; Stripe rejected session creation before redirect. **Verified cause from supplied log:** Stripe Tax account setup, not the browser inspector's unload-policy warning. Required fix: save a valid business/head-office address in the same Stripe account's test-mode Tax settings (`https://dashboard.stripe.com/test/settings/tax`), then retry Checkout. Keep automatic tax enabled; do not silently remove it or invent an address. No application change or Vercel redeploy is required for that account-setting fix. **Unverified:** completion of Stripe setup and successful retry; the separate reviews API failure is not explained by this Stripe error.

Current code troubleshooting (not claims of past incidents):

- Empty shop/404: inspect Printify token/shop/visibility and upstream errors; several catalog catches show empty UI without surfacing cause. Check requested cache age and supported image hostname for image failures.
- Profile permission denied: compare deployed rules with `firestore.rules`; verify UID owner and allowed keys. `customerErrorMessage()` specifically points to publishing updated rules. No need to add client-writable roles.
- Checkout unavailable: check Firebase Admin, Stripe credentials/configuration, Printify availability/variant/price, tax settings, and server log prefix. Rejected cart returns 400/409; missing auth returns 401.
- Paid but no production: inspect `paymentStatus`, `status`, lease, attempt count, `fulfillmentLastError`, Printify ID/external ID and test-mode skip reason. A paid test session intentionally creates no production order. Account refresh can retry eligible live orders; verify existing external order before manual resubmission.
- Stale shipment: validate webhook URL/secret/topic/shop, signature and marker records; compare live Printify fetch. Printify webhook failures return 500 for retry; invalid signature 401; absent secret 503. Stripe invalid/missing signature returns 400.
- Review rejected for paid purchase: check exact stored `status` and 100-order query limit; current eligibility defect is described below.

## Limitations and unresolved details

Code-verified gaps; impact beyond the source is unverified:

- Reviews accept only `order.status === "paid"`; fulfillment normally changes it to `in_fulfillment` (test mode to `test_payment_paid`), so legitimate buyers can be blocked. Owner-created Firestore orders can also forge this eligibility because create rules do not validate payment facts. No moderation workflow or rate limit exists.
- `OrderTracker.statusLabel()` matches generic `/failed/` before `fulfillment_failed`, making the later retry label unreachable and displaying a payment-failure label for fulfillment failures.
- Webhook existence checks and marker writes are not atomic; lease only blocks concurrent acquisition while there is no Printify ID. No worker/scheduler retries independently; retries depend on webhook redelivery/success page/order reads. Printify lookup stops after 100 pages. Late/out-of-order events and concurrent fulfillment are not proven safe.
- Checkout session creation precedes Firestore persistence; partial failures can leave remote sessions without local orders. Reusing an idempotency key still merges pending fields/timestamps into the stored document. UI generates a new key per submission rather than retaining it across retries.
- Success page confirms arbitrary supplied Stripe session ID without ownership check; generic output avoids customer detail, but it can trigger fulfillment and clear the visiting browser's cart. Cart load/clear initialization timing is not integration-tested.
- Orders/reviews query an unordered subset of at most 100 documents then sort in memory; this does not guarantee latest 100. Printify refresh failure returns pending-shaped data without saved shipment/address details.
- Category “Featured” sorting means upstream order, not measured popularity. Category page number is not clamped to last page. Home shows the first eight products and links populated category directories for further browsing.
- Home links to account email preferences; the old placeholder `mailto:` newsletter form was removed after a mixed-content warning. Consent can be saved in the profile, but no mailing-list delivery service is implemented. Support/privacy addresses differ across account and policy copy. No address-book UI, automated privacy deletion/export, automated retention policy, or messaging consent enforcement exists.
- localStorage cart parse/storage failure has no user-facing recovery and parsed entries have no client schema validation. Cart is shared between accounts on a browser. Login `next` destination is used without an explicit internal-path allowlist.
- Remote catalog/analytics/auth/tax/webhook/deployment settings and live tests were not verified. No performance measurements, security audit, or policy/legal review was performed. A tracked `firebase-debug.log` exists; do not copy diagnostic contents into documentation or infer deployment success from it.

## Task-to-files and verification

| Task | Read/edit first | Appropriate verification after a behavior change |
| --- | --- | --- |
| Theme/navigation/branding | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/site-{header,footer}.tsx`, `public/images/` | Desktop/mobile layouts, menu dismissal/scroll restoration, keyboard navigation, logo/image fit |
| Catalog/category behavior | `src/lib/catalog/{categories,storefront,collections}.ts`, `src/lib/printify/client.ts`, `src/app/page.tsx`, category/product/collection/search pages | Visible/hidden products, unknown blueprints, availability, sorting/pagination, empty/error states, SEO consistency |
| Auth/profile/email actions | `src/components/{providers,auth-form,account-dashboard,firebase-action-handler}.tsx`, `src/lib/firebase/`, `firestore.rules` | Signed-out/loading/auth states, owner access, invalid/expired codes, profile save, rules against proposed fields |
| Cart/checkout/pricing | `src/components/{providers,add-to-cart,clear-paid-cart}.tsx`, cart/checkout pages, checkout route | Persistence, quantities, server rejection of invalid/unavailable items, threshold shipping, Stripe test payment/cancel/confirmation |
| Fulfillment/payment webhooks | `src/lib/orders/fulfillment.ts`, Stripe/Printify webhook routes, `src/lib/printify/client.ts` | Mock/test-mode payment checks, duplicate/failure/retry cases, signature rejection, no test-mode production; avoid real production costs |
| Order history/tracking | Both orders routes, `src/components/order-tracker.tsx` | Cross-user 404/401, settled totals/currency, live/fallback status, multiple shipments, polling and retry side effects |
| Reviews | Reviews route, `src/lib/reviews/server.ts`, `src/components/product-reviews.tsx`, product page, rules | Purchase eligibility across fulfillment states, ownership/update key, validation, public-only output, actual JSON-LD ratings |
| SEO/analytics/policies | `src/lib/seo.ts`, root/page metadata, sitemap/robots/llms routes, informational pages | Canonicals, actual generated structured data and crawl lists, noindex, analytics/consent behavior, policy/checkout agreement |
| Infrastructure/dependencies | `package.json`, lockfile, `.nvmrc`, config files, `.env.local.example`, webhook script | Supported Node/script execution, environment names, build/runtime separation; approve actual remote changes within task scope |

Preserve these invariants unless a task explicitly changes them: server credentials stay server-only; authorize UID ownership on Admin-backed customer APIs; verify raw webhook signatures before processing; validate server catalog prices/variants; do not submit production for unpaid/test-mode sessions; retain duplicate mitigation; do not clear unpaid carts; keep CAD minor units and settled currency/totals distinct; synchronize shipping thresholds/countries with policy/SEO copy; escape JSON-LD; preserve Next.js instructions and unrelated user changes.

For application changes, run lint/type/build checks appropriate to scope and focused manual or mocked flow checks; builds may need network and service configuration. No tests/builds/integration calls were run for this documentation-only task. Verification consisted of source/config/lockfile inspection, selected Git diffs, repository-path checks and documentation diff review.

## Maintaining this guide

Future agents must update this guide in the same change when architecture, routes, models, business rules, environment names, integrations, commands, or operational behavior changes. Reverify the affected source, revise the date/inspected commit, and remove obsolete statements or explicitly mark them historical. A commit hash records the inspected baseline, not necessarily the later documentation commit. Keep task references and known issues aligned with fixes; distinguish code evidence from reported symptoms and live verification. Never add secret values, credentials, customer records, or personal data. Keep `AGENTS.md` pointing here and retain existing documentation.

Seasonal reorder + Christmas hero follow-up (2026-11-24): `collections.ts` gains a `christmas` theme collection (keywords christmas/xmas/santa, seasonal) placed FIRST in `THEME_COLLECTIONS`; the four Halloween collections (pumpkin-face, ghost, mummy-face, halloween) move to the END of the rail order, after bags and mugs. The homepage hero's right panel is no longer empty: `page.tsx` builds up to 3 hero slides from Christmas apparel (mugs/totes excluded) using each product's best modelled shot by camera label (person-1 > person-front > duo-2 > person-2 > person-3 > lifestyle), tees first; `StatementHero` cover-fills the photo with a caption bar and pagination bars above it, rotating with the statement lines every 6s. Style follows the category norm (bright studio model photography, smiling model, slogan readable). ESLint + tsc clean; build compiles (only the known sitemap/Printify-credentials prerender failure).

Hero + homepage rail order follow-up (2026-11-28, owner direction): the hero now rotates exactly four slides — one Christmas apparel model shot, the WoW Rank 14 embroidered trucker hat, the LoL Challenger embroidered trucker hat, and the Dad Stuff "10 Rules" tee. All four slides use the products' own Printify mockups with their backgrounds intact (`mockupImageFor` in `page.tsx`: front shot of the chosen colourway) — never AI studio shots or background-cut model composites in the hero. The previous WoW picks (Helm of Domination, Grand Marshal, For the Horde Trucker) were dropped because they depict the white colourway; hero hats are the black colourway (the WoW/LoL picks resolve their colourway via `STUDIO_SET_VARIANTS`). Homepage rail order is now explicit in `HOMEPAGE_COLLECTION_SLUGS`: christmas, wow, league-of-legends, dad-stuff, entrepreneur, then the product-type rails; Halloween remains a live collection but no longer renders on the homepage.

Apparel-only theme collections follow-up (2026-11-24, owner direction): theme collections are clothing-only. `collections.ts` defines `NON_APPAREL_KEYWORDS` (mug, tumbler, tote, bag, backpack, duffel, magnet) and every theme collection (christmas, entrepreneur, gamer, pumpkin-face, ghost, mummy-face, halloween) excludes them, so non-apparel products appear only in their own collections: `mugs` (mug/tumbler), `bags` (tote/bag/backpack/duffel) and a new `car-magnets` collection (keyword magnet, placed after mugs). Verified against the live catalog titles: no non-apparel product remains in a theme collection; Christmas keeps its 9 apparel products; both car magnets land in car-magnets (the brake-test magnet previously had no collection).

Hats collection follow-up (2026-11-24, owner direction): new `hats` product-type collection in `collections.ts` (keywords hat/cap/trucker, placed after car-magnets). Hats are apparel, so they still appear in theme collections too (the 8 embroidered Christmas trucker hats are in both Christmas and Hats). Verified against the live catalog: Hats holds exactly 11 products — the 8 Christmas truckers plus the 3 Rank 14 embroidered gamer caps; no false positives from the word-boundary matcher.

SEO/GEO consistency follow-up (2026-11-24): full audit found the technical base already strong (rich ProductGroup/Offer/shipping/returns schema, aggregateRating + reviews when a product has published reviews, FAQPage schema, image sitemap entries, AI crawlers allowed, llms.txt generated from the live catalog, /search noindex). Three fixes: (1) `SITE_URL` default is now `https://www.weartherisk.com` — the apex 308-redirects to www, so canonicals, sitemap, robots and llms.txt previously pointed at redirecting URLs; if Vercel sets `NEXT_PUBLIC_SITE_URL`, it must hold the www value too. (2) Static pages (FAQ, About, Shipping, Privacy, Terms) now define their own openGraph url/title/description instead of inheriting the homepage's og:url. (3) robots.txt AI-crawler rules extended to ChatGPT-User, Claude-SearchBot, Perplexity-User, Google-Extended, CCBot, Meta-ExternalAgent and Applebot-Extended, and their allow lists now include `/collections/`.

All-products page follow-up (2026-11-25): new `/shop` route lists EVERY product in the store (the nav's Products menu only linked 4 product-type collections, so most product types were unreachable from the menu). The page reuses the collection-page pattern (type filter chips derived from titles, sort select, 12-per-page pagination, CollectionPage + ItemList + Breadcrumb JSON-LD). Header: the desktop Products toggle now links to `/shop` and its dropdown starts with "All Products"; the mobile drawer's "Shop all" also points to `/shop` (was the `/#shop` homepage anchor, which only shows featured products). `/shop` added to the sitemap (priority 0.9) and to llms.txt Important pages.

Products-menu follow-up (2026-11-25): the header Products dropdown now lists every product type from the `/shop` type taxonomy (Apparel, Caps, Trucker hats, Mugs, Tumblers, Bags, Phone cases, Stickers & decals, Car magnets, Accessories) under "All Products"; each type links to `/shop?type=…`. The `/shop` page gained a second filter row, "Collection", using `themeSlugForProduct` (All collections / Halloween / Christmas / Entrepreneur / WoW / LoL), so a product type is presented categorized by collection — the same grouping the product-collection pages use. The mobile drawer product links mirror the dropdown. The `/collections/hats|mugs|bags|car-magnets` pages remain live and unchanged.

Mobile logo follow-up (2026-11-25): on screens under 900px the header logo now sits at the left edge (`.header-inner` becomes `auto 1fr`, logo in column 1) instead of the centered desktop placement; the utility nav stays right. Desktop header unchanged.

Performance pass (2026-11-25): the homepage was `force-dynamic` and serialized whole Printify products into every rail (9.8 MB HTML, ~5 s TTFB). It is now ISR (`revalidate = 300`, matching the Printify data-cache TTL) and its rails/cards receive slim `CardProduct` DTOs (`src/lib/catalog/card.ts`: id, title, default image, from-price) with each rail capped at 16 items — "View all" still leads to the full collection page. `getPrintifyProducts` now pages at `limit=100` (the API maximum) instead of 50, so a cold catalog fetch is a handful of requests. Product cards elsewhere already render server-side and were left alone.

Deployment note (2026-11-25): the first ISR build appeared slow to roll out on Vercel; this line retriggers a fresh deployment.

Deployment bisect (2026-11-25): the ISR homepage build and the retrigger both failed on Vercel (per the GitHub commit status) while the previous commit had deployed fine. The homepage is back to `force-dynamic` and `getPrintifyProducts` back to `limit=50` to isolate the cause; the CardProduct DTO slimming stays. Once a build is green again, restore one change at a time and watch the commit status.

Perf diagnosis (2026-11-25, evening): with the DTO slimming live the homepage HTML fell 11.6 MB -> 236 KB, but TTFB stayed ~7 s on every catalog page (product pages too; static /about ~1.4 s). Cause: `getPrintifyProducts` pages at limit=50 return multi-MB JSON (full print areas/variants/images), over Vercel's 2 MB Data Cache entry limit, so no page response is ever cached and every render refetches the whole catalog from Printify. Restored `limit=10` (the original setting; the dedupe-by-id fix stays) so page responses fit the cache again. The earlier ISR build failure is consistent with build-time catalog fetches (sitemap has no catch) colliding with slow/rate-limited Printify responses; do not re-add build-time catalog prerendering without solving that first.

ISR retry (2026-11-25): with Printify back at limit=10 the build is green and warm TTFB fell from ~7.6 s to ~3 s (homepage HTML still 236 KB). Retrying the ISR homepage on this footing: if this build fails too, build-time homepage prerendering itself is the problem — revert and keep the dynamic homepage.
