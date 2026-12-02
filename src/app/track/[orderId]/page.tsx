import type { Metadata } from "next";
import Link from "next/link";
import { getTrackView } from "@/lib/orders/track";

export const metadata: Metadata = { title: "Track your order", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

function headline(status: string, productionStatus: string | null, fulfilledAt: string | null): string {
  if (fulfilledAt || productionStatus === "fulfilled") return "Your order has shipped.";
  if (status === "refunded" || status === "partially_refunded") return "This order was refunded.";
  if (status === "payment_failed" || status === "expired") return "This order was not completed.";
  if (status === "pending_payment") return "We're waiting for your payment.";
  if (productionStatus === "in-production" || status === "in_fulfillment") return "Your order is in production.";
  if (status === "fulfillment_failed") return "Your order is delayed — we're on it.";
  return "Your order is being prepared.";
}

export default async function TrackPage({ params, searchParams }: { params: Promise<{ orderId: string }>; searchParams: Promise<{ key?: string }> }) {
  const { orderId } = await params;
  const { key } = await searchParams;
  const view = key ? await getTrackView(orderId, key).catch(() => null) : null;

  if (!view) {
    return <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-6 py-16"><div className="w-full rounded-none bg-white p-9 text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Order tracking</p><h1 className="mt-3 text-3xl font-black">We couldn&apos;t find that order</h1><p className="mt-4 leading-7 text-black/55">This tracking link looks incomplete. Use the full link from your confirmation email, or sign in to see your orders.</p><Link href="/account" className="mt-8 inline-flex rounded bg-emerald-700 px-6 py-3 font-bold text-white">Your orders</Link></div></main>;
  }

  const money = (cents: number | null) => cents === null ? null : `$${(cents / 100).toFixed(2)}`;
  return (
    <main className="mx-auto min-h-[70vh] max-w-2xl px-6 py-16">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Order tracking</p>
      <h1 className="mt-3 text-3xl font-black">{headline(view.status, view.productionStatus, view.fulfilledAt)}</h1>
      {view.createdAt && <p className="mt-2 text-sm text-black/50">Ordered {new Date(view.createdAt).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}</p>}

      <div className="mt-8 rounded-none border border-black/10 bg-white p-7">
        {view.items.map((item, index) => (
          <p key={index} className="flex justify-between gap-4 py-1"><span>{item.quantity} × {item.title}{item.variantTitle ? ` — ${item.variantTitle}` : ""}</span></p>
        ))}
        {view.total !== null && <p className="mt-4 border-t border-black/10 pt-4 flex justify-between"><span>Total</span><strong>{money(view.total)} {view.currency}</strong></p>}
      </div>

      {view.shipments.length > 0 ? (
        <div className="mt-6 rounded-none border border-black/10 bg-white p-7">
          <h2 className="text-xl font-black">Shipment</h2>
          {view.shipments.map((shipment, index) => (
            <p key={index} className="mt-3 leading-7">
              {shipment.carrier} — tracking number <strong>{shipment.number}</strong>
              {shipment.deliveredAt ? " · Delivered" : ""}
              <br /><a href={shipment.url} target="_blank" rel="noreferrer" className="text-link">Follow the shipment →</a>
            </p>
          ))}
        </div>
      ) : (
        <p className="mt-6 leading-7 text-black/60">No shipment yet — as soon as your order ships, the tracking number will appear here and we&apos;ll email it to you.</p>
      )}
    </main>
  );
}
