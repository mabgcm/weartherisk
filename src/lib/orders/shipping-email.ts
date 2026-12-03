import "server-only";

import { adminFirestore } from "@/lib/firebase/admin";
import { sendShippingEmail } from "@/lib/email/shipping-notification";
import type { PrintifyOrder } from "@/lib/printify/client";

// Sends the one-time "your order has shipped" email for a stored checkout
// order as soon as Printify reports a shipment for it. A claim on the order
// document keeps webhook deliveries and account-page refreshes from sending
// it twice. Never throws.
export async function maybeSendShippingEmail(
  documentId: string,
  data: Record<string, unknown>,
  printifyOrder: PrintifyOrder,
) {
  try {
    const shipment = (printifyOrder.shipments ?? [])[0];
    if (!shipment) return;
    const customerDetails = (data.customerDetails ?? {}) as Record<string, unknown>;
    const to =
      (typeof data.email === "string" && data.email.trim()) ||
      (typeof customerDetails.email === "string" && customerDetails.email.trim()) ||
      "";
    if (!to) return;
    const database = adminFirestore();
    const orderRef = database.collection("orders").doc(documentId);
    const claimed = await database.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(orderRef);
      const saved = snapshot.data() ?? {};
      if (saved.shippingEmailSentAt) return false;
      const claimedAt = saved.shippingEmailClaimedAt?.toDate?.() as Date | undefined;
      if (claimedAt && Date.now() - claimedAt.getTime() < 10 * 60 * 1000) return false;
      transaction.set(orderRef, { shippingEmailClaimedAt: new Date() }, { merge: true });
      return true;
    });
    if (!claimed) return;
    const connect = (printifyOrder as { printify_connect?: { url?: string } }).printify_connect;
    const result = await sendShippingEmail({
      to,
      displayId: `CPS-${documentId.slice(-10).toUpperCase()}`,
      carrier: shipment.carrier ?? "",
      trackingNumber: shipment.number ?? "",
      trackingUrl: shipment.url || connect?.url || "https://weartherisk.com/track-order",
    });
    if (result.sent) {
      await orderRef.set(
        { shippingEmailSentAt: new Date(), shippingEmailId: result.id ?? null },
        { merge: true },
      );
    } else {
      await orderRef.set(
        { shippingEmailClaimedAt: null, shippingEmailLastError: result.reason ?? "send_failed" },
        { merge: true },
      );
    }
  } catch (reason) {
    console.error("[orders] shipping email failed", reason instanceof Error ? reason.message : "unknown");
  }
}
