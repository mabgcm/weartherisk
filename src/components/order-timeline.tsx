"use client";

import type { TimelineStep } from "@/lib/orders/timeline";

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function formatDay(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", { dateStyle: "medium" }).format(date);
}

// Vertical order-progress timeline rendered from the server-computed steps
// (src/lib/orders/timeline.ts). Shared by the account order view and the
// /track-order page, which both render orders through OrderTracker.
export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  if (!steps.length) return null;
  return (
    <ol className="order-timeline">
      {steps.map((step) => (
        <li className={`order-timeline-step is-${step.state}`} key={step.key}>
          <span className="order-timeline-dot" aria-hidden="true">{step.state === "done" ? "✓" : ""}</span>
          <div className="order-timeline-body">
            <p className="order-timeline-label"><b>{step.label}</b>{step.at && <small>{formatDateTime(step.at)}</small>}</p>
            {step.note && <p className="order-timeline-note">{step.note}</p>}
            {step.shipments.length > 0 && (
              <div className="order-timeline-shipments">
                {step.shipments.map((shipment) => (
                  <p className="order-timeline-shipment" key={`${shipment.carrier}-${shipment.number}`}>
                    <strong>{shipment.carrier || "Carrier"}</strong>
                    <span>{shipment.number}</span>
                    {shipment.deliveredAt && <small>Delivered {formatDay(shipment.deliveredAt)}</small>}
                    {shipment.url && <a href={shipment.url} target="_blank" rel="noreferrer">Track parcel</a>}
                  </p>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
