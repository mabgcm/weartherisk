import "server-only";

export interface ShippingNotificationInput {
  to: string;
  displayId: string;
  carrier: string;
  trackingNumber: string;
  trackingUrl: string;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function sendShippingEmail(
  input: ShippingNotificationInput,
): Promise<{ sent: boolean; id?: string; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.error("[email] RESEND_API_KEY or EMAIL_FROM is not configured; shipping email skipped.");
    return { sent: false, reason: "not_configured" };
  }

  const carrierRow = input.carrier
    ? `<p style="margin:0 0 4px;color:#333;">Carrier: <strong>${escapeHtml(input.carrier)}</strong></p>`
    : "";
  const numberRow = input.trackingNumber
    ? `<p style="margin:0 0 16px;color:#333;">Tracking number: <strong>${escapeHtml(input.trackingNumber)}</strong></p>`
    : "";

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;color:#888;">WEAR THE RISK</p>
    <h1 style="margin:0 0 12px;font-size:26px;color:#111;">Your order is on its way.</h1>
    <p style="margin:0 0 8px;color:#333;line-height:1.5;">Good news — your order has shipped and is on its way to you.</p>
    <p style="margin:0 0 16px;color:#333;">Order number: <strong>${escapeHtml(input.displayId)}</strong></p>
    ${carrierRow}
    ${numberRow}
    <p style="margin:24px 0;">
      <a href="${escapeHtml(input.trackingUrl)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;padding:12px 22px;border-radius:4px;font-weight:bold;">Track your parcel</a>
    </p>
    <p style="margin:0;color:#666;line-height:1.5;">You can also follow your order any time from your account at weartherisk.com/track-order.</p>
    <p style="margin:24px 0 0;color:#999;font-size:12px;">Wear The Risk — weartherisk.com</p>
  </div>
</body></html>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: "Your Wear The Risk order has shipped",
        html,
      }),
    });
    if (!response.ok) {
      console.error("[email] Resend rejected the shipping email.", { status: response.status });
      return { sent: false, reason: `resend_${response.status}` };
    }
    const body = (await response.json().catch(() => null)) as { id?: string } | null;
    return { sent: true, id: body?.id };
  } catch (reason) {
    console.error("[email] Shipping email request failed.", reason instanceof Error ? reason.message : "unknown");
    return { sent: false, reason: "request_failed" };
  }
}
