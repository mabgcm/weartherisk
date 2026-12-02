import "server-only";

import { randomBytes, timingSafeEqual } from "node:crypto";

/** Unguessable per-order token that authorizes the public tracking page.
 * Guests have no account, so the tracking link itself is the credential:
 * it is emailed to the customer and shown on the checkout success page. */
export function createTrackToken(): string {
  return randomBytes(24).toString("hex");
}

export function trackTokenMatches(stored: unknown, provided: string | null | undefined): boolean {
  if (typeof stored !== "string" || !stored || !provided) return false;
  const expected = Buffer.from(stored);
  const actual = Buffer.from(provided);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function trackPath(orderId: string, token: string): string {
  return `/track/${orderId}?key=${token}`;
}
