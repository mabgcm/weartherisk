// Maps an order's payment state plus its live Printify status, line-item
// statuses and shipments to the customer-facing progress timeline:
// Order confirmed -> In production -> Production completed -> Shipped ->
// Delivered. Pure and dependency-free; the /api/orders route computes it
// server-side from the same live Printify data it already returns, so the
// account order view and the /track-order page render identical steps.
// States are derived only from fields the Printify API actually provides:
// there is no per-step production timestamp, so "Production completed"
// carries no date, and "Delivered" relies on each shipment's delivered_at.

export interface TimelineShipment {
  carrier: string;
  number: string;
  url: string;
  deliveredAt: string | null;
}

export interface TimelineStep {
  key: "confirmed" | "production" | "produced" | "shipped" | "delivered";
  label: string;
  state: "done" | "current" | "upcoming";
  at: string | null;
  note: string | null;
  shipments: TimelineShipment[];
}

export interface TimelineInput {
  status: string;
  paymentStatus: string | null;
  createdAt: string;
  sentToProductionAt: string | null;
  fulfilledAt: string | null;
  items: Array<{ status: string }>;
  shipments: TimelineShipment[];
}

const PRODUCED_ITEM_STATUSES = new Set(["produced", "fulfilled"]);
// Site-side order statuses that mean "paid and being prepared for Printify".
const PREPARING_STATUSES = new Set(["paid", "in_fulfillment", "fulfillment_processing", "fulfillment_failed", "ready_for_production"]);

export function buildOrderTimeline(input: TimelineInput): TimelineStep[] {
  const status = input.status.toLowerCase();
  const itemStatuses = input.items.map((item) => item.status.toLowerCase());
  const paid = input.paymentStatus === "paid";

  const producedCount = itemStatuses.filter((itemStatus) => PRODUCED_ITEM_STATUSES.has(itemStatus)).length;
  const allProduced = itemStatuses.length > 0 && producedCount === itemStatuses.length;
  const anyProduced = producedCount > 0;
  const anyInProduction = itemStatuses.includes("in-production");
  const allItemsFulfilled = itemStatuses.length > 0 && itemStatuses.every((itemStatus) => itemStatus === "fulfilled");
  const orderFulfilled = status === "fulfilled";
  const orderPartial = status === "partially-fulfilled";

  const producedDone = allProduced || orderFulfilled;
  const producedCurrent = !producedDone && (anyProduced || orderPartial);

  const hasShipments = input.shipments.length > 0;
  const shippedDone = orderFulfilled || (hasShipments && allItemsFulfilled);
  const shippedCurrent = !shippedDone && hasShipments;

  const allDelivered = hasShipments && input.shipments.every((shipment) => shipment.deliveredAt);
  const anyDelivered = input.shipments.some((shipment) => shipment.deliveredAt);
  const deliveredAt = allDelivered
    ? input.shipments.reduce<string | null>((latest, shipment) => (shipment.deliveredAt && (!latest || shipment.deliveredAt > latest) ? shipment.deliveredAt : latest), null)
    : null;

  const productionSignal = status === "sending-to-production" || status === "in-production" || Boolean(input.sentToProductionAt) || anyInProduction || anyProduced;
  const productionDone = producedDone || producedCurrent || shippedDone || shippedCurrent;
  const productionCurrent = !productionDone && (productionSignal || PREPARING_STATUSES.has(status));

  return [
    {
      key: "confirmed",
      label: "Order confirmed",
      state: paid ? "done" : "current",
      at: input.createdAt,
      note: paid ? null : /failed|expired/.test(status) ? "Payment did not complete" : "Waiting for payment confirmation",
      shipments: [],
    },
    {
      key: "production",
      label: "In production",
      state: productionDone ? "done" : productionCurrent ? "current" : "upcoming",
      at: input.sentToProductionAt,
      note: !productionCurrent
        ? null
        : status === "sending-to-production"
          ? "Being sent to production"
          : !productionSignal && PREPARING_STATUSES.has(status)
            ? "Being prepared for production"
            : null,
      shipments: [],
    },
    {
      key: "produced",
      label: "Production completed",
      state: producedDone ? "done" : producedCurrent ? "current" : "upcoming",
      at: null,
      note: producedCurrent && itemStatuses.length > 1 && anyProduced ? `${producedCount} of ${itemStatuses.length} items produced` : null,
      shipments: [],
    },
    {
      key: "shipped",
      label: "Shipped",
      state: shippedDone ? "done" : shippedCurrent ? "current" : "upcoming",
      at: shippedDone ? input.fulfilledAt : null,
      note: shippedCurrent ? "Part of your order has shipped — the rest will follow separately." : null,
      shipments: input.shipments,
    },
    {
      key: "delivered",
      label: "Delivered",
      state: allDelivered ? "done" : anyDelivered ? "current" : "upcoming",
      at: deliveredAt,
      note: anyDelivered && !allDelivered && input.shipments.length > 1 ? "One parcel has been delivered — the rest is on its way." : null,
      shipments: [],
    },
  ];
}
