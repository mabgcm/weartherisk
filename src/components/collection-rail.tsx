"use client";

import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CardProduct } from "@/lib/catalog/card";
import type { ThemeCollection } from "@/lib/catalog/collections";

export function ProductCard({ product }: { product: CardProduct }) {
  const [flipped, setFlipped] = useState(false);
  const hasFlip = Boolean(product.flipImage || product.flipVideo);
  const sizes = "(min-width: 1100px) 25vw, (min-width: 650px) 33vw, 50vw";

  /** Touch devices have no hover: the first tap flips the card, a second tap follows the link. */
  const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (hasFlip && !flipped && window.matchMedia("(hover: none)").matches) {
      event.preventDefault();
      setFlipped(true);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="risk-product-card" onClick={handleClick}>
      <div className={`risk-product-image${hasFlip ? " card-flip" : ""}${flipped ? " is-flipped" : ""}`}>
        {hasFlip ? (
          <div className="card-flip-inner">
            <div className="card-flip-face card-flip-front">
              {product.image && <Image src={product.image} alt={product.title} fill sizes={sizes} className="object-contain" />}
            </div>
            <div className="card-flip-face card-flip-back">
              {product.flipVideo ? (
                <video src={product.flipVideo} autoPlay muted loop playsInline preload="metadata" aria-label={product.title} />
              ) : (
                product.flipImage && <Image src={product.flipImage} alt={product.title} fill sizes={sizes} className="object-cover" />
              )}
            </div>
          </div>
        ) : (
          product.image && <Image src={product.image} alt={product.title} fill sizes={sizes} className="object-contain" />
        )}
      </div>
      <h3>{product.title}</h3>
      <p>{product.price === null ? "See available options" : `From $${product.price.toFixed(2)}`}</p>
    </Link>
  );
}

interface CollectionRailProps {
  collection: ThemeCollection;
  products: CardProduct[];
}

/** One collection as a horizontal product strip: 4 visible, arrow buttons to scroll sideways. */
export function CollectionRail({ collection, products }: CollectionRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="collection-rail" aria-labelledby={`rail-${collection.slug}`}>
      <div className="rail-heading">
        <div>
          <p className="eyebrow">{collection.tagline}</p>
          <h2 id={`rail-${collection.slug}`}>{collection.title}</h2>
        </div>
        <div className="rail-actions">
          <Link href={`/collections/${collection.slug}`} className="text-link">
            View all <span aria-hidden="true">→</span>
          </Link>
          <button type="button" className="rail-btn" onClick={() => scroll(-1)} aria-label={`Scroll ${collection.title} products left`}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" className="rail-btn" onClick={() => scroll(1)} aria-label={`Scroll ${collection.title} products right`}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
      <div className="rail-track" ref={trackRef}>
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
