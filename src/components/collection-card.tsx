"use client";

import { useState, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";

interface CollectionCardProps {
  href: string;
  title: string;
  image: string | null;
  flipImage?: string | null;
  flipVideo?: string | null;
  priceText: string;
}

/**
 * Grid card for collection, shop and search pages. When approved flip media
 * exists for the product, the image area shows the plain-background model
 * shot first and flips to the same model's real-life scene shot — hover on
 * desktop, first tap on touch (a second tap follows the link) — exactly
 * like the homepage cards.
 */
export function CollectionCard({ href, title, image, flipImage, flipVideo, priceText }: CollectionCardProps) {
  const [flipped, setFlipped] = useState(false);
  const hasFlip = Boolean(flipImage || flipVideo);
  const sizes = "(min-width: 1000px) 25vw, (min-width: 600px) 33vw, 50vw";

  const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (hasFlip && !flipped && window.matchMedia("(hover: none)").matches) {
      event.preventDefault();
      setFlipped(true);
    }
  };

  return (
    <Link href={href} className="collection-product" onClick={handleClick}>
      <div className={hasFlip ? `card-flip${flipped ? " is-flipped" : ""}` : undefined}>
        {hasFlip ? (
          <div className="card-flip-inner">
            <div className="card-flip-face card-flip-front">
              {image && <Image src={image} alt={title} fill sizes={sizes} className="object-contain" />}
            </div>
            <div className="card-flip-face card-flip-back">
              {flipVideo ? (
                <video src={flipVideo} autoPlay muted loop playsInline preload="metadata" aria-label={title} />
              ) : (
                flipImage && <Image src={flipImage} alt={title} fill sizes={sizes} className="object-cover" />
              )}
            </div>
          </div>
        ) : (
          image && <Image src={image} alt={title} fill sizes={sizes} className="object-contain" />
        )}
      </div>
      <h3>{title}</h3>
      <p>{priceText}</p>
    </Link>
  );
}
