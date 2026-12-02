import "server-only";

import { adminFirestore } from "@/lib/firebase/admin";
import { getPrintifyOrder } from "@/lib/printify/client";
import { trackTokenMatches } from "@/lib/orders/track-token";

export interface TrackShipment {
  carrier: string;
  number: string;
  url: string;
  deliveredAt: string | null;
}

export interface TrackView {
  id: string;
  status: string;
  items: Array<{ title: string; variantTitle: string; quantity: number }>;
  subtotal: number | null;
  shippingTotal: number | null;
  total: number | null;
  currency: string;
  createdAt: string | null;
  productionStatus: string | null;
  sentToProductionAt: string | null;
  fulfilledAt: string | null;
  shipments: TrackShipment[];
}

function iso(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === "string") return value;
  const date = (value as { toDate?: () => Date }).toDate?.();
  return date ? date.toISOString() : null;
}

function mapShipments(value: unknown): TrackShipment[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const shipment = entry as { carrier?: unknown; number?: unknown; url?: unknown; delivered_at?: unknown };
    if (typeof shipment.carrier !== "string" || typeof shipment.number !== "string" || typeof shipment.url !== "string") return [];
    return [{ carrier: shipment.carrier, number: shipment.number, url: shipment.url, deliveredAt: typeof shipment.delivered_at === "string" ? shipment.delivered_at : null }];
  });
}

/** Public, token-authorized view of one order for the /track page and API.
 * Returns null when the order does not exist or the key does not match, so
 * callers cannot distinguish the two. Never exposes the delivery address. */
export async function getTrackView(orderId: string, key: string | null | undefined): Promise<TrackView | null> {
  const snapshot = await adminFirestore().collection("orders").doc(orderId).get();
  if (!snapshot.exists) return null;
  const data = snapshot.data() ?? {};
  if (!trackTokenMatches(data.trackToken, key)) return null;

  const items = Array.isArray(data.items) ? data.items.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const item = entry as { title?: unknown; variantTitle?: unknown; quantity?: unknown };
    if (typeof item.title !== "string" || !Number.isInteger(item.quantity)) return [];
    return [{ title: item.title, variantTitle: typeof item.variantTitle === "string" ? item.variantTitle : "", quantity: item.quantity as number }];
  }) : [];

  let productionStatus = typeof data.printifyStatus === "string" ? data.printifyStatus : null;
  let sentToProductionAt = iso(data.printifySentToProductionAt);
  let fulfilledAt = iso(data.printifyFulfilledAt);
  let shipments = mapShipments(data.printifyShipments);

  if (typeof data.printifyOrderId === "string") {
    try {
      const live = await getPrintifyOrder(data.printifyOrderId);
      productionStatus = live.status;
      sentToProductionAt = live.sent_to_production_at ?? sentToProductionAt;
      fulfilledAt = live.fulfilled_at ?? fulfilledAt;
      shipments = mapShipments(live.shipments ?? []);
    } catch {
      // Fall back to the stored snapshot; tracking stays useful offline.
    }
  }

  return {
    id: orderId,
    status: typeof data.status === "string" ? data.status : "pending_payment",
    items,
    subtotal: typeof data.subtotal === "number" ? data.subtotal : null,
    shippingTotal: typeof data.shippingTotal === "number" ? data.shippingTotal : null,
    total: typeof data.total === "number" ? data.total : (typeof data.amountTotal === "number" ? data.amountTotal : null),
    currency: typeof data.currency === "string" ? data.currency : "CAD",
    createdAt: iso(data.createdAt),
    productionStatus,
    sentToProductionAt,
    fulfilledAt,
    shipments,
  };
}
