import { NextResponse } from "next/server";
import { getTrackView } from "@/lib/orders/track";

export const dynamic = "force-dynamic";

/** Public order tracking, authorized by the order's secret track key
 * (emailed to the customer and shown on the checkout success page).
 * Guests have no account; the key in the link is the credential. */
export async function GET(request: Request, context: RouteContext<"/api/track/[orderId]">) {
  try {
    const { orderId } = await context.params;
    const key = new URL(request.url).searchParams.get("key");
    const view = await getTrackView(orderId, key);
    if (!view) return NextResponse.json({ error: "Order not found." }, { status: 404 });
    return NextResponse.json(view, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "Tracking is temporarily unavailable." }, { status: 502 });
  }
}
