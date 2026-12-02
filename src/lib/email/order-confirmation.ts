import "server-only";

export interface ConfirmationItem {
  title: string;
  variant: string;
  quantity: number;
}

export interface OrderConfirmationInput {
  to: string;
  displayId: string;
  items: ConfirmationItem[];
  totalCents: number | null;
  currency: string;
  trackingUrl: string;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatMoney(cents: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-CA", { style: "currency", currency }).format(cents / 100);
  } catch {
    return `${(cents / 100).toFixed(2)} ${currency}`;
  }
}

export async function sendOrderConfirmationEmail(
  input: OrderConfirmationInput,
): Promise<{ sent: boolean; id?: string; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.error("[email] RESEND_API_KEY or EMAIL_FROM is not configured; confirmation email skipped.");
    return { sent: false, reason: "not_configured" };
  }

  const itemRows = input.items
    .map(
      (item) =>
        `<tr><td style="padding:6px 0;color:#111;">${escapeHtml(item.title)}${item.variant ? ` <span style="color:#666;">— ${escapeHtml(item.variant)}</span>` : ""}</td><td style="padding:6px 0;text-align:right;color:#111;">× ${item.quantity}</td></tr>`,
    )
    .join("");
  const totalRow =
    input.totalCents !== null
      ? `<p style="margin:16px 0 0;color:#111;">Total: <strong>${escapeHtml(formatMoney(input.totalCents, input.currency))}</strong></p>`
      : "";

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;color:#888;">WEAR THE RISK</p>
    <h1 style="margin:0 0 12px;font-size:26px;color:#111;">Thank you for your order.</h1>
    <p style="margin:0 0 8px;color:#333;line-height:1.5;">Your payment is confirmed and your order is now being prepared for production.</p>
    <p style="margin:0 0 16px;color:#333;">Order number: <strong>${escapeHtml(input.displayId)}</strong></p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e5e5;border-bottom:1px solid #e5e5e5;">${itemRows}</table>
    ${totalRow}
    <p style="margin:24px 0;">
      <a href="${escapeHtml(input.trackingUrl)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;padding:12px 22px;border-radius:4px;font-weight:bold;">Track your order</a>
    </p>
    <p style="margin:0;color:#666;line-height:1.5;">Keep this email — we'll send you another update when your order ships.</p>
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
        subject: "Your Wear The Risk order is confirmed",
        html,
      }),
    });
    if (!response.ok) {
      console.error("[email] Resend rejected the confirmation email.", { status: response.status });
      return { sent: false, reason: `resend_${response.status}` };
    }
    const body = (await response.json().catch(() => null)) as { id?: string } | null;
    return { sent: true, id: body?.id };
  } catch (reason) {
    console.error("[email] Confirmation email request failed.", reason instanceof Error ? reason.message : "unknown");
    return { sent: false, reason: "request_failed" };
  }
}
