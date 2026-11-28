import "server-only";

import { cache } from "react";

import { adminFirestore } from "@/lib/firebase/admin";

export interface PublishedReview {
  rating: number;
  title: string;
  body: string;
  authorName: string;
  updatedAt: string | null;
}

const REVIEWS_TTL_MS = 30 * 60 * 1000;

const reviewsCache = new Map<string, { value: PublishedReview[]; expiresAt: number }>();
const reviewsInFlight = new Map<string, Promise<PublishedReview[]>>();

async function fetchPublishedReviews(productId: string): Promise<PublishedReview[]> {
  try {
    const snapshot = await adminFirestore().collection("productReviews").where("productId", "==", productId).limit(100).get();
    return snapshot.docs.map((document) => document.data())
      .filter((review) => review.status === "published" && Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5 && typeof review.title === "string" && typeof review.body === "string" && typeof review.authorName === "string")
      .sort((a, b) => (b.updatedAt?.toMillis?.() ?? 0) - (a.updatedAt?.toMillis?.() ?? 0))
      .map((review) => ({ rating: review.rating, title: review.title, body: review.body, authorName: review.authorName, updatedAt: review.updatedAt?.toDate?.().toISOString() ?? null }));
  } catch {
    return [];
  }
}

export const getPublishedReviews = cache(async (productId: string): Promise<PublishedReview[]> => {
  const cached = reviewsCache.get(productId);
  if (cached && cached.expiresAt > Date.now()) return cached.value;
  let inFlight = reviewsInFlight.get(productId);
  if (!inFlight) {
    inFlight = fetchPublishedReviews(productId)
      .then((value) => {
        if (reviewsCache.size > 1000) reviewsCache.clear();
        reviewsCache.set(productId, { value, expiresAt: Date.now() + REVIEWS_TTL_MS });
        return value;
      })
      .finally(() => {
        reviewsInFlight.delete(productId);
      });
    reviewsInFlight.set(productId, inFlight);
  }
  return inFlight;
});
